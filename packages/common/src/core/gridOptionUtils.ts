import type { Column } from '../interfaces/column.interface.js';
import type { GridOption } from '../interfaces/gridOption.interface.js';

/**
 * After a deep merge, replace command visibility and export menu format lists instead of merging them by array index.
 * @param merged - grid options after the deep merge, mutated in place
 * @param gridOptions - incoming grid options
 * @param fallback - optional source for lists absent from the incoming options
 */
export function replaceMergedGridOptionArrays<C extends Column>(
  merged: GridOption<C>,
  gridOptions: GridOption<C>,
  fallback?: Partial<GridOption<C>>
): void {
  for (const menu of ['gridMenu', 'contextMenu', 'headerMenu'] as const) {
    const commands = gridOptions[menu]?.hideCommands ?? fallback?.[menu]?.hideCommands;
    if (commands && merged[menu]) {
      Object.assign(merged[menu], { hideCommands: [...commands] });
    }
  }
  const menuFormats = gridOptions.textExportOptions?.menuFormats ?? fallback?.textExportOptions?.menuFormats;
  if (menuFormats && merged.textExportOptions) {
    merged.textExportOptions.menuFormats = [...menuFormats];
  }
}
