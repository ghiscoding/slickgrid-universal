import type { FormulaErrorCode, FormulaErrorConstants } from './interfaces.js';

export type { FormulaErrorCode, FormulaErrorConstants } from './interfaces.js';

export const FORMULA_ERROR: FormulaErrorConstants = {
  CIRCREF: '#CIRCREF!',
  DIV0: '#DIV/0!',
  ERROR: '#ERROR!',
  NA: '#N/A',
  NAME: '#NAME?',
  NULL: '#NULL!',
  NUM: '#NUM!',
  PARSE: '#PARSE!',
  REF: '#REF!',
  VALUE: '#VALUE!',
};

const FORMULA_ERROR_VALUES = new Set<string>(Object.values(FORMULA_ERROR));

export function isFormulaErrorCode(value: unknown): value is FormulaErrorCode {
  return typeof value === 'string' && FORMULA_ERROR_VALUES.has(value);
}
