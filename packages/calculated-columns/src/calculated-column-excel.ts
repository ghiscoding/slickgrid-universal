import type { ExcelExportStartContext } from '@slickgrid-universal/common';
import {
  evaluateFormulaTokens,
  FORMULA_BUILT_IN_FUNCTIONS,
  isFormulaErrorCode,
  normalizeFormulaOperators,
  tokenizeFormula,
} from '@slickgrid-universal/formula-engine';

import { scanCalculatedColumnReferences } from './calculated-column-reference.js';
import type { CalculatedColumn, FormulaValueProvider } from './interfaces/calculatedColumnsInternal.interface.js';

// Use an explicit set of built-ins with Excel equivalents. Grid-only functions and
// identifiers must never be emitted as executable workbook content.
const excelFunctions = new Set(['ABS', 'AND', 'AVERAGE', 'CONCATENATE', 'IF', 'MAX', 'MIN', 'MOD', 'NOT', 'OR', 'ROUND', 'SQRT', 'SUM']);
type ExcelFormula = (row: number, spannedColumns?: ReadonlySet<string>) => string | undefined;

export function createCalculatedColumnExcelFormulas(
  columns: readonly CalculatedColumn[],
  getColumnName: NonNullable<ExcelExportStartContext['getColumnName']>,
  grouped: boolean,
  formulaService?: FormulaValueProvider,
  exportFxAsFormula = true
): Map<string, ExcelFormula> {
  const columnNames = new Map(columns.map(({ id }, index) => [String(id), getColumnName(index + (grouped ? 2 : 1))]));
  const compiled = new Map<string, { references: string[]; render: ExcelFormula }>();

  compileColumns: for (const column of columns) {
    if (!(column.excelExportOptions?.exportFxAsFormula ?? exportFxAsFormula)) {
      continue;
    }
    const expression = column.calculatedExpression;
    if (typeof expression !== 'string' || expression.includes('\0') || expression.length > 8192) {
      continue;
    }
    let referencePrefix = '__FX_REF_';
    while (expression.toUpperCase().includes(referencePrefix)) {
      referencePrefix += '_';
    }
    const references = new Map<string, string>();
    const { expression: template, referenceIds } = scanCalculatedColumnReferences(expression, (id, index) => {
      const placeholder = referencePrefix + index;
      references.set(placeholder, id);
      return placeholder;
    });
    if (referenceIds.some((id) => !columnNames.has(id))) {
      continue;
    }

    const syntax = normalizeFormulaOperators(template);
    const tokens = tokenizeFormula(syntax);
    if (!tokens || isFormulaErrorCode(evaluateFormulaTokens(tokens, FORMULA_BUILT_IN_FUNCTIONS, { syntaxOnly: true }))) {
      continue;
    }

    const parts: string[] = [];
    let previousEnd = 0;
    for (const [index, token] of tokens.entries()) {
      const { type, value, start, end } = token;
      parts.push(syntax.slice(previousEnd, start).replace(/[^ \t\r\n]/g, ' '));
      previousEnd = end;
      if (type === 'string') {
        // oxlint-disable-next-line no-control-regex -- These characters are invalid in worksheet XML.
        if (/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(value)) {
          continue compileColumns;
        }
        parts.push(`"${value.replaceAll('"', '""')}"`);
      } else if (type === 'identifier') {
        const id = references.get(value);
        const name = value.toUpperCase();
        if (tokens[index + 1]?.value === '(' && tokens[index + 1]?.type === 'paren') {
          if (!excelFunctions.has(name) || formulaService?.getCustomFunction?.(name)) {
            continue compileColumns;
          }
        } else if (id !== undefined) {
          parts.push(`${columnNames.get(id)}\0`);
          continue;
        } else if (name !== 'TRUE' && name !== 'FALSE') {
          continue compileColumns;
        }
        parts.push(value);
      } else if (type === 'bracket') {
        continue compileColumns;
      } else {
        parts.push(value === '==' ? '=' : value === '!=' ? '<>' : value);
      }
    }
    const formula = parts.join('').trim();
    const id = String(column.id);
    compiled.set(id, {
      references: referenceIds,
      render: (row, spannedColumns) =>
        spannedColumns && (spannedColumns.has(id) || referenceIds.some((reference) => spannedColumns.has(reference)))
          ? undefined
          : formula.replaceAll('\0', String(row)),
    });
  }

  // Excel detects cycles even when an IF branch is inactive. Check only the
  // formulas that will be emitted, since other calculated cells are values.
  const formulas = new Map<string, ExcelFormula>();
  const visiting = new Set<string>();
  const canExport = (id: string): boolean => {
    const formula = compiled.get(id);
    if (formulas.has(id) || !formula) {
      return true;
    }
    if (visiting.has(id)) {
      return false;
    }
    visiting.add(id);
    const valid = formula.references.every(canExport);
    visiting.delete(id);
    if (valid) {
      formulas.set(id, formula.render);
    } else {
      compiled.delete(id);
    }
    return valid;
  };
  compiled.forEach((_formula, id) => canExport(id));
  return formulas;
}
