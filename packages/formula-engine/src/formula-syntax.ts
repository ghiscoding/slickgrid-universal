import { FORMULA_ERROR, isFormulaErrorCode } from './formula-errors.js';
import { formulaLogicalCondition } from './formula-functions.js';
import type { CompiledFormulaLazyIf, FormulaCallback, FormulaLazyIfCall, FormulaLazyIfOptions } from './interfaces.js';

export type { CompiledFormulaLazyIf, FormulaLazyIfCall, FormulaLazyIfOptions } from './interfaces.js';

/** Quoted formula string literal with backslash escapes (doubled delimiters match as adjacent literals). */
export const FORMULA_QUOTED_STRING_PATTERN: string = String.raw`"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'`;

/** Return the index after the quoted string starting at `start` (backslash escapes and doubled delimiters), or -1 when unterminated. */
export function skipFormulaString(formula: string, start: number): number {
  const quote = formula[start];
  for (let index = start + 1; index < formula.length; index++) {
    if (formula[index] === '\\') {
      index++;
    } else if (formula[index] === quote) {
      if (formula[index + 1] !== quote) {
        return index + 1;
      }
      index++;
    }
  }
  return -1;
}

/** Return true when `position` falls inside a quoted string literal of `formula`, including an unterminated one. */
export function isFormulaPositionInString(formula: string, position: number): boolean {
  for (let index = 0; index < position; index++) {
    if (formula[index] === '"' || formula[index] === "'") {
      const end = skipFormulaString(formula, index);
      if (end < 0 || position < end) {
        return true;
      }
      index = end - 1;
    }
  }
  return false;
}

/** Transform only formula text outside quoted string literals. */
export function transformFormulaOutsideQuotedStrings(formula: string, transform: (segment: string) => string): string {
  const quotedTextRegex = new RegExp(FORMULA_QUOTED_STRING_PATTERN, 'g');
  let result = '';
  let previousEnd = 0;
  let match: RegExpExecArray | null;

  while ((match = quotedTextRegex.exec(formula)) !== null) {
    result += transform(formula.slice(previousEnd, match.index)) + match[0];
    previousEnd = match.index + match[0].length;
  }
  return result + transform(formula.slice(previousEnd));
}

/** Normalize spreadsheet comparison/equality operators into the parser's JavaScript-style tokens. */
export function normalizeFormulaOperators(formula: string): string {
  return transformFormulaOutsideQuotedStrings(formula, (segment) => segment.replace(/<>/g, '!=').replace(/(?<![<>=!])=(?!=)/g, '=='));
}

/** Compile built-in IF calls to uniquely named placeholders for lazy registration. */
export function compileFormulaLazyIfCalls(
  formula: string,
  functionPrefix = '__FORMULA_LAZY_IF_',
  occupiedNames: Iterable<string> = []
): CompiledFormulaLazyIf {
  const pattern = new RegExp(String.raw`${FORMULA_QUOTED_STRING_PATTERN}|(?<![A-Za-z0-9_])IF\s*\(`, 'gi');
  const reservedNames = new Set(
    [...occupiedNames, ...((formula.match(/[A-Za-z_][A-Za-z0-9_]*/g) ?? []) as string[])].map((name) => name.toUpperCase())
  );
  let result = '';
  let previous = 0;
  let sequence = 0;
  const calls: FormulaLazyIfCall[] = [];
  for (let match = pattern.exec(formula); match; match = pattern.exec(formula)) {
    if (/^["']/.test(match[0])) {
      continue;
    }
    const parsed = parseFormulaFunctionArguments(formula, pattern.lastIndex - 1);
    if (!parsed || parsed.args.length < 2 || parsed.args.length > 3 || parsed.args.some((arg) => !arg.trim())) {
      continue;
    }
    let name = `${functionPrefix}${sequence++}`;
    while (reservedNames.has(name.toUpperCase())) {
      name = `${functionPrefix}${sequence++}`;
    }
    reservedNames.add(name.toUpperCase());
    calls.push({ args: parsed.args, name });
    result += formula.slice(previous, match.index) + `${name}()`;
    previous = parsed.end + 1;
    pattern.lastIndex = previous;
  }
  return { calls, expression: result + formula.slice(previous), sourceExpression: formula };
}

/** Compile nested IF branches once so evaluating a selected branch can reuse its parsed call plan. */
export function compileFormulaLazyIfTree(
  formula: string,
  functionPrefix = '__FORMULA_LAZY_IF_',
  occupiedNames: Iterable<string> = []
): CompiledFormulaLazyIf {
  const reservedNames = new Set(occupiedNames);
  const compileTree = (source: string): CompiledFormulaLazyIf => {
    for (const match of source.matchAll(/[A-Za-z_][A-Za-z0-9_]*/g)) {
      reservedNames.add(match[0]);
    }
    const compiled = compileFormulaLazyIfCalls(source, functionPrefix, reservedNames);
    compiled.calls.forEach(({ name }) => reservedNames.add(name));
    return {
      ...compiled,
      calls: compiled.calls.map((call) => ({
        ...call,
        compiledArgs: [...call.args.map((argument) => compileTree(argument)), ...(call.args.length === 2 ? [compileTree('FALSE')] : [])],
      })),
    };
  };
  return compileTree(formula);
}

/** Register the callbacks for compiled built-in IF placeholders. */
export function registerFormulaLazyIfCalls(
  compiled: CompiledFormulaLazyIf,
  functions: Map<string, FormulaCallback>,
  { evaluate, invalidCallNames, validateArguments }: FormulaLazyIfOptions
): string {
  for (const { args, name, compiledArgs } of compiled.calls) {
    const validSyntax = invalidCallNames ? !invalidCallNames.has(name) : (validateArguments?.(args) ?? true);
    functions.set(name, () => {
      if (!validSyntax) {
        return FORMULA_ERROR.PARSE;
      }
      const condition = evaluate(args[0], compiledArgs?.[0]);
      if (isFormulaErrorCode(condition)) {
        return condition;
      }
      const logical = formulaLogicalCondition(condition);
      return typeof logical === 'boolean' ? evaluate(logical ? args[1] : (args[2] ?? 'FALSE'), compiledArgs?.[logical ? 1 : 2]) : logical;
    });
  }
  return compiled.expression;
}

/** Rewrite built-in IF calls so conditions and the selected branch are evaluated lazily. */
export function rewriteFormulaLazyIfCalls(formula: string, functions: Map<string, FormulaCallback>, options: FormulaLazyIfOptions): string {
  const compiled = compileFormulaLazyIfCalls(formula, options.functionPrefix, functions.keys());
  return registerFormulaLazyIfCalls(compiled, functions, options);
}

export function parseFormulaFunctionArguments(formula: string, openIndex: number): { args: string[]; end: number } | undefined {
  const args: string[] = [];
  let start = openIndex + 1;
  let depth = 0;

  for (let index = start; index < formula.length; index++) {
    const char = formula[index];
    if (char === '"' || char === "'") {
      index = skipFormulaString(formula, index) - 1;
      if (index < 0) {
        return undefined;
      }
    } else if (char === '(' || char === '[') {
      depth++;
    } else if (char === ')' && depth === 0) {
      args.push(formula.slice(start, index));
      return { args, end: index };
    } else if (char === ')' || char === ']') {
      depth--;
    } else if (char === ',' && depth === 0) {
      args.push(formula.slice(start, index));
      start = index + 1;
    }
  }
  return undefined;
}

/** Read a quoted formula string, decoding backslash escapes and doubled delimiters. */
export function readFormulaString(formula: string, start: number): { value: string; end: number } | undefined {
  const quote = formula[start];
  let index = start + 1;
  let value = '';
  while (index < formula.length) {
    const char = formula[index];
    if (char === '\\' && index + 1 < formula.length) {
      const escaped = formula[index + 1];
      const unicode = escaped === 'u' ? formula.slice(index + 2, index + 6) : '';
      if (/^[\da-f]{4}$/i.test(unicode)) {
        value += String.fromCharCode(Number.parseInt(unicode, 16));
        index += 6;
      } else {
        const escapes: Record<string, string> = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f' };
        value += escapes[escaped] ?? escaped;
        index += 2;
      }
    } else if (char === quote) {
      if (formula[index + 1] === quote) {
        value += quote;
        index += 2;
      } else {
        return { value, end: index + 1 };
      }
    } else {
      value += char;
      index++;
    }
  }
  return undefined;
}
