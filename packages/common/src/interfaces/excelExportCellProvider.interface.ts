import type { ExcelColumnMetadata, Workbook, Worksheet } from '@excel-builder-vanilla/types';

import type { Column } from './column.interface.js';
import type { ExcelExportOption } from './excelExportOption.interface.js';

export interface ExcelExportStartContext {
  workbook: Workbook;
  /** Worksheet holding the grid data, it is added to the workbook after all rows are read. */
  sheet: Worksheet;
  /** Exported columns, in worksheet order. */
  columns: Column[];
  /** 1-based worksheet row of the first DataView row. */
  dataStartRow: number;
  /** When grouped, every DataView row (including group rows) occupies a worksheet row and data columns are shifted right by one. */
  hasGroupedItems: boolean;
  /** Resolved export options, including options supplied for this export only. */
  options?: Readonly<ExcelExportOption>;
  /** Convert a 1-based worksheet column index to an Excel column name. */
  getColumnName?: (columnIndex: number) => string;
}

export interface ExcelExportCellContext {
  /** 1-based worksheet row, including custom headers and group rows. */
  worksheetRow: number;
  value: Date | number | string | undefined;
  /** Column IDs covered by a span on the current row, when exporting calculated formulas. */
  spannedColumns?: ReadonlySet<string>;
}

export interface ExcelExportEndContext {
  workbook: Workbook;
  sheet: Worksheet;
}

/** Optional hooks that an external resource can implement to customize Excel export cells (e.g. FormulaService). */
export interface ExcelExportCellProvider {
  /** Called once per export, after header rows are created and before data rows are read. */
  onExcelExportStart?: (context: ExcelExportStartContext) => void;

  /** Return a cell value to use instead of the default parsed value, or `undefined` to keep the default. */
  getExcelExportCellValue?: (
    item: any,
    columnDef: Column,
    dataRowIdx: number,
    context?: ExcelExportCellContext
  ) => ExcelColumnMetadata | undefined;

  /** Called once per export, after the data worksheet is added to the workbook. */
  onExcelExportEnd?: (context: ExcelExportEndContext) => void;
}
