import { describe, expect, it, vi } from 'vitest';

import { FORMULA_ERROR } from '../formula-errors.js';
import { createFormulaFunctionRegistry, FORMULA_BUILT_IN_FUNCTIONS, formulaDateToSerial, formulaReference } from '../formula-functions.js';
import { compileFormulaLazyIfTree, isFormulaPositionInString, normalizeFormulaOperators, rewriteFormulaLazyIfCalls } from '../formula-syntax.js';

describe('formula syntax helpers', () => {
  it('detects positions inside closed, doubled-quote, escaped and unterminated string literals', () => {
    const formula = `A1&"a""b"&'c'&"d`;
    expect(isFormulaPositionInString(formula, 2)).toBe(false);
    expect(isFormulaPositionInString(formula, 6)).toBe(true);
    expect(isFormulaPositionInString(formula, 9)).toBe(false);
    expect(isFormulaPositionInString(formula, 12)).toBe(true);
    expect(isFormulaPositionInString(formula, 14)).toBe(false);
    expect(isFormulaPositionInString(formula, formula.length)).toBe(true);
    expect(isFormulaPositionInString(`"a\\"b"+1`, 4)).toBe(true);
  });

  it('normalizes operators outside quoted text', () => {
    expect(normalizeFormulaOperators(`1 <> 2 & "a=b" & '=b'`)).toBe(`1 != 2 & "a=b" & '=b'`);
  });

  it('rewrites valid IF calls lazily and leaves malformed calls intact', () => {
    const functions = new Map([['__TEST_0', () => 'occupied']]);
    const evaluate = vi.fn((expression: string) => (expression === 'TRUE' ? true : Number(expression)));
    const expression = rewriteFormulaLazyIfCalls('IF(TRUE, 2, 3) + IF("unterminated, 4, 5)', functions, {
      functionPrefix: '__TEST_',
      evaluate,
    });
    expect(expression).toContain('__TEST_1()');
    expect(expression).toContain('IF("unterminated, 4, 5)');
    expect(functions.get('__TEST_1')?.()).toBe(2);
    expect(evaluate).toHaveBeenCalledTimes(2);
  });

  it('compiles nested IF calls into reusable branch plans with unique generated names', () => {
    const compiled = compileFormulaLazyIfTree('IF(TRUE, 1, IF(FALSE, 2, IF(TRUE, 3, 4)))', '__TEST_');
    const outer = compiled.calls[0];
    const nested = outer.compiledArgs?.[2].calls[0];
    const deepest = nested?.compiledArgs?.[2].calls[0];

    expect(outer.name).not.toBe(nested?.name);
    expect(nested?.name).not.toBe(deepest?.name);
    expect(compiled.sourceExpression).toBe('IF(TRUE, 1, IF(FALSE, 2, IF(TRUE, 3, 4)))');
    expect(deepest?.compiledArgs?.[1].sourceExpression.trim()).toBe('3');
  });

  it('reserves occupied lazy IF names without regard to case', () => {
    const compiled = compileFormulaLazyIfTree('IF(TRUE, 1, IF(FALSE, 2, 3)) + __test_0()', '__TEST_');
    const outer = compiled.calls[0];
    const nested = outer.compiledArgs?.[2].calls[0];

    expect(outer.name).toBe('__TEST_1');
    expect(nested?.name).not.toBe('__test_0');
    expect(nested?.name).not.toBe(outer.name);
  });
});

describe('createFormulaFunctionRegistry', () => {
  it('reuses one built-in registry without leaking custom overrides', () => {
    const builtIns = FORMULA_BUILT_IN_FUNCTIONS;
    const custom = createFormulaFunctionRegistry(new Map([['ABS', () => 42]]));

    expect(FORMULA_BUILT_IN_FUNCTIONS).toBe(builtIns);
    expect(custom).not.toBe(builtIns);
    expect(custom.get('ABS')?.(-1)).toBe(42);
    expect(builtIns.get('ABS')?.(-1)).toBe(1);
  });

  it('supports spreadsheet math functions and function aliases', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    expect(registry.get('ABS')?.(-4)).toBe(4);
    expect(registry.get('ABS')?.(formulaReference('-2.5'))).toBe(2.5);
    expect(registry.get('ABS')?.(null)).toBe(0);
    expect(registry.get('ABS')?.(true)).toBe(1);
    expect(registry.get('SQRT')?.(16)).toBe(4);
    expect(registry.get('SQRT')?.(-1)).toBe(FORMULA_ERROR.NUM);
    expect(registry.get('MOD')?.(-3, 2)).toBe(1);
    expect(registry.get('MOD')?.(3, -2)).toBe(-1);
    expect(registry.get('MOD')?.(-3, -2)).toBe(-1);
    expect(registry.get('MOD')?.(-4, 2)).toBe(0);
    expect(registry.get('MOD')?.(4, 0)).toBe(FORMULA_ERROR.DIV0);
    expect(registry.get('ROUND')?.(-1.475, 2)).toBe(-1.48);
    expect(registry.get('ROUND')?.(1.005, 2)).toBe(1.01);
    expect(registry.get('ROUND')?.(2.5, 0)).toBe(3);
    expect(registry.get('ROUND')?.(-2.5, 0)).toBe(-3);
    expect(registry.get('ROUND')?.(626.3, -3)).toBe(1000);
    expect(registry.get('ROUND')?.(2.5, 0.9)).toBe(3);
    expect(registry.get('ROUND')?.(-0.001, 2)).toBe(0);
    expect(registry.get('ROUND')?.(2, 309)).toBe(2);
    expect(registry.get('ROUND')?.(2, -309)).toBe(0);
    expect(registry.get('ROUND')?.(1e200, 200)).toBe(1e200);
    expect(registry.get('ROUND')?.(1.79e308, -308)).toBe(FORMULA_ERROR.NUM);
    for (const name of ['ABS', 'SQRT', 'ROUND', 'MOD']) {
      expect(registry.get(name)?.()).toBe(FORMULA_ERROR.VALUE);
      expect(registry.get(name)?.('text', 2)).toBe(FORMULA_ERROR.VALUE);
    }
    expect(registry.get('ABS')?.('')).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('ABS')?.('1e999')).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('ABS')?.([1])).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('MOD')?.(1, 2, 3)).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('CONCATENATE')?.('x', ['y', 'z'])).toBe('xyz');
    expect(registry.get('RANDOM')).toBe(registry.get('RAND'));
    expect(registry.get('RAN')).toBe(registry.get('RAND'));
    expect(createFormulaFunctionRegistry(new Map([['RAN', () => 42]])).get('RAN')?.()).toBe(42);
  });

  it('should include core arithmetic/stat functions', () => {
    const registry = createFormulaFunctionRegistry(new Map());

    expect(registry.get('SUM')?.(1, 2, '3', true, null, undefined)).toBe(7);
    expect(registry.get('SUM')?.('')).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('PRODUCT')?.(2, '3', true)).toBe(6);
    expect(registry.get('MIN')?.(6, '2', 8)).toBe(2);
    expect(registry.get('MIN')?.()).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('MAX')?.(6, '2', 8)).toBe(8);
    expect(registry.get('MAX')?.()).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('AVERAGE')?.(2, 4, '6')).toBe(4);
    expect(registry.get('AVERAGE')?.()).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('MEDIAN')?.(10, 2, 6, 8)).toBe(7);
    expect(registry.get('MEDIAN')?.(1, 2, 3)).toBe(2);
    expect(registry.get('MEDIAN')?.()).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('POWER')?.('2', 3)).toBe(8);
    expect(registry.get('SUM')?.({ foo: 1 } as any, 2)).toBe(FORMULA_ERROR.VALUE);
  });

  it('ignores blank values in statistical ranges while retaining zero', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    const values = [null, 2, undefined, 4, '', 0];
    expect(registry.get('AVERAGE')?.(values)).toBe(2);
    expect(registry.get('MEDIAN')?.(values)).toBe(2);
    expect(registry.get('MIN')?.([null, 2, 4])).toBe(2);
    expect(registry.get('MAX')?.([null, -2, -4])).toBe(-2);
    expect(registry.get('PRODUCT')?.([null, 2, 4])).toBe(8);
    expect(registry.get('AVERAGE')?.([null, undefined, ''])).toBe(FORMULA_ERROR.DIV0);
    for (const name of ['MIN', 'MAX', 'AVERAGE', 'MEDIAN']) {
      expect(registry.get(name)?.('not numeric')).toBe(FORMULA_ERROR.VALUE);
    }
    expect(registry.get('POWER')?.(true, 2)).toBe(1);
    expect(registry.get('POWER')?.({}, 2)).toBe(FORMULA_ERROR.VALUE);
  });

  it('should evaluate IF and concatenation helpers', () => {
    const registry = createFormulaFunctionRegistry(new Map());

    expect(registry.get('IF')?.(true, 'yes', 'no')).toBe('yes');
    expect(registry.get('IF')?.(false, 'yes', 'no')).toBe('no');
    expect(registry.get('CONCAT')?.('a', ['b', 'c'], null, undefined, 1)).toBe('abc1');
    expect(registry.get('CONCAT')?.(true, formulaReference(false), [true, null])).toBe('TRUEFALSETRUE');
    for (const name of ['SUM', 'PRODUCT', 'CONCAT', 'CONCATENATE']) {
      expect(registry.get(name)?.()).toBe(FORMULA_ERROR.VALUE);
    }
    expect(registry.get('CONCAT')?.('')).toBe('');
    const date = new Date(1900, 0, 1);
    expect(registry.get('CONCAT')?.('date:', date)).toBe(`date:${formulaDateToSerial(date)}`);
    expect(registry.get('PRODUCT')?.(formulaReference(null))).toBe(0);
    expect(registry.get('PRODUCT')?.([formulaReference(null), formulaReference('')])).toBe(0);
  });

  it('limits the number of arguments without limiting the size of a range', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    const values = Array(255).fill(1);
    for (const name of ['SUM', 'PRODUCT', 'MIN', 'MAX', 'AVERAGE', 'MEDIAN', 'COUNT', 'COUNTA']) {
      expect(registry.get(name)?.(...values)).not.toBe(FORMULA_ERROR.VALUE);
      expect(registry.get(name)?.(...values, 1)).toBe(FORMULA_ERROR.VALUE);
    }
    expect(registry.get('SUM')?.(Array(256).fill(1))).toBe(256);
    for (const name of ['CONCAT', 'CONCATENATE']) {
      expect(registry.get(name)?.(...Array(253).fill('a'))).toHaveLength(253);
      expect(registry.get(name)?.(...Array(254).fill('a'))).toBe(FORMULA_ERROR.VALUE);
    }
  });

  it('handles multiple large ranges in MIN and MAX without spreading values', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    const first = Array.from({ length: 150_000 }, (_, index) => index);
    const second = Array.from({ length: 150_000 }, (_, index) => index - 150_000);

    expect(registry.get('MIN')?.(first, second)).toBe(-150_000);
    expect(registry.get('MAX')?.(first, second)).toBe(149_999);
  });

  it('should evaluate count functions with numeric and blank semantics', () => {
    const registry = createFormulaFunctionRegistry(new Map());

    expect(registry.get('COUNT')?.(1, '2', 'x', '', null, undefined, Infinity)).toBe(2);
    expect(registry.get('COUNT')?.([formulaReference(4), formulaReference('4'), null])).toBe(1);
    const date = new Date(2024, 0, 1);
    const invalidDate = new Date(NaN);
    expect(registry.get('COUNT')?.(date, invalidDate, formulaReference(date), formulaReference(invalidDate))).toBe(2);
    expect(registry.get('COUNT')?.([formulaReference(date), formulaReference(invalidDate), date, '2024-01-01'])).toBe(2);
    expect(registry.get('COUNT')?.(formulaReference(4), formulaReference(0), formulaReference('4'), formulaReference(null), formulaReference(Infinity))).toBe(
      2
    );
    expect(registry.get('COUNTA')?.(1, '2', '', null, undefined, false)).toBe(4);
    expect(registry.get('COUNTA')?.('')).toBe(1);
    expect(registry.get('COUNTA')?.(formulaReference(''))).toBe(1);
    expect(registry.get('COUNTBLANK')?.([1, '', null, undefined, 'x'])).toBe(3);
    expect(registry.get('COUNT')?.()).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('COUNTA')?.()).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('COUNTBLANK')?.()).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('COUNTBLANK')?.([null], [null])).toBe(FORMULA_ERROR.VALUE);
  });

  it('should evaluate COUNTIF and SUMIF criteria operators', () => {
    const registry = createFormulaFunctionRegistry(new Map());

    expect(registry.get('COUNTIF')?.([1, 2, 3, 4], '>2')).toBe(2);
    expect(registry.get('COUNTIF')?.(['a', 'b', 'a'], 'a')).toBe(2);
    expect(registry.get('COUNTIF')?.([true, false, true], true)).toBe(2);

    expect(registry.get('SUMIF')?.([1, 2, 3, 4], '>2')).toBe(7);
    expect(registry.get('SUMIF')?.([1, 2, 3, 4], '<=2', [10, 20, 30, 40])).toBe(30);
    expect(registry.get('SUMIF')?.(['x', 'y'], '=x', [4, 9])).toBe(4);
    expect(registry.get('COUNTIF')?.([1, 2, 3, 4], '<3')).toBe(2);
    expect(registry.get('COUNTIF')?.([1, 2, 3, 4], '>=3')).toBe(2);
    expect(registry.get('COUNTIF')?.(['a', 'b', 'a'], '<>a')).toBe(1);
    expect(registry.get('COUNTIF')?.(['a', null], null)).toBe(1);
  });

  it('matches case-insensitive text, wildcard escapes and blank criteria', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    const count = registry.get('COUNTIF')!;
    const values = ['Apple', 'apple ', 'APPLE', 'a*ple', 'a?ple', 'a~ple', 'aple', '', null, 0, true];
    expect(count(values, 'apple')).toBe(2);
    expect(count(values, 'apple ')).toBe(1);
    expect(count(values, 'a?ple')).toBe(5);
    expect(count(values, 'a*ple')).toBe(6);
    expect(count(values, 'a~*ple')).toBe(1);
    expect(count(values, 'a~?ple')).toBe(1);
    expect(count(values, 'a~~ple')).toBe(1);
    expect(count(['a~b', 'a~', '~'], 'a~b')).toBe(1);
    expect(count(['a~b', 'a~', '~'], 'a~')).toBe(1);
    expect(count(values, '')).toBe(2);
    expect(count(values, '<>')).toBe(9);
    expect(count(values, '*')).toBe(8);
    expect(count(values, '<>a*')).toBe(3);
    expect(count(values, formulaReference(null))).toBe(1);
    expect(count(values, formulaReference(''))).toBe(2);
    expect(count(['Apple', 'banana'], '>=BANANA')).toBe(1);
    expect(count(['a\nb', 'ABC'], 'A?B')).toBe(1);
    expect(count(['literal.+()'], 'literal.+()')).toBe(1);
    expect(count(['a'.repeat(4000) + 'b'], '*a*a*a*a*a*a*a*z')).toBe(0);
    expect(count([1])).toBe(FORMULA_ERROR.VALUE);
    expect(count([1], 1, 1)).toBe(FORMULA_ERROR.VALUE);
  });

  it('sums only numeric sum-range values for matching criteria', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    const sumif = registry.get('SUMIF')!;
    expect(sumif(['Apple', 'apples', 'pear', 'APPLE'], 'apple*', [3, '4', 100, true])).toBe(3);
    expect(sumif([1, 2, '3', 4], '>=2')).toBe(6);
    expect(sumif(['Apple', 'apple'], 'APPLE', [null, -3])).toBe(-3);
    expect(sumif([1])).toBe(FORMULA_ERROR.VALUE);
    expect(sumif([1], 1, [2], 4)).toBe(FORMULA_ERROR.VALUE);
  });

  it('should normalize non-finite, boolean, numeric, and invalid numeric values', () => {
    const registry = createFormulaFunctionRegistry(new Map());

    expect(registry.get('SUM')?.(true, false, ' 2 ')).toBe(3);
    expect(registry.get('SUM')?.(Infinity)).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('SUM')?.('not numeric')).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('SUM')?.([Number.NaN])).toBe(0);
  });

  it('should expose date/random/error helpers', () => {
    const registry = createFormulaFunctionRegistry(new Map());

    const now = registry.get('NOW')?.();
    const today = registry.get('TODAY')?.();
    const rand = registry.get('RAND')?.();

    expect(now).toBeInstanceOf(Date);
    expect(today).toBeInstanceOf(Date);
    expect((today as Date).getHours()).toBe(0);
    expect((today as Date).getMinutes()).toBe(0);
    expect(typeof rand).toBe('number');
    expect((rand as number) >= 0 && (rand as number) <= 1).toBe(true);
    expect(registry.get('NA')?.()).toBe(FORMULA_ERROR.NA);
  });

  it('converts dates to Excel serial values in numeric functions', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    const date = new Date(2024, 0, 1, 12);
    expect(formulaDateToSerial(new Date(1900, 0, 1))).toBe(1);
    expect(formulaDateToSerial(new Date(1900, 1, 28))).toBe(59);
    expect(formulaDateToSerial(new Date(1900, 2, 1))).toBe(61);
    expect(formulaDateToSerial(date)).toBe(45292.5);
    expect(Number.isNaN(formulaDateToSerial(new Date(NaN)))).toBe(true);
    expect(Number.isNaN(formulaDateToSerial(new Date(1899, 11, 31)))).toBe(true);
    expect(registry.get('SUM')?.(formulaReference(date))).toBe(45292.5);
    expect(registry.get('AVERAGE')?.([formulaReference(date)])).toBe(45292.5);
    expect(registry.get('ABS')?.(date)).toBe(45292.5);
    expect(registry.get('SUMIF')?.([date], date, [2])).toBe(2);
  });

  it('coerces IF conditions to logical values rather than using JavaScript truthiness', () => {
    const conditional = createFormulaFunctionRegistry(new Map()).get('IF')!;
    expect(conditional('FALSE', 1, 2)).toBe(2);
    expect(conditional('true', 1, 2)).toBe(1);
    expect(conditional(0, 1, 2)).toBe(2);
    expect(conditional(-1, 1, 2)).toBe(1);
    expect(conditional('text', 1, 2)).toBe(FORMULA_ERROR.VALUE);
    expect(conditional(null, 1, 2)).toBe(2);
    expect(conditional(new Date(2024, 0, 1), 1, 2)).toBe(1);
    expect(conditional(new Date(NaN), 1, 2)).toBe(FORMULA_ERROR.VALUE);
  });

  it('validates fixed-arity built-ins and reports invalid powers', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    expect(registry.get('IF')?.(true)).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('IF')?.(false, 1)).toBe(false);
    expect(registry.get('IF')?.(true, 1, 2, 3)).toBe(FORMULA_ERROR.VALUE);
    for (const name of ['RAND', 'RANDOM', 'RAN', 'NOW', 'TODAY', 'NA']) {
      expect(registry.get(name)?.(1)).toBe(FORMULA_ERROR.VALUE);
    }
    expect(registry.get('POWER')?.(2)).toBe(FORMULA_ERROR.VALUE);
    expect(registry.get('POWER')?.(0, 0)).toBe(FORMULA_ERROR.NUM);
    expect(registry.get('POWER')?.(0, -1)).toBe(FORMULA_ERROR.DIV0);
    expect(registry.get('POWER')?.(-1, 0.5)).toBe(FORMULA_ERROR.NUM);
    expect(registry.get('POWER')?.(1e200, 2)).toBe(FORMULA_ERROR.NUM);
    expect(registry.get('POWER')?.('text', 2)).toBe(FORMULA_ERROR.VALUE);
    expect(createFormulaFunctionRegistry(new Map([['RAND', (...args: unknown[]) => args.length]])).get('RAND')?.(1)).toBe(1);
  });

  it('should accept valid custom functions and ignore invalid names/non-functions', () => {
    const customSpy = vi.fn((a: number, b: number) => a + b + 1);
    const registry = createFormulaFunctionRegistry(
      new Map<string, (...args: any[]) => unknown>([
        ['CUSTOM_ADD', customSpy],
        ['sum', ((a: number, b: number) => a - b) as any],
        ['1BAD', ((x: number) => x) as any],
        ['ALSO_BAD', 123 as any],
      ])
    );

    expect(registry.get('CUSTOM_ADD')?.(2, 3)).toBe(6);
    expect(customSpy).toHaveBeenCalledTimes(1);
    // lowercase key must not override built-ins due to name validation
    expect(registry.get('SUM')?.(2, 3)).toBe(5);
    expect(registry.has('1BAD')).toBe(false);
  });

  it('should allow uppercase custom names to override built-ins intentionally', () => {
    const registry = createFormulaFunctionRegistry(new Map<string, (...args: any[]) => unknown>([['SUM', ((a: number, b: number) => a - b) as any]]));

    expect(registry.get('SUM')?.(9, 4)).toBe(5);
  });

  it('should return false on unexpected criteria operator fallback', () => {
    const registry = createFormulaFunctionRegistry(new Map());
    const originalMatch = String.prototype.match;

    const matchSpy = vi.spyOn(String.prototype as any, 'match').mockImplementation(function (this: string, ...args: any[]) {
      const regex = args[0] as RegExp;
      if (this === '!2') {
        return ['!2', '!', '2'] as any;
      }

      return originalMatch!.call(this, regex);
    });

    expect(registry.get('COUNTIF')?.([1, 2, 3], '!2')).toBe(0);

    matchSpy.mockRestore();
  });
});
