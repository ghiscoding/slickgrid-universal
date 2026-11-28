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
