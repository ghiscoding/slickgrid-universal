import type { Column, GridOption, HeaderMenu } from '@slickgrid-universal/common';
import type { CompiledFormulaLazyIf, FormulaCallback } from '@slickgrid-universal/formula-engine';

import type { CalculatedColumnDefinition } from './calculatedColumn.interface.js';

export type SourceValueExtractor = (item: object, column: CalculatedColumnDefinition) => unknown;
export type FormulaFunctionGetter = (functionName: string) => FormulaCallback | undefined;

export interface CompiledExpression {
  expression: string;
  invalidLazyIfCalls: Set<string>;
  lazyIf: CompiledFormulaLazyIf;
  references: Map<string, string>;
}

export interface ScannedCalculatedColumnReferences {
  expression: string;
  referenceIds: string[];
}

export interface CalculatedColumnCacheEntry {
  version: number;
  value: unknown;
  dependencies: Map<string, unknown>;
}

export type CalculatedColumn = Column & CalculatedColumnDefinition;
export type ExpressionChoice = [label: string, token: string, caretOffset?: number];
export type CommandListBuilder = NonNullable<HeaderMenu['commandListBuilder']>;
export type ColumnValueExtractor = NonNullable<GridOption['dataItemColumnValueExtractor']>;
export type CalculatedColumnOptions = Pick<Column, 'editor' | 'editorClass' | 'denyPaste' | 'formatter' | 'type' | 'valueGetter'>;

export interface ExpressionSuggestion {
  label: string;
  insertText: string;
  replaceStart: number;
  replaceEnd: number;
  caretOffset: number;
}

export interface FormulaValueProvider {
  pluginName: 'FormulaService';
  getEvaluatedCellValue: (rowId: number | string, columnId: number | string, currentValue?: unknown, fallbackValue?: unknown) => unknown;
  getCustomFunction?: (functionName: string) => FormulaCallback | undefined;
  getCustomFunctionVersion?: () => number;
}

export interface SharedResourceRegistry {
  externalRegisteredResources?: unknown[];
}
