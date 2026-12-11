import { describe, expect, it, vi } from 'vitest';

import { scanCalculatedColumnReferences } from '../calculated-column-reference.js';
import { createCalculatedColumnValueExtractor } from '../index.js';

describe('createCalculatedColumnValueExtractor', () => {
  it('scans repeated references once while preserving quoted bracket text', () => {
    const scan = scanCalculatedColumnReferences(`"[ignored]" & [source] + [source] + '[alsoIgnored]'`, (id, index) => `REF_${index}_${id}`);

    expect(scan.referenceIds).toEqual(['source', 'source']);
    expect(scan.expression).toBe(`"[ignored]" & REF_0_source + REF_1_source + '[alsoIgnored]'`);
    expect(scanCalculatedColumnReferences('[source] + [missing').referenceIds).toEqual(['source']);
  });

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
    getValue.clearCache();
    expect(getValue(item, margin)).toBe(0.5);
    expect(item).toEqual({ sale: 100, cost: 75 });
  });

  it('reads source values inherited from an item prototype', () => {
    class Row {
      get cost() {
        return 5;
      }
    }
    const source = { id: 'cost' };
    const calculated = { id: 'profit', calculatedExpression: '[cost] * 2' };
    const getValue = createCalculatedColumnValueExtractor([source, calculated]);

    expect(getValue(new Row(), source)).toBe(5);
    expect(getValue(new Row(), calculated)).toBe(10);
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

  it('evaluates only the selected IF branch, while validating the syntax of both branches', () => {
    const source = { id: 'source' };
    const getSourceValue = vi.fn(() => 9);
    const skipped = { id: 'skipped', calculatedExpression: '1 + IF(FALSE, [source] + [missing], IF(TRUE, 6, [skipped]))' };
    const selected = { id: 'selected', calculatedExpression: 'IF(TRUE, [source] + [source], [missing])' };
    const defaultFalse = { id: 'default', calculatedExpression: 'IF(FALSE, [missing])' };
    const equals = { id: 'equals', calculatedExpression: 'IF("IF(FALSE, [source])" = "IF(FALSE, [source])", 2, 3)' };
    const invalid = { id: 'invalid', calculatedExpression: 'IF(FALSE, [source] + , 6)' };
    const invalidArity = { id: 'invalidArity', calculatedExpression: 'IF(TRUE)' };
    const missing = { id: 'missingRef', calculatedExpression: 'IF([missing], 1, 2)' };
    const invalidCondition = { id: 'invalidCondition', calculatedExpression: 'IF("other", 1, 2)' };
    const getValue = createCalculatedColumnValueExtractor(
      [source, skipped, selected, defaultFalse, equals, invalid, invalidArity, missing, invalidCondition],
      getSourceValue
    );

    expect(getValue({}, skipped)).toBe(7);
    expect(getValue({}, defaultFalse)).toBe(false);
    expect(getValue({}, equals)).toBe(2);
    expect(getValue({}, invalid)).toBe('#PARSE!');
    expect(getValue({}, invalidArity)).toBe('#VALUE!');
    expect(getValue({}, missing)).toBe('#REF!');
    expect(getValue({}, invalidCondition)).toBe('#VALUE!');
    expect(getSourceValue).not.toHaveBeenCalled();
    expect(getValue({}, selected)).toBe(18);
    expect(getSourceValue).toHaveBeenCalledOnce();
  });

  it('evaluates IF conditions with comparisons against other calculated columns', () => {
    const revenue = { id: 'revenue' };
    const profit = { id: 'profit' };
    const margin = { id: 'margin', calculatedExpression: '[profit] / [revenue]' };
    const health = { id: 'health', calculatedExpression: 'IF([margin] >= 0.25, "Healthy", "Review")' };
    const getValue = createCalculatedColumnValueExtractor([revenue, profit, margin, health]);

    expect(getValue({ revenue: 100, profit: 30 }, health)).toBe('Healthy');
    expect(getValue({ revenue: 100, profit: 20 }, health)).toBe('Review');
  });

  it('allows Formula Editor custom functions to override built-in functions', () => {
    const customIf = vi.fn(() => 'custom');
    let useCustomIf = true;
    const calculated = { id: 'calculated', calculatedExpression: 'IF(TRUE, "built-in", "fallback")' };
    const getValue = createCalculatedColumnValueExtractor([calculated], undefined, (functionName) =>
      functionName === 'IF' && useCustomIf ? customIf : undefined
    );

    expect(getValue({}, calculated)).toBe('custom');
    expect(customIf).toHaveBeenCalledOnce();
    useCustomIf = false;
    expect(getValue({}, calculated)).toBe('built-in');
  });

  it('avoids case-insensitive collisions with generated lazy IF function names', () => {
    const calculated = { id: 'calculated', calculatedExpression: 'IF(TRUE, 1, 2) + __calculated_if_0()' };
    const getValue = createCalculatedColumnValueExtractor([calculated], undefined, (functionName) =>
      functionName === '__CALCULATED_IF_0' ? () => 10 : undefined
    );

    expect(getValue({}, calculated)).toBe(11);
  });

  it('checks versioned custom-function registries only when the registry changes', () => {
    const source = { id: 'source' };
    const calculated = { id: 'calculated', calculatedExpression: 'SUM([source]) + RATE()' };
    let registryVersion = 0;
    let rate = () => 2;
    const getCustomFunction = vi.fn((name: string) => (name === 'RATE' ? rate : undefined));
    const getValue = createCalculatedColumnValueExtractor([source, calculated], undefined, getCustomFunction, () => registryVersion);
    const item = { source: 1 };

    expect(getValue(item, calculated)).toBe(3);
    const initialLookupCount = getCustomFunction.mock.calls.length;
    expect(initialLookupCount).toBeGreaterThan(0);
    expect(getValue(item, calculated)).toBe(3);
    expect(getCustomFunction).toHaveBeenCalledTimes(initialLookupCount);

    rate = () => 4;
    registryVersion++;
    expect(getValue(item, calculated)).toBe(5);
    expect(getCustomFunction.mock.calls.length).toBeGreaterThan(initialLookupCount);
  });

  it('caches calculated intermediates when evaluating a dependent column', () => {
    const source = { id: 'source' };
    const gross = { id: 'gross', calculatedExpression: '[source] * 2' };
    const tax = { id: 'tax', calculatedExpression: '[gross] * RATE()' };
    const total = { id: 'total', calculatedExpression: '[gross] + [tax]' };
    let rateCalls = 0;
    const rateFunction = () => {
      rateCalls++;
      return 0.15;
    };
    const getValue = createCalculatedColumnValueExtractor([source, gross, tax, total], undefined, (name) => (name === 'RATE' ? rateFunction : undefined));
    const item = { source: 100 };

    expect(getValue(item, total)).toBe(230);
    expect(rateCalls).toBe(1);
    expect(getValue(item, gross)).toBe(200);
    expect(getValue(item, tax)).toBe(30);
    expect(rateCalls).toBe(1);
  });

  it('revalidates sibling columns that share a source value', () => {
    const source = { id: 'source' };
    const first = { id: 'first', calculatedExpression: '[source] + 1' };
    const second = { id: 'second', calculatedExpression: '[source] + 2' };
    const total = { id: 'total', calculatedExpression: '[first] + [second]' };
    const getValue = createCalculatedColumnValueExtractor([source, first, second, total]);
    const item = { source: 1 };

    expect(getValue(item, total)).toBe(5);
    item.source = 10;
    expect(getValue(item, second)).toBe(12);
  });

  it('carries dependencies from a cached intermediate into sibling evaluations', () => {
    const source = { id: 'source' };
    const shared = { id: 'shared', calculatedExpression: '[source] + 1' };
    const first = { id: 'first', calculatedExpression: '[shared] + 2' };
    const second = { id: 'second', calculatedExpression: '[shared] + 3' };
    const total = { id: 'total', calculatedExpression: '[first] + [second]' };
    const getValue = createCalculatedColumnValueExtractor([source, shared, first, second, total]);
    const item = { source: 1 };

    expect(getValue(item, shared)).toBe(2);
    expect(getValue(item, total)).toBe(9);
    item.source = 10;
    expect(getValue(item, second)).toBe(14);
  });

  it('preserves literal text and errors through cached calculated references', () => {
    const literal = { id: 'literal', calculatedExpression: '"#REF!"' };
    const error = { id: 'error', calculatedExpression: '[missing]' };
    const literalResult = { id: 'literalResult', calculatedExpression: '[literal] & "x"' };
    const errorResult = { id: 'errorResult', calculatedExpression: '[error] & "x"' };
    const columns = [literal, error, literalResult, errorResult];
    const cold = createCalculatedColumnValueExtractor(columns);
    const warm = createCalculatedColumnValueExtractor(columns);
    const item = {};

    expect(cold(item, literalResult)).toBe('#REF!x');
    expect(cold(item, errorResult)).toBe('#REF!');
    expect(warm(item, literal)).toBe('#REF!');
    expect(warm(item, literal)).toBe('#REF!');
    expect(warm(item, error)).toBe('#REF!');
    expect(warm(item, literalResult)).toBe('#REF!x');
    expect(warm(item, errorResult)).toBe('#REF!');
  });

  it('memoizes calculated values until cache invalidation or the next microtask', async () => {
    const source = { id: 'source' };
    const calculated = { id: 'calculated', calculatedExpression: 'DOUBLE([source])' };
    const getSourceValue = vi.fn((item: object) => Reflect.get(item, 'source') as number);
    const double = vi.fn((value: number) => value * 2);
    const getValue = createCalculatedColumnValueExtractor([source, calculated], getSourceValue, () => double);
    const item = { source: 5 };

    expect(getValue(item, calculated)).toBe(10);
    expect(getValue(item, calculated)).toBe(10);
    expect(getSourceValue).toHaveBeenCalledTimes(2);
    expect(double).toHaveBeenCalledOnce();

    item.source = 10;
    expect(getValue(item, calculated)).toBe(20);
    getValue.clearCache();
    expect(getValue(item, calculated)).toBe(20);
    expect(double).toHaveBeenCalledTimes(3);

    item.source = 20;
    await Promise.resolve();
    expect(getValue(item, calculated)).toBe(40);
    expect(double).toHaveBeenCalledTimes(4);
  });

  it('does not memoize calculations whose source values are mutable objects', () => {
    const source = { id: 'source' };
    const calculated = { id: 'calculated', calculatedExpression: 'DOUBLE([source])' };
    const double = vi.fn((value: unknown) => Number(value) * 2);
    const getValue = createCalculatedColumnValueExtractor([source, calculated], undefined, () => double);
    const item = { source: { value: 5, valueOf: () => 5 } };

    expect(getValue(item, calculated)).toBe(10);
    expect(getValue(item, calculated)).toBe(10);
    expect(double).toHaveBeenCalledTimes(2);
  });

  it('handles deep dependency chains and cycles across deferred columns', () => {
    const columns = Array.from({ length: 2000 }, (_, index) => ({
      id: String(index),
      calculatedExpression: index ? `[${index - 1}] + 1` : '1',
    }));
    const last = columns[columns.length - 1];
    expect(createCalculatedColumnValueExtractor(columns)({}, last)).toBe(2000);
    columns[0].calculatedExpression = `[${last.id}]`;
    expect(createCalculatedColumnValueExtractor(columns)({}, last)).toBe('#CIRCREF!');
  });

  it('keeps dates as dates and uses fresh source values for every evaluation', () => {
    const source = { id: 'date' };
    const next = { id: 'next', calculatedExpression: '[date] + 1' };
    const getValue = createCalculatedColumnValueExtractor([source, next]);
    const item = { date: new Date(2026, 0, 1) };
    expect(getValue(item, next)).toEqual(new Date(2026, 0, 2));
    expect(getValue(item, next)).toEqual(new Date(2026, 0, 2));
    item.date = new Date(2026, 0, 10);
    expect(getValue(item, next)).toEqual(new Date(2026, 0, 11));
  });

  it('revalidates cached values after an in-place Date mutation or type replacement', () => {
    const source = { id: 'date' };
    const calculated = { id: 'millis', calculatedExpression: 'MILLIS([date])' };
    const millis = vi.fn((value: unknown) => (value instanceof Date ? value.getTime() : value));
    const getValue = createCalculatedColumnValueExtractor([source, calculated], undefined, (name) => (name === 'MILLIS' ? millis : undefined));
    const date = new Date(1);
    const item: { date: unknown } = { date };

    expect(getValue(item, calculated)).toBe(1);
    date.setTime(2);
    expect(getValue(item, calculated)).toBe(2);
    item.date = 2;
    expect(getValue(item, calculated)).toBe(2);
    expect(millis).toHaveBeenCalledTimes(3);
  });
});
