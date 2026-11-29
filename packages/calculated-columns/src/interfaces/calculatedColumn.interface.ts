import type { CalculatedColumnHeaderRenderer } from './calculatedColumnHeader.interface.js';

export type CalculatedColumnType = 'number' | 'currency' | 'percentage' | 'text';

export interface CalculatedColumnDefinition {
  id: string | number;
  field?: string;
  calculatedExpression?: string;
  calculatedType?: CalculatedColumnType;
  /** Locale used to format currency and percentage values. Defaults to `en-US`. */
  calculatedLocale?: string;
  /** ISO 4217 currency code used when `calculatedType` is `currency`. Defaults to `USD`. */
  calculatedCurrency?: string;
  /** Show the default Fx header icon. Defaults to true for calculated columns. */
  calculatedHeaderIcon?: boolean;
  /** Override the Fx header icon color with any valid CSS color. */
  calculatedHeaderIconColor?: string;
  /** Replace only the calculated header label content, leaving menu and sorting controls to SlickGrid. Return { showIcon: false } to hide Fx while keeping the current label. */
  calculatedHeaderRenderer?: CalculatedColumnHeaderRenderer;
}

export interface CalculatedColumnValueExtractor {
  (item: object, column: CalculatedColumnDefinition): unknown;
  clearCache: () => void;
}
