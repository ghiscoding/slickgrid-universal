export type FormulaCallback = (...args: any[]) => unknown;

export interface FormulaErrorConstants {
  readonly CIRCREF: '#CIRCREF!';
  readonly DIV0: '#DIV/0!';
  readonly ERROR: '#ERROR!';
  readonly NA: '#N/A';
  readonly NAME: '#NAME?';
  readonly NULL: '#NULL!';
  readonly NUM: '#NUM!';
  readonly PARSE: '#PARSE!';
  readonly REF: '#REF!';
  readonly VALUE: '#VALUE!';
}

export type FormulaErrorCode = FormulaErrorConstants[keyof FormulaErrorConstants];

declare const formulaReferenceTag: unique symbol;
declare const formulaLiteralTextTag: unique symbol;

export interface FormulaReferenceValue {
  readonly [formulaReferenceTag]: true;
  value: unknown;
}

export interface FormulaLiteralTextValue {
  readonly [formulaLiteralTextTag]: true;
  value: string;
}

export type FormulaTokenType = 'number' | 'string' | 'identifier' | 'operator' | 'paren' | 'bracket' | 'comma' | 'eof';

export interface FormulaToken {
  type: FormulaTokenType;
  value: string;
  start: number;
  end: number;
}

export interface FormulaParserOptions {
  additionalFunctions?: ReadonlyMap<string, FormulaCallback>;
  customFunctions?: ReadonlyMap<string, FormulaCallback>;
  syntaxOnly?: boolean;
  references?: ReadonlyMap<string, unknown>;
  /** Resolve a reference on demand. Return undefined when the identifier is not a reference. */
  resolveReference?: (identifier: string) => unknown;
  preserveLiteral?: boolean;
}

export interface FormulaLazyIfOptions {
  evaluate: (expression: string, compiled?: CompiledFormulaLazyIf) => unknown;
  functionPrefix?: string;
  invalidCallNames?: ReadonlySet<string>;
  validateArguments?: (args: string[]) => boolean;
}

export interface FormulaLazyIfCall {
  args: string[];
  name: string;
  compiledArgs?: CompiledFormulaLazyIf[];
}

export interface CompiledFormulaLazyIf {
  calls: FormulaLazyIfCall[];
  expression: string;
  sourceExpression?: string;
}
