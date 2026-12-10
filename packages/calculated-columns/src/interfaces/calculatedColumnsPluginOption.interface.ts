import type { Column, SlickGrid } from '@slickgrid-universal/common';

import type { CalculatedColumnDefinition } from './calculatedColumn.interface.js';

export interface CalculatedColumnReferenceParams {
  /** The source column the expression would reference. */
  column: Column & CalculatedColumnDefinition;
  /** The calculated column being created or edited, when one already exists. */
  calculatedColumn?: Column & CalculatedColumnDefinition;
  grid: SlickGrid;
}

export interface CalculatedColumnRemovalParams {
  /** The calculated column being removed. */
  column: Column & CalculatedColumnDefinition;
  /** Calculated columns that directly reference the removed column by ID or field. */
  dependentColumns: ReadonlyArray<Column & CalculatedColumnDefinition>;
  grid: SlickGrid;
}

export interface CalculatedColumnsPluginOptions {
  /** Return false to hide a source column from pickers and reject references typed into the expression. */
  isColumnReferenceable?: (params: CalculatedColumnReferenceParams) => boolean;
  /** Called before removing a column with direct formula dependents. Return false to cancel; omitted by default. */
  onBeforeRemoveCalculatedColumn?: (params: CalculatedColumnRemovalParams) => boolean | void;
}
