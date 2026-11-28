import { describe, expect, it } from 'vitest';
import { createCalculatedColumnValueExtractor } from '../index.js';

describe('createCalculatedColumnValueExtractor', () => {
  it('reads inputs by column id and recomputes chained expressions after an edit', () => {
    const revenue = { id: 1, field: 'sale' };
    const cost = { id: 'cost' };
    const profit = { id: 'profit', calculatedExpression: '[1] - [cost]' };
    const margin = { id: 'margin', calculatedExpression: 'ROUND(([profit] + [profit]) / [1], 2)' };
    const getValue = createCalculatedColumnValueExtractor([revenue, cost, profit, margin]);
    const item = { sale: 100, cost: 50 };

    expect(getValue(item, revenue)).toBe(100);
    expect(getValue(item, margin)).toBe(1);
    item.cost = 75;
    expect(getValue(item, margin)).toBe(0.5);
    expect(item).toEqual({ sale: 100, cost: 75 });
  });

  it('handles missing, invalid and circular references and evaluation errors', () => {
    const source = { id: 'source' };
    const missing = { id: 'missing', calculatedExpression: '[unknown]' };
    const invalid = { id: 'invalid', calculatedExpression: '[source] +' };
    const circular = { id: 'circular', calculatedExpression: '[circular]' };
    const badValue = { id: 'badValue', calculatedExpression: '[source] + 1' };
    const getValue = createCalculatedColumnValueExtractor([source, missing, invalid, circular, badValue]);

    expect(getValue({}, missing)).toBe('#REF!');
    expect(getValue({}, invalid)).toBe('#PARSE!');
    expect(getValue({}, circular)).toBe('#CIRCREF!');
    expect(getValue({}, badValue)).toBe(1);
    expect(getValue({ source: Symbol() }, badValue)).toBe('#ERROR!');
  });

  it('preserves quoted references and source values that look like errors', () => {
    const source = { id: 'source' };
    const message = { id: 'message', calculatedExpression: '"[unknown]" & [source]' };
    const comparison = { id: 'comparison', calculatedExpression: '[source] = "#REF!"' };
    const getValue = createCalculatedColumnValueExtractor([source, message, comparison]);

    expect(getValue({ source: '#REF!' }, message)).toBe('[unknown]#REF!');
    expect(getValue({ source: '#REF!' }, comparison)).toBe(true);
  });
});
