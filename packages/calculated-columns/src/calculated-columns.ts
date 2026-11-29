import type { Column, SlickGrid } from '@slickgrid-universal/common';
import {
  createFormulaFunctionRegistry,
  evaluateFormulaWithParser,
  FORMULA_ERROR,
  FORMULA_QUOTED_STRING_PATTERN,
  formulaLiteralText,
  formulaLogicalCondition,
  formulaReference,
  isFormulaErrorCode,
  parseFormulaFunctionArguments,
  transformFormulaOutsideQuotedStrings,
  unwrapFormulaReference,
} from '@slickgrid-universal/formula-engine';
import type { FormulaCallback } from '@slickgrid-universal/formula-engine';

export type CalculatedColumnType = 'number' | 'currency' | 'percentage' | 'text';

export interface CalculatedColumnHeaderRendererArgs {
  column: Column & CalculatedColumnDefinition;
  grid: SlickGrid;
}

export type CalculatedColumnHeaderContent = string | HTMLElement | DocumentFragment | null;

export interface CalculatedColumnHeaderRendererResult {
  /** Replace the label content. Omit to keep SlickGrid's current label. */
  content?: CalculatedColumnHeaderContent;
  /** Override whether the default Fx icon is shown for this header render. */
  showIcon?: boolean;
}

export type CalculatedColumnHeaderRenderer = (
  args: CalculatedColumnHeaderRendererArgs
) => CalculatedColumnHeaderContent | CalculatedColumnHeaderRendererResult;

export interface CalculatedColumnDefinition {
  id: string | number;
  field?: string;
  calculatedExpression?: string;
  calculatedType?: CalculatedColumnType;
  /** Locale used to format currency and percentage values. Defaults to `en-US`. */
  calculatedLocale?: string;
  /** ISO 4217 currency code used when `calculatedType` is `currency`. Defaults to `USD`. */
  calculatedCurrency?: string;
  /** Show the default Fx header icon. Defaults to true for calculated columns. */
  calculatedHeaderIcon?: boolean;
  /** Override the Fx header icon color with any valid CSS color. */
  calculatedHeaderIconColor?: string;
  /** Replace only the calculated header label content, leaving menu and sorting controls to SlickGrid. Return { showIcon: false } to hide Fx while keeping the current label. */
  calculatedHeaderRenderer?: CalculatedColumnHeaderRenderer;
}

export interface CalculatedColumnReferenceParams {
  /** The source column the expression would reference. */
  column: Column & CalculatedColumnDefinition;
  /** The calculated column being created or edited, when one already exists. */
  calculatedColumn?: Column & CalculatedColumnDefinition;
  grid: SlickGrid;
}

export interface CalculatedColumnsPluginOptions {
  /** Return false to hide a source column from pickers and reject references typed into the expression. */
  isColumnReferenceable?: (params: CalculatedColumnReferenceParams) => boolean;
}

export type CalculatedColumnValueExtractor = {
  (item: object, column: CalculatedColumnDefinition): unknown;
  clearCache: () => void;
};
type SourceValueExtractor = (item: object, column: CalculatedColumnDefinition) => unknown;
type FormulaFunctionGetter = (functionName: string) => FormulaCallback | undefined;

interface CompiledExpression {
  expression: string;
  references: Map<string, string>;
}

const lazyIfPattern = `${FORMULA_QUOTED_STRING_PATTERN}|(?<![A-Za-z0-9_])IF\\s*\\(`;
const maxEvaluationDepth = 64;

class DeferredColumn {
  constructor(readonly id: string) {}
}

/** Built-in IF evaluates its condition and the selected branch only. */
function evaluateExpression(
  expression: string,
  functions: ReadonlyMap<string, FormulaCallback>,
  customFunctions: ReadonlyMap<string, FormulaCallback>,
  resolveReference: (identifier: string) => unknown
): unknown {
  const tokens = new RegExp(customFunctions.has('IF') ? FORMULA_QUOTED_STRING_PATTERN : lazyIfPattern, 'gi');
  let lazyFunctions: Map<string, FormulaCallback> | undefined;
  let transformed = '';
  let previous = 0;
  let sequence = 0;
  for (let match = tokens.exec(expression); match; match = tokens.exec(expression)) {
    if (/^["']/.test(match[0])) {
      continue;
    }
    const parsed = parseFormulaFunctionArguments(expression, tokens.lastIndex - 1);
    if (!parsed || parsed.args.length < 2 || parsed.args.length > 3 || parsed.args.some((arg) => !arg.trim())) {
      continue;
    }
    const { args, end } = parsed;
    let name: string;
    do {
      name = `__CALCULATED_IF_${sequence++}`;
    } while (expression.toUpperCase().includes(name));
    lazyFunctions ??= new Map(functions);
    lazyFunctions.set(name, () => {
      if (args.some((arg) => isFormulaErrorCode(evaluateFormulaWithParser(arg, functions, { syntaxOnly: true, customFunctions })))) {
        return FORMULA_ERROR.PARSE;
      }
      const condition = evaluateExpression(args[0], functions, customFunctions, resolveReference);
      if (isFormulaErrorCode(condition)) {
        return condition;
      }
      const logical = formulaLogicalCondition(condition);
      return typeof logical === 'boolean'
        ? evaluateExpression(logical ? args[1] : (args[2] ?? 'FALSE'), functions, customFunctions, resolveReference)
        : logical;
    });
    transformed += expression.slice(previous, match.index) + `${name}()`;
    previous = end + 1;
    tokens.lastIndex = previous;
  }
  return evaluateFormulaWithParser(transformed + expression.slice(previous), lazyFunctions ?? functions, {
    customFunctions,
    resolveReference,
    preserveLiteral: true,
  });
}

function compileExpression(expression: string): CompiledExpression {
  const references = new Map<string, string>();
  const originalUpperCase = expression.toUpperCase();
  const referencePattern = new RegExp(String.raw`${FORMULA_QUOTED_STRING_PATTERN}|\[([^\[\]]+)\]`, 'g');
  let index = 0;
  const compiled = expression.replace(referencePattern, (match: string, columnId: string | undefined) => {
    if (columnId === undefined) {
      return match;
    }
    let name: string;
    do {
      name = `__CALCULATED_COLUMN_${index++}`;
    } while (originalUpperCase.includes(name));
    references.set(name, columnId);
    return name;
  });
  return {
    expression: transformFormulaOutsideQuotedStrings(compiled, (segment) =>
      segment.replace(/<>/g, '!=').replace(/(?<![<>=!])=(?!=)/g, '==')
    ),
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
    return Object.prototype.hasOwnProperty.call(item, field) ? Reflect.get(item, field) : undefined;
  },
  getCustomFunction?: FormulaFunctionGetter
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
  const builtInFunctions = createFormulaFunctionRegistry(new Map());
  const functions = new Map(builtInFunctions);
  const customFunctions = new Map<string, FormulaCallback>();
  let customFunctionVersion = 0;
  const getFormulaFunctions = () => {
    if (getCustomFunction) {
      for (const functionName of customFunctionNames) {
        const callback = getCustomFunction(functionName);
        if (callback === customFunctions.get(functionName)) {
          continue;
        }
        customFunctionVersion++;
        if (callback) {
          customFunctions.set(functionName, callback);
          functions.set(functionName, callback);
        } else if (customFunctions.delete(functionName)) {
          const builtInFunction = builtInFunctions.get(functionName);
          if (builtInFunction) {
            functions.set(functionName, builtInFunction);
          } else {
            functions.delete(functionName);
          }
        }
      }
    }
    return { functions, customFunctions };
  };
  const isCacheEntryCurrent = (entry: CacheEntry, item: object) => {
    if (entry.version !== customFunctionVersion) {
      return false;
    }
    for (const [id, previousValue] of entry.dependencies) {
      const definition = columns.get(id)!;
      const currentValue = getSourceValue(item, definition);
      if (typeof currentValue === 'object' && currentValue !== null && !(currentValue instanceof Date)) {
        return false;
      }
      const previousComparable = previousValue instanceof Date ? previousValue.getTime() : previousValue;
      const currentComparable = currentValue instanceof Date ? currentValue.getTime() : currentValue;
      if (!Object.is(previousComparable, currentComparable)) {
        return false;
      }
    }
    return true;
  };

  type CacheEntry = {
    version: number;
    value: unknown;
    dependencies: Map<string, unknown>;
  };
  let valueCache = new WeakMap<object, Map<string, CacheEntry>>();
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
    const dependencies = new Map<string, unknown>();
    const evaluateColumn = (id: string, depth: number): unknown => {
      if (results.has(id)) {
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
        dependencies.set(id, value);
        const result = typeof value === 'string' ? formulaLiteralText(value) : (value ?? null);
        results.set(id, result);
        return result;
      }
      if (depth === maxEvaluationDepth) {
        throw new DeferredColumn(id);
      }
      visiting.add(id);
      try {
        const result = evaluateExpression(compiled.expression, formulaFunctions.functions, formulaFunctions.customFunctions, (name) => {
          const reference = compiled.references.get(name);
          return reference === undefined ? undefined : formulaReference(evaluateColumn(reference, depth + 1));
        });
        results.set(id, result);
        return result;
      } finally {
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
      const updatedRowCache = valueCache.get(item) ?? new Map<string, CacheEntry>();
      updatedRowCache.set(columnId, { version: customFunctionVersion, value, dependencies });
      valueCache.set(item, updatedRowCache);
      return value;
    } catch {
      return FORMULA_ERROR.ERROR;
    }
  };
  extractor.clearCache = clearCache;
  return extractor;
}
