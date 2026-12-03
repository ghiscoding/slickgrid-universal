import { FORMULA_ERROR, isFormulaErrorCode } from './formula-errors.js';
import {
  calculateFormulaPower,
  formulaDateToSerial,
  formulaLiteralText,
  formulaTextValue,
  isFormulaLiteralText,
  isFormulaReference,
  unwrapFormulaReference,
} from './formula-functions.js';
import { readFormulaString } from './formula-syntax.js';
import type { FormulaCallback, FormulaParserOptions, FormulaToken, FormulaTokenType } from './interfaces.js';

const FORMULA_NUMBER_TOKEN_REGEX = /(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/iy;
const FORMULA_IDENTIFIER_TOKEN_REGEX = /[A-Za-z_][A-Za-z0-9_]*/y;
const EMPTY_FORMULA_REFERENCES = new Map<string, unknown>();

export type { FormulaParserOptions } from './interfaces.js';

/** Tokenize an expression with normalized comparison operators. */
export function tokenizeFormula(src: string): FormulaToken[] | undefined {
  const tokens: FormulaToken[] = [];
  let i = 0;
  const pushToken = (type: FormulaTokenType, value: string, start: number, end: number) => tokens.push({ type, value, start, end });

  while (i < src.length) {
    const start = i;
    const ch = src[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (ch === '"' || ch === "'") {
      const parsed = readFormulaString(src, i);
      if (!parsed) {
        return undefined;
      }
      i = parsed.end;
      pushToken('string', parsed.value, start, i);
      continue;
    }

    const wordRegex = /\d|\./.test(ch) ? FORMULA_NUMBER_TOKEN_REGEX : /[A-Za-z_]/.test(ch) ? FORMULA_IDENTIFIER_TOKEN_REGEX : undefined;
    if (wordRegex) {
      wordRegex.lastIndex = i;
      const word = wordRegex.exec(src)?.[0];
      if (!word) {
        return undefined;
      }
      i += word.length;
      pushToken(wordRegex === FORMULA_NUMBER_TOKEN_REGEX ? 'number' : 'identifier', word, start, i);
      continue;
    }

    const twoCharOp = src.slice(i, i + 2);
    if (['==', '!=', '<=', '>='].includes(twoCharOp)) {
      i += 2;
      pushToken('operator', twoCharOp, start, i);
      continue;
    }

    if (['+', '-', '*', '/', '<', '>', '^', '&', '%'].includes(ch)) {
      i++;
      pushToken('operator', ch, start, i);
      continue;
    }

    if (ch === '(' || ch === ')') {
      i++;
      pushToken('paren', ch, start, i);
      continue;
    }

    if (ch === '[' || ch === ']') {
      i++;
      pushToken('bracket', ch, start, i);
      continue;
    }

    if (ch === ',') {
      i++;
      pushToken('comma', ch, start, i);
      continue;
    }

    return undefined;
  }

  pushToken('eof', '', i, i);
  return tokens;
}

/** Evaluate an expression after its references have been mapped to identifiers. */
export function evaluateFormulaWithParser(
  expression: string,
  formulaFunctions: ReadonlyMap<string, FormulaCallback>,
  options?: FormulaParserOptions
): unknown {
  const tokens = tokenizeFormula(expression);
  return tokens ? evaluateFormulaTokens(tokens, formulaFunctions, options) : FORMULA_ERROR.PARSE;
}

/** Evaluate the tokens returned by tokenizeFormula without scanning the expression again. */
export function evaluateFormulaTokens(
  tokens: readonly FormulaToken[],
  formulaFunctions: ReadonlyMap<string, FormulaCallback>,
  {
    additionalFunctions,
    customFunctions,
    syntaxOnly = false,
    references = EMPTY_FORMULA_REFERENCES,
    resolveReference,
    preserveLiteral = false,
  }: FormulaParserOptions = {}
): unknown {
  let cursor = 0;
  let allowCountErrorReferences = false;
  const peek = () => tokens[cursor];
  const consume = () => tokens[cursor++];
  const matchOperator = (...ops: string[]) => peek().type === 'operator' && ops.includes(peek().value);
  const matchParen = (p: '(' | ')') => peek().type === 'paren' && peek().value === p;
  const matchBracket = (b: '[' | ']') => peek().type === 'bracket' && peek().value === b;
  const skipToClosing = (open: string, close: string) => {
    let depth = 0;
    while (peek().type !== 'eof') {
      const token = consume();
      if (token.type !== 'paren' && token.type !== 'bracket') {
        continue;
      }
      if (token.value === close && depth === 0) {
        return;
      }
      if (token.value === open) {
        depth++;
      } else if (token.value === close) {
        depth--;
      }
    }
  };
  const toNumber = (value: unknown): number => {
    value = unwrapFormulaReference(value);
    return toArithmeticNumber(value);
  };
  const isLiteralFormulaValue = (value: unknown): boolean =>
    isFormulaLiteralText(value) || (isFormulaReference(value) && isLiteralFormulaValue(value.value));
  const unwrapFormulaOperand = (value: unknown) => ({
    isLiteral: isLiteralFormulaValue(value),
    value: unwrapFormulaReference(value),
  });
  /** Unwrap both operands of a binary operator; `error` is the first non-literal error operand. */
  const unwrapBinaryOperands = (leftValue: unknown, rightValue: unknown) => {
    const leftOperand = unwrapFormulaOperand(leftValue);
    const rightOperand = unwrapFormulaOperand(rightValue);
    const isError = (operand: { isLiteral: boolean; value: unknown }) => !operand.isLiteral && isFormulaErrorCode(operand.value);
    const error = isError(leftOperand) ? leftOperand.value : isError(rightOperand) ? rightOperand.value : undefined;
    return { left: leftOperand.value, right: rightOperand.value, error };
  };
  const finiteOrError = (value: unknown): unknown =>
    typeof value === 'number' && !Number.isFinite(value) ? (Number.isNaN(value) ? FORMULA_ERROR.VALUE : FORMULA_ERROR.NUM) : value;

  const parseExpression = (): unknown => parseComparison();

  const parseComparison = (): unknown => {
    let left = parseConcatenation();
    if (isFormulaErrorCode(left)) {
      return left;
    }
    while (matchOperator('==', '!=', '<', '>', '<=', '>=')) {
      const op = consume().value;
      const rightOperand = unwrapFormulaOperand(parseConcatenation());
      const leftOperand = unwrapFormulaOperand(left);
      let right = rightOperand.value;
      left = leftOperand.value;
      if (!leftOperand.isLiteral && isFormulaErrorCode(left)) {
        return left;
      }
      if (left instanceof Date) {
        left = formulaDateToSerial(left);
      }
      if (right instanceof Date) {
        right = formulaDateToSerial(right);
      }
      if ((typeof left === 'number' && Number.isNaN(left)) || (typeof right === 'number' && Number.isNaN(right))) {
        return FORMULA_ERROR.VALUE;
      }
      if (left === null) {
        left = typeof right === 'string' ? '' : typeof right === 'boolean' ? false : 0;
      }
      if (right === null) {
        right = typeof left === 'string' ? '' : typeof left === 'boolean' ? false : 0;
      }
      if (!rightOperand.isLiteral && isFormulaErrorCode(right)) {
        return right;
      }
      if (typeof left === 'string' && typeof right === 'string') {
        left = left.toUpperCase();
        right = right.toUpperCase();
      } else if (
        typeof left !== typeof right &&
        ['number', 'string', 'boolean'].includes(typeof left) &&
        ['number', 'string', 'boolean'].includes(typeof right)
      ) {
        // Spreadsheet comparisons order numbers before text and logical values.
        const rank = (value: unknown) => (typeof value === 'boolean' ? 2 : typeof value === 'string' ? 1 : 0);
        left = rank(left);
        right = rank(right);
      }
      switch (op) {
        case '==':
          left = (left as any) == (right as any);
          break;
        case '!=':
          left = (left as any) != (right as any);
          break;
        case '<':
          left = (left as any) < (right as any);
          break;
        case '>':
          left = (left as any) > (right as any);
          break;
        case '<=':
          left = (left as any) <= (right as any);
          break;
        case '>=':
          left = (left as any) >= (right as any);
          break;
      }
    }
    return left;
  };

  const parseConcatenation = (): unknown => {
    let left = parseAdditive();
    if (isFormulaErrorCode(left)) {
      return left;
    }
    while (matchOperator('&')) {
      consume();
      const operands = unwrapBinaryOperands(left, parseAdditive());
      if (operands.error !== undefined) {
        return operands.error;
      }
      const concatenated = `${formulaTextValue(operands.left)}${formulaTextValue(operands.right)}`;
      left = isFormulaErrorCode(concatenated) ? formulaLiteralText(concatenated) : concatenated;
    }
    return left;
  };

  const parseAdditive = (): unknown => {
    let left = parseMultiplicative();
    if (isFormulaErrorCode(left)) {
      return left;
    }
    while (matchOperator('+', '-')) {
      const op = consume().value;
      const { left: leftValue, right, error } = unwrapBinaryOperands(left, parseMultiplicative());
      if (error !== undefined) {
        return error;
      }
      left = finiteOrError(syntaxOnly ? 1 : op === '+' ? addFormulaValues(leftValue, right) : subtractFormulaValues(leftValue, right));
      if (isFormulaErrorCode(left)) {
        return left;
      }
    }
    return left;
  };

  const parseMultiplicative = (): unknown => {
    let left = parsePower();
    if (isFormulaErrorCode(left)) {
      return left;
    }
    while (matchOperator('*', '/')) {
      const op = consume().value;
      const operands = unwrapBinaryOperands(left, parsePower());
      if (operands.error !== undefined) {
        return operands.error;
      }
      if (syntaxOnly) {
        left = 1;
        continue;
      }
      const leftNumber = toNumber(operands.left);
      const rightNumber = toNumber(operands.right);
      if (Number.isNaN(leftNumber) || Number.isNaN(rightNumber)) {
        return FORMULA_ERROR.VALUE;
      }
      if (op === '/' && rightNumber === 0) {
        return FORMULA_ERROR.DIV0;
      }
      left = finiteOrError(op === '*' ? leftNumber * rightNumber : leftNumber / rightNumber);
      if (isFormulaErrorCode(left)) {
        return left;
      }
    }
    return left;
  };

  const parsePower = (): unknown => {
    let left = parsePostfix();
    if (isFormulaErrorCode(left)) {
      return left;
    }
    while (matchOperator('^')) {
      consume();
      const operands = unwrapBinaryOperands(left, parsePostfix());
      if (operands.error !== undefined) {
        return operands.error;
      }
      const leftNumber = toNumber(operands.left);
      const rightNumber = toNumber(operands.right);
      left = syntaxOnly
        ? 1
        : Number.isNaN(leftNumber) || Number.isNaN(rightNumber)
          ? FORMULA_ERROR.VALUE
          : calculateFormulaPower(leftNumber, rightNumber);
      if (isFormulaErrorCode(left)) {
        return left;
      }
    }
    return left;
  };

  const parsePostfix = (): unknown => {
    let value = parseUnary();
    if (isFormulaErrorCode(value)) {
      return value;
    }
    while (matchOperator('%')) {
      consume();
      value = syntaxOnly ? 1 : toNumber(value) / 100;
      if (typeof value === 'number' && Number.isNaN(value)) {
        return FORMULA_ERROR.VALUE;
      }
    }
    return value;
  };

  const parseUnary = (): unknown => {
    if (matchOperator('+', '-')) {
      const negate = consume().value === '-';
      const operand = unwrapFormulaOperand(parseUnary());
      if (!operand.isLiteral && isFormulaErrorCode(operand.value)) {
        return operand.value;
      }
      const numeric = syntaxOnly ? 1 : toNumber(operand.value);
      return Number.isNaN(numeric) ? FORMULA_ERROR.VALUE : negate ? -numeric : numeric;
    }
    return parsePrimary();
  };

  const parsePrimary = (): unknown => {
    const tk = peek();

    if (tk.type === 'number') {
      consume();
      return syntaxOnly ? 1 : Number(tk.value);
    }

    if (tk.type === 'string') {
      consume();
      return syntaxOnly ? '' : formulaLiteralText(tk.value);
    }

    if (tk.type === 'identifier') {
      const ident = consume().value;
      const upperIdent = ident.toUpperCase();
      const hasReference = references.has(upperIdent);
      const reference = hasReference ? references.get(upperIdent) : resolveReference?.(upperIdent);
      if (hasReference || reference !== undefined) {
        const value = unwrapFormulaReference(reference);
        const referenceLiteral = isFormulaReference(reference) && isFormulaLiteralText(reference.value);
        if (value === FORMULA_ERROR.REF && !referenceLiteral) {
          return value;
        }
        return !allowCountErrorReferences && !referenceLiteral && isFormulaErrorCode(value) ? value : reference;
      }
      if (matchParen('(')) {
        consume();
        const args: unknown[] = [];
        const previousAllowCountErrorReferences = allowCountErrorReferences;
        allowCountErrorReferences = (upperIdent === 'COUNT' || upperIdent === 'COUNTA') && !customFunctions?.has(upperIdent);
        try {
          if (!matchParen(')')) {
            while (true) {
              const value = parseExpression();
              if (isFormulaErrorCode(value)) {
                if (
                  !allowCountErrorReferences ||
                  value === FORMULA_ERROR.PARSE ||
                  value === FORMULA_ERROR.CIRCREF ||
                  value === FORMULA_ERROR.REF
                ) {
                  // Consume this function's remaining tokens so an enclosing COUNT/COUNTA
                  // can handle the error as one complete argument.
                  skipToClosing('(', ')');
                  return value;
                }
                // The failed expression may still have tokens after the error.
                // Skip to this argument's comma or closing parenthesis.
                let depth = 0;
                while (peek().type !== 'eof') {
                  if (depth === 0 && (peek().type === 'comma' || matchParen(')'))) {
                    break;
                  }
                  if (matchParen('(') || matchBracket('[')) {
                    depth++;
                  }
                  if (matchParen(')') || matchBracket(']')) {
                    depth--;
                  }
                  consume();
                }
              }
              args.push(value);
              if (peek().type === 'comma') {
                consume();
                continue;
              }
              break;
            }
          }
        } finally {
          allowCountErrorReferences = previousAllowCountErrorReferences;
        }

        if (!matchParen(')')) {
          return FORMULA_ERROR.PARSE;
        }
        consume();

        if (syntaxOnly) {
          return 1;
        }

        const fn = additionalFunctions?.get(upperIdent) ?? formulaFunctions.get(upperIdent);
        if (typeof fn !== 'function') {
          return FORMULA_ERROR.NAME;
        }
        const unwrapCustomArgument = (value: unknown): unknown =>
          Array.isArray(value) ? value.map(unwrapCustomArgument) : unwrapFormulaReference(value);
        let result: unknown;
        if (customFunctions?.has(upperIdent)) {
          try {
            result = fn(...args.map(unwrapCustomArgument));
          } catch {
            return FORMULA_ERROR.ERROR;
          }
        } else {
          result = fn(...args);
        }
        const wrappedResult =
          (upperIdent === 'CONCAT' || upperIdent === 'CONCATENATE') && isFormulaErrorCode(result) && args.some(isFormulaLiteralText)
            ? formulaLiteralText(result)
            : result;
        return finiteOrError(wrappedResult);
      }

      if (upperIdent === 'TRUE') {
        return true;
      }
      if (upperIdent === 'FALSE') {
        return false;
      }
      if (upperIdent === 'NULL') {
        return null;
      }
      return syntaxOnly ? 1 : FORMULA_ERROR.NAME;
    }

    if (matchParen('(')) {
      consume();
      const value = parseExpression();
      if (isFormulaErrorCode(value)) {
        skipToClosing('(', ')');
        return value;
      }
      if (!matchParen(')')) {
        return FORMULA_ERROR.PARSE;
      }
      consume();
      return value;
    }

    if (matchBracket('[')) {
      consume();
      const values: unknown[] = [];

      if (!matchBracket(']')) {
        while (true) {
          const value = parseExpression();
          if (isFormulaErrorCode(value)) {
            skipToClosing('[', ']');
            return value;
          }
          values.push(value);

          if (peek().type === 'comma') {
            consume();
            continue;
          }
          break;
        }
      }

      if (!matchBracket(']')) {
        return FORMULA_ERROR.PARSE;
      }
      consume();
      return values;
    }

    return FORMULA_ERROR.PARSE;
  };

  const output = parseExpression();
  if (isFormulaErrorCode(output)) {
    return output;
  }
  if (peek().type !== 'eof') {
    return FORMULA_ERROR.PARSE;
  }
  return preserveLiteral ? output : unwrapFormulaReference(output);
}

export function toArithmeticNumber(value: unknown): number {
  if (Array.isArray(value) || (typeof value === 'string' && !value.trim())) {
    return NaN;
  }
  return value instanceof Date ? formulaDateToSerial(value) : Number(value);
}

export function addFormulaValues(left: unknown, right: unknown): unknown {
  if (left instanceof Date && right instanceof Date) {
    return formulaDateToSerial(left) + formulaDateToSerial(right);
  }
  if (left instanceof Date || right instanceof Date) {
    const date = left instanceof Date ? left : (right as Date);
    const offset = toArithmeticNumber(left instanceof Date ? right : left);
    if (!Number.isFinite(formulaDateToSerial(date)) || !Number.isFinite(offset)) {
      return NaN;
    }
    return addDays(date, offset);
  }
  return toArithmeticNumber(left) + toArithmeticNumber(right);
}

export function subtractFormulaValues(left: unknown, right: unknown): unknown {
  if (left instanceof Date && right instanceof Date) {
    return formulaDateToSerial(left) - formulaDateToSerial(right);
  }
  if (left instanceof Date) {
    const offset = toArithmeticNumber(right);
    if (!Number.isFinite(formulaDateToSerial(left)) || !Number.isFinite(offset)) {
      return NaN;
    }
    return addDays(left, -offset);
  }
  return toArithmeticNumber(left) - toArithmeticNumber(right);
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date.getTime());
  const wholeDays = Math.trunc(days);
  result.setDate(result.getDate() + wholeDays);
  return new Date(result.getTime() + (days - wholeDays) * 24 * 60 * 60 * 1000);
}
