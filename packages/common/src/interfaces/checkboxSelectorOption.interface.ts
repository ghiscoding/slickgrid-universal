import type { SlickEventData } from '../core/slickCore.js';
import type { SlickGrid } from '../core/slickGrid.js';
import type { UsabilityOverrideFn } from '../enums/usabilityOverrideFn.type.js';
import type { SlickCheckboxSelectColumn } from '../extensions/slickCheckboxSelectColumn.js';

export interface CheckboxSelectorOption {
  /**
   * Defaults to true, should we apply the row selection on all pages?
   * It requires DataView `syncGridSelection` to have `preserveHidden` to be disabled and `preserveHiddenOnSelectionChange` to be enabled.
   */
  applySelectOnAllPages?: boolean;

  /** Defaults to "_checkbox_selector", you can provide a different column id used as the column header id */
  columnId?: string;

  /** Defaults to "sel", you can provide a different column field id used as the column header id */
  field?: string;

  /**
   * Defaults to 0, the column index position in the grid by default it will show as the first column (index 0).
   * Also note that the index position might vary if you use other extensions, after each extension is created,
   * it will add an offset to take into consideration (1.CheckboxSelector, 2.RowDetail, 3.RowMove)
   */
  columnIndexPosition?: number;

  /** Provide a CSS class used by each row selection check boxes */
  cssClass?: string;

  /**
   * defaults to false, do we want to hide partial "Select All" checkbox?
   * The partial checkbox is typically shown as a minux icon "-" and
   * is shown when there's at least 1 checkbox selected without having all rows selected.
   */
  hidePartialCheckbox?: boolean;

  /** default to false, do we want to hide the "Select All" checkbox? */
  hideSelectAllCheckbox?: boolean;

  /** defaults to false, do we want to hide the "Select All" checkbox from the Column Header Title Row? */
  hideInColumnTitleRow?: boolean;

  /** defaults to true, do we want to hide the "Select All" checkbox from the Column Header Filter Row? */
  hideInFilterHeaderRow?: boolean;

  /**
   * defaults to empty string, column name.
   * This will only work when the "Select All" checkbox is NOT shown in the column header row (`hideInColumnTitleRow: true`)
   */
  name?: string;

  /** Defaults to false, makes the column reorderable to another position in the grid. */
  reorderable?: boolean;

  /** Accessible label for each row selector, a callback can include row data in the label. Defaults to the "TEXT_SELECT_ROW" locale ("Select row"). */
  rowSelectAriaLabel?: string | ((row: number, dataContext: any, grid: SlickGrid) => string);

  /** Accessible label for the Select All checkbox. Defaults to the "TEXT_SELECT_ALL_ROWS" locale ("Select all rows"). */
  selectAllAriaLabel?: string;

  /** Defaults to "Select/Deselect All", provide a tooltip that will be shown over the "Select All" checkbox */
  toolTip?: string;

  /** Defaults to 30, width of the Row Selection checkbox column */
  width?: number;

  /** Override the logic for showing (or not) the expand icon (use case example: only every 2nd row is expandable) */
  selectableOverride?: UsabilityOverrideFn;

  // --
  // Events

  /** Fired after extension is registered by SlickGrid */
  onExtensionRegistered?: (plugin: SlickCheckboxSelectColumn) => void;

  /** Optional callback method to be executed when the row checkbox gets clicked but prior to the actual toggling itself. */
  onRowToggleStart?: (e: SlickEventData | Event | null, args: { row: number; previousSelectedRows: number[] }) => void;

  /** Optional callback method to be executed after the row checkbox toggle is completed. */
  onRowToggleEnd?: (e: SlickEventData | Event | null, args: { row: number; previousSelectedRows: number[] }) => void;

  /**
   * Optional callback method to be executed when the "Select All" gets clicked but prior to the actual toggling itself.
   * For example we could expand all Groups or Tree prior to the selection so that we also have the chance to even include Group/Tree children in the selection.
   */
  onSelectAllToggleStart?: (
    e: SlickEventData | Event | null,
    args: { previousSelectedRows: number[]; caller: 'click.selectAll' | 'click.unselectAll' }
  ) => void;

  /** Optional callback method to be executed when the "Select All" toggled action is completed. */
  onSelectAllToggleEnd?: (
    e: SlickEventData | Event | null,
    args: { rows: number[]; previousSelectedRows: number[]; caller: 'click.selectAll' | 'click.unselectAll' }
  ) => void;
}
