import {
  compileFormulaLazyIfTree,
  evaluateFormulaWithParser,
  FORMULA_BUILT_IN_FUNCTIONS,
  FORMULA_ERROR,
  formulaLiteralText,
  formulaReference,
  isFormulaErrorCode,
  normalizeFormulaOperators,
  registerFormulaLazyIfCalls,
  transformFormulaOutsideQuotedStrings,
  unwrapFormulaReference,
} from '@slickgrid-universal/formula-engine';
import type { CompiledFormulaLazyIf, FormulaCallback } from '@slickgrid-universal/formula-engine';
import { scanCalculatedColumnReferences } from './calculated-column-reference.js';
import type {
  CalculatedColumnCacheEntry,
  CompiledExpression,
  FormulaFunctionGetter,
  SourceValueExtractor,
} from './interfaces/calculatedColumnsInternal.interface.js';
import type { CalculatedColumnDefinition, CalculatedColumnValueExtractor } from './interfaces/index.js';

const maxEvaluationDepth = 64;

class DeferredColumn {
  constructor(readonly id: string) {}
}

/** Built-in IF evaluates its condition and the selected branch only. */
function evaluateExpression(
  expression: CompiledExpression | CompiledFormulaLazyIf,
  functions: ReadonlyMap<string, FormulaCallback>,
  customFunctions: ReadonlyMap<string, FormulaCallback>,
  resolveReference: (identifier: string) => unknown,
  invalidLazyIfCalls?: ReadonlySet<string>
): unknown {
  let lazyFunctions: Map<string, FormulaCallback> | undefined;
  const isCalculatedExpression = 'lazyIf' in expression;
  const lazyIf = isCalculatedExpression ? expression.lazyIf : expression;
  const sourceExpression = isCalculatedExpression ? expression.expression : (expression.sourceExpression ?? expression.expression);
  const invalidCalls = invalidLazyIfCalls ?? (isCalculatedExpression ? expression.invalidLazyIfCalls : undefined);
  let normalizedExpression = sourceExpression;
  if (!customFunctions.has('IF')) {
    lazyFunctions = new Map();
    normalizedExpression = registerFormulaLazyIfCalls(lazyIf, lazyFunctions, {
      evaluate: (_branch, compiledBranch) =>
        evaluateExpression(compiledBranch!, functions, customFunctions, resolveReference, invalidCalls),
      invalidCallNames: invalidCalls,
    });
  }
  let additionalFunctions: ReadonlyMap<string, FormulaCallback> = customFunctions;
  if (lazyFunctions) {
    const combinedFunctions = new Map(customFunctions);
    for (const [name, callback] of lazyFunctions) {
      combinedFunctions.set(name, callback);
    }
    additionalFunctions = combinedFunctions;
  }
  return evaluateFormulaWithParser(normalizedExpression, functions, {
    additionalFunctions,
    customFunctions,
    resolveReference,
    preserveLiteral: true,
  });
}

function compileExpression(expression: string): CompiledExpression {
  const references = new Map<string, string>();
  const originalUpperCase = expression.toUpperCase();
  let index = 0;
  const scanned = scanCalculatedColumnReferences(expression, (columnId) => {
    let name: string;
    do {
      name = `__CALCULATED_COLUMN_${index++}`;
    } while (originalUpperCase.includes(name));
    references.set(name, columnId);
    return name;
  });
  const normalizedExpression = normalizeFormulaOperators(scanned.expression);
  const lazyIf = compileFormulaLazyIfTree(normalizedExpression, '__CALCULATED_IF_');
  const invalidLazyIfCalls = new Set<string>();
  const validateLazyIf = (plan: CompiledFormulaLazyIf) => {
    for (const call of plan.calls) {
      if (call.args.some((arg) => isFormulaErrorCode(evaluateFormulaWithParser(arg, new Map(), { syntaxOnly: true })))) {
        invalidLazyIfCalls.add(call.name);
      }
      call.compiledArgs?.forEach(validateLazyIf);
    }
  };
  validateLazyIf(lazyIf);
  return {
    expression: normalizedExpression,
    invalidLazyIfCalls,
    lazyIf,
    references,
  };
}

/**
 * Creates a SlickGrid value extractor for the supplied column definitions.
 * Calculated values are memoized for the current microtask and revalidated against their source values.
 * Call `clearCache()` when inputs change without a SlickGrid cell, row, or column event.
 */
export function createCalculatedColumnValueExtractor(
  definitions: readonly CalculatedColumnDefinition[],
  getSourceValue: SourceValueExtractor = (item, column) => {
    const field = column.field ?? column.id;
    return Reflect.get(item, field as PropertyKey);
  },
  getCustomFunction?: FormulaFunctionGetter,
  getCustomFunctionVersion?: () => number
): CalculatedColumnValueExtractor {
  const columns = new Map(definitions.map((column) => [String(column.id), column]));
  const expressions = new Map<string, CompiledExpression>();
  const customFunctionNames = new Set<string>();
  for (const definition of definitions) {
    if (definition.calculatedExpression !== undefined) {
      const compiled = compileExpression(definition.calculatedExpression);
      expressions.set(String(definition.id), compiled);
      transformFormulaOutsideQuotedStrings(compiled.expression, (segment) => {
        for (const match of segment.matchAll(/(?<![A-Za-z0-9_])([A-Za-z_][A-Za-z0-9_]*)\s*\(/g)) {
          customFunctionNames.add(match[1].toUpperCase());
        }
        return segment;
      });
    }
  }
  const functions = FORMULA_BUILT_IN_FUNCTIONS;
  const customFunctions = new Map<string, FormulaCallback>();
  let customFunctionVersion = 0;
  let lastExternalFunctionVersion: number | undefined;
  let hasReadExternalFunctionVersion = false;
  const getFormulaFunctions = () => {
    const externalVersion = getCustomFunctionVersion?.();
    const shouldRefreshCustomFunctions =
      !!getCustomFunction &&
      (!getCustomFunctionVersion || !hasReadExternalFunctionVersion || externalVersion !== lastExternalFunctionVersion);
    if (shouldRefreshCustomFunctions) {
      for (const functionName of customFunctionNames) {
        const callback = getCustomFunction(functionName);
        if (callback === customFunctions.get(functionName)) {
          continue;
        }
        customFunctionVersion++;
        if (callback) {
          customFunctions.set(functionName, callback);
        } else {
          customFunctions.delete(functionName);
        }
      }
      if (getCustomFunctionVersion) {
        lastExternalFunctionVersion = externalVersion;
        hasReadExternalFunctionVersion = true;
      }
    }
    return { functions, customFunctions };
  };
  const isCacheEntryCurrent = (entry: CalculatedColumnCacheEntry, item: object) => {
    if (entry.version !== customFunctionVersion) {
      return false;
    }
    for (const [id, previousValue] of entry.dependencies) {
      const definition = columns.get(id)!;
      const currentValue = getSourceValue(item, definition);
      if (previousValue instanceof Date) {
        if (!(currentValue instanceof Date) || !Object.is(previousValue.getTime(), currentValue.getTime())) {
          return false;
        }
        continue;
      }
      if (typeof currentValue === 'object' && currentValue !== null && !(currentValue instanceof Date)) {
        return false;
      }
      if (!Object.is(previousValue, currentValue)) {
        return false;
      }
    }
    return true;
  };

  let valueCache = new WeakMap<object, Map<string, CalculatedColumnCacheEntry>>();
  let cacheClearPending = false;
  const clearCache = () => {
    valueCache = new WeakMap();
  };
  const scheduleCacheClear = () => {
    if (cacheClearPending) {
      return;
    }
    cacheClearPending = true;
    queueMicrotask(() => {
      cacheClearPending = false;
      clearCache();
    });
  };
  const extractor: CalculatedColumnValueExtractor = (item, column) => {
    const columnId = String(column.id);
    if (!expressions.has(columnId)) {
      return getSourceValue(item, column);
    }

    const formulaFunctions = getFormulaFunctions();
    const rowCache = valueCache.get(item);
    const cached = rowCache?.get(columnId);
    if (cached && isCacheEntryCurrent(cached, item)) {
      return cached.value;
    }
    scheduleCacheClear();

    const visiting = new Set<string>();
    const results = new Map<string, unknown>();
    const dependenciesByColumn = new Map<string, Map<string, unknown>>();
    const activeCalculatedColumns: string[] = [];
    const mergeDependenciesIntoActiveColumns = (dependencies: Map<string, unknown>) => {
      for (const activeColumnId of activeCalculatedColumns) {
        const activeDependencies = dependenciesByColumn.get(activeColumnId)!;
        for (const [dependencyId, value] of dependencies) {
          activeDependencies.set(dependencyId, value);
        }
      }
    };
    const evaluateColumn = (id: string, depth: number): unknown => {
      if (results.has(id)) {
        const cachedDependencies = dependenciesByColumn.get(id);
        if (cachedDependencies) {
          mergeDependenciesIntoActiveColumns(cachedDependencies);
        }
        return results.get(id);
      }
      if (visiting.has(id)) {
        return FORMULA_ERROR.CIRCREF;
      }
      const definition = columns.get(id);
      if (!definition) {
        return FORMULA_ERROR.REF;
      }
      const compiled = expressions.get(id);
      if (!compiled) {
        const value = getSourceValue(item, definition);
        const sourceDependencies = new Map([[id, value instanceof Date ? new Date(value.getTime()) : value]]);
        dependenciesByColumn.set(id, sourceDependencies);
        mergeDependenciesIntoActiveColumns(sourceDependencies);
        const result = typeof value === 'string' ? formulaLiteralText(value) : (value ?? null);
        results.set(id, result);
        return result;
      }
      const existingCacheEntry = rowCache?.get(id);
      if (existingCacheEntry && isCacheEntryCurrent(existingCacheEntry, item)) {
        results.set(id, existingCacheEntry.value);
        dependenciesByColumn.set(id, existingCacheEntry.dependencies);
        mergeDependenciesIntoActiveColumns(existingCacheEntry.dependencies);
        return existingCacheEntry.value;
      }
      if (depth === maxEvaluationDepth) {
        throw new DeferredColumn(id);
      }
      visiting.add(id);
      const columnDependencies = new Map<string, unknown>();
      dependenciesByColumn.set(id, columnDependencies);
      activeCalculatedColumns.push(id);
      try {
        const result = evaluateExpression(compiled, formulaFunctions.functions, formulaFunctions.customFunctions, (name) => {
          const reference = compiled.references.get(name);
          return reference === undefined ? undefined : formulaReference(evaluateColumn(reference, depth + 1));
        });
        results.set(id, result);
        return result;
      } finally {
        activeCalculatedColumns.pop();
        visiting.delete(id);
      }
    };

    try {
      const pending = [columnId];
      while (pending.length) {
        const next = pending[pending.length - 1];
        visiting.delete(next);
        try {
          evaluateColumn(next, 0);
          pending.pop();
        } catch (error) {
          if (!(error instanceof DeferredColumn)) {
            throw error;
          }
          visiting.add(next);
          pending.push(error.id);
        }
      }
      const value = unwrapFormulaReference(results.get(columnId));
      const updatedRowCache = valueCache.get(item) ?? new Map<string, CalculatedColumnCacheEntry>();
      for (const [evaluatedColumnId, evaluatedValue] of results) {
        const dependencies = dependenciesByColumn.get(evaluatedColumnId);
        if (expressions.has(evaluatedColumnId) && dependencies) {
          updatedRowCache.set(evaluatedColumnId, {
            version: customFunctionVersion,
            value: unwrapFormulaReference(evaluatedValue),
            dependencies,
          });
        }
      }
      valueCache.set(item, updatedRowCache);
      return value;
    } catch {
      return FORMULA_ERROR.ERROR;
    }
  };
  extractor.clearCache = clearCache;
  return extractor;
}
