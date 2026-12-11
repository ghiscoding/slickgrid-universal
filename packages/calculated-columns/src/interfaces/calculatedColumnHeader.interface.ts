import type { Column, SlickGrid } from '@slickgrid-universal/common';

import type { CalculatedColumnDefinition } from './calculatedColumn.interface.js';

export interface CalculatedColumnHeaderRendererArgs {
  column: Column & CalculatedColumnDefinition;
  grid: SlickGrid;
}

export type CalculatedColumnHeaderContent = string | HTMLElement | DocumentFragment | null;

export interface CalculatedColumnHeaderRendererResult {
  /** Replace the label content. Omit to keep SlickGrid's current label. */
  content?: CalculatedColumnHeaderContent;
  /** Override whether the default Fx icon is shown for this header render. */
  showIcon?: boolean;
}

export type CalculatedColumnHeaderRenderer = (
  args: CalculatedColumnHeaderRendererArgs
) => CalculatedColumnHeaderContent | CalculatedColumnHeaderRendererResult;
