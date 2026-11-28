import {
  createFormulaFunctionRegistry,
  evaluateFormulaWithParser,
  FORMULA_ERROR,
  FORMULA_QUOTED_STRING_PATTERN,
  formulaLiteralText,
  formulaReference,
  transformFormulaOutsideQuotedStrings,
  unwrapFormulaReference,
} from '@slickgrid-universal/formula-engine';

export type CalculatedColumnType = 'number' | 'currency' | 'percentage' | 'text';

export interface CalculatedColumnDefinition {
  id: string | number;
  field?: string;
  calculatedExpression?: string;
  calculatedType?: CalculatedColumnType;
}

type ValueExtractor = (item: object, column: CalculatedColumnDefinition) => unknown;

interface CompiledExpression {
  expression: string;
  references: Map<string, string>;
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

/** Creates a SlickGrid value extractor for the supplied column definitions. */
export function createCalculatedColumnValueExtractor(
  definitions: readonly CalculatedColumnDefinition[],
  getSourceValue: ValueExtractor = (item, column) => {
    const field = column.field ?? column.id;
    return Object.prototype.hasOwnProperty.call(item, field) ? Reflect.get(item, field) : undefined;
  }
): ValueExtractor {
  const columns = new Map(definitions.map((column) => [String(column.id), column]));
  const expressions = new Map<string, CompiledExpression>();
  const functions = createFormulaFunctionRegistry(new Map());
  for (const definition of definitions) {
    if (definition.calculatedExpression !== undefined) {
      expressions.set(String(definition.id), compileExpression(definition.calculatedExpression));
    }
  }

  return (item, column) => {
    const columnId = String(column.id);
    if (!expressions.has(columnId)) {
      return getSourceValue(item, column);
    }

    const visiting = new Set<string>();
    const results = new Map<string, unknown>();
    const evaluateColumn = (id: string): unknown => {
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
        return typeof value === 'string' ? formulaLiteralText(value) : (value ?? null);
      }
      visiting.add(id);
      const references = new Map(
        Array.from(compiled.references, ([name, reference]) => [name, formulaReference(evaluateColumn(reference))])
      );
      const result = evaluateFormulaWithParser(compiled.expression, functions, { references, preserveLiteral: true });
      visiting.delete(id);
      results.set(id, result);
      return result;
    };

    try {
      return unwrapFormulaReference(evaluateColumn(columnId));
    } catch {
      return FORMULA_ERROR.ERROR;
    }
  };
}
