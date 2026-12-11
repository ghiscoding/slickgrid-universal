import { describe, expect, it } from 'vitest';

import { createCalculatedColumnExcelFormulas } from '../calculated-column-excel.js';

describe('calculated column Excel formulas', () => {
  const columnName = (index: number) => ' ABCDEFGHIJKLMNOPQRSTUVWXYZ'[index];

  it('translates supported functions, string literals, comparisons and references', () => {
    const formulas = createCalculatedColumnExcelFormulas(
      [
        { id: 'cost', field: 'cost' },
        { id: 'status', calculatedExpression: String.raw`IF([cost] != 2e3, '[cost] says "hi"', IF([cost] == 0, "a\"b", TRUE))` },
        { id: 'total', calculatedExpression: '[cost] * TAX_RATE()' },
        { id: 'dependent', calculatedExpression: 'ROUND([total] + [cost], 2)' },
        { id: 'literal', calculatedExpression: '[cost] & "__FX_REF_"' },
      ],
      columnName,
      false
    );
    expect(formulas.get('status')?.(9)).toBe('IF(A9 <> 2e3, "[cost] says ""hi""", IF(A9 = 0, "a""b", TRUE))');
    expect(formulas.has('total')).toBe(false);
    expect(formulas.get('dependent')?.(9)).toBe('ROUND(C9 + A9, 2)');
    expect(formulas.get('literal')?.(9)).toBe('A9 & "__FX_REF_"');
  });

  it('rejects missing references, custom overrides, cycles and expressions Excel cannot safely evaluate', () => {
    const formulas = createCalculatedColumnExcelFormulas(
      [
        { id: 'missing', calculatedExpression: '[hidden] * 2' },
        { id: 'left', calculatedExpression: 'IF(FALSE, [right], 42)' },
        { id: 'right', calculatedExpression: '[left]' },
        { id: 'custom', calculatedExpression: 'SUM(1, 2)' },
        { id: 'external', calculatedExpression: 'Sheet1!A1' },
        { id: 'unsupportedToken', calculatedExpression: '1 | 2' },
        { id: 'array', calculatedExpression: 'MAX([])' },
        { id: 'name', calculatedExpression: 'A1 + 2' },
        { id: 'invalid', calculatedExpression: '1 +' },
        { id: 'nul', calculatedExpression: '"\\u0000"' },
        { id: 'rawNul', calculatedExpression: '\0' },
        { id: 'length', calculatedExpression: '1'.repeat(8193) },
      ],
      columnName,
      false,
      { pluginName: 'FormulaService', getEvaluatedCellValue: () => 0, getCustomFunction: (name) => (name === 'SUM' ? () => 3 : undefined) }
    );
    expect(formulas.size).toBe(0);
  });
});
