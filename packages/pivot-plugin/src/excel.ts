import { ExcelExportService as GridExcelExportService } from '@slickgrid-universal/excel-export';
import { createWorkbook, downloadExcelFile, type ExcelColumnMetadata, type Workbook, type Worksheet } from 'excel-builder-vanilla';
import type { PivotWorkbookOptions } from 'excel-builder-vanilla/pivot';

import { getNativePivotOptions } from './excelNativePivot.js';
import type { SlickPivot } from './slickPivot.js';
import { PivotEngine } from './slickPivotEngine.js';

export interface PivotExcelExportOptions extends PivotWorkbookOptions {
  /** Include a worksheet showing the current Pivot grid, as the first sheet of the workbook. */
  view?: SlickPivot;
}

export interface PivotExcelServiceOptions {
  /**
   * Add a native, refreshable Excel PivotTable of the current layout, when Excel can show it as the grid does.
   * The workbook has the static sheets only otherwise, for example for calculated measures or a provider.
   */
  includeNativeSummary?: boolean;
}

/** Column of the source sheet of the static workbook. */
interface SourceColumn {
  header: string;
  values: ReadonlyArray<string | number | boolean | Date | null>;
}

/** Options of the grid export that also apply to the Pivot View sheet. */
interface PivotViewSheetOptions {
  /** Name of the Pivot View sheet, defaults to "Pivot View". */
  sheetName?: string;
  /** Adds rows above the Pivot View, like `excelExportOptions.customExcelHeader` does for an ordinary export. */
  customExcelHeader?: (workbook: Workbook, sheet: Worksheet) => void;
}

/** Excel export resource for grids that can switch between source and Pivot mode. */
export class ExcelExportService extends GridExcelExportService {
  constructor(
    protected readonly pivot: SlickPivot,
    protected readonly options: PivotExcelServiceOptions = {}
  ) {
    super();
  }

  protected override async prepareWorkbook(): Promise<void> {
    if (this.pivot.isPivotMode()) {
      const viewOptions: PivotViewSheetOptions = {
        sheetName: this._excelExportOptions.sheetName,
        customExcelHeader: this._gridOptions?.excelExportOptions?.customExcelHeader,
      };
      this._workbook = await buildGridPivotWorkbook(this.pivot, this.options, viewOptions);
      this._stylesheet = this._workbook.getStyleSheet();
      this._sheet = this._workbook.worksheets[0];
      // cell providers (e.g. formulas) map source columns, which the Pivot View does not have
      this._cellProviders = [];
    } else {
      await super.prepareWorkbook();
    }
  }
}

async function buildGridPivotWorkbook(
  pivot: SlickPivot,
  options: PivotExcelServiceOptions,
  viewOptions: PivotViewSheetOptions
): Promise<Workbook> {
  if (options.includeNativeSummary) {
    const native = await getNativePivotOptions(pivot);
    if ('reason' in native) {
      console.warn(`[SlickPivot] the Excel PivotTable was skipped because ${native.reason}.`);
    } else {
      try {
        return await buildPivotWorkbook({ ...native.options, view: pivot }, viewOptions);
      } catch (error) {
        console.warn('[SlickPivot] the Excel PivotTable was skipped because the Excel writer rejected the data.', error);
      }
    }
  }
  return buildStaticWorkbook(pivot, viewOptions);
}

/** The Pivot View and the source rows, which Excel shows as they are. */
async function buildStaticWorkbook(pivot: SlickPivot, viewOptions: PivotViewSheetOptions): Promise<Workbook> {
  const rootKey = PivotEngine.getNodeKey([]);
  const sourceRows = await pivot.getCellSourceRows(rootKey, rootKey);
  const sourceColumns: SourceColumn[] = (pivot.getSourceColumns() ?? [])
    .filter((column) => !column.hidden && column.field)
    .map((column) => ({
      header: typeof column.name === 'string' ? column.name : (column.name?.textContent ?? String(column.field)),
      values: sourceRows.map((row) => row[column.field!] ?? null),
    }));
  const workbook = createWorkbook();
  if (sourceColumns.length) {
    addSourceSheet(workbook, sourceRows.length, sourceColumns);
  }
  addPivotView(workbook, pivot, viewOptions);
  return workbook;
}

/** Download a workbook with a refreshable Excel PivotTable, of the layout of a Pivot or of the supplied options. */
export async function downloadPivotExcelFile(pivot: SlickPivot, filename: string): Promise<void>;
export async function downloadPivotExcelFile(options: PivotExcelExportOptions, filename: string): Promise<void>;
export async function downloadPivotExcelFile(source: SlickPivot | PivotExcelExportOptions, filename: string): Promise<void> {
  let options: PivotExcelExportOptions;
  if ('getSpec' in source) {
    const native = await getNativePivotOptions(source);
    if ('reason' in native) {
      throw new Error(`[SlickPivot] the layout cannot be an Excel PivotTable because ${native.reason}.`);
    }
    options = native.options;
  } else {
    options = source;
  }
  await downloadExcelFile(await buildPivotWorkbook(options), filename);
}

async function buildPivotWorkbook(options: PivotExcelExportOptions, viewOptions: PivotViewSheetOptions = {}): Promise<Workbook> {
  const { createPivotWorkbook } = await import('excel-builder-vanilla/pivot');
  const { view, ...workbookOptions } = options;
  // the workbook opens on the view, which shows the layout of the grid
  const workbook = createPivotWorkbook(
    view ? { ...workbookOptions, activeSheet: workbookOptions.activeSheet ?? (viewOptions.sheetName || 'Pivot View') } : workbookOptions
  );
  if (view) {
    addPivotView(workbook, view, viewOptions);
  }
  return workbook;
}

function addSourceSheet(workbook: Workbook, rowCount: number, columns: SourceColumn[]): void {
  const source = workbook.createWorksheet({ name: 'Source Data' });
  const dateStyle = workbook.styleSheet.createFormat({ format: 'yyyy-mm-dd' }).id;
  const rows = Array.from({ length: rowCount }, (_, index) =>
    columns.map(({ values }): (typeof values)[number] | ExcelColumnMetadata => {
      const value = values[index];
      if (value instanceof Date) {
        // Excel stores local dates as serials. Use the offset at the cell's date, including daylight saving time.
        const serial = (value.getTime() - value.getTimezoneOffset() * 60_000) / 86_400_000 + 25_569;
        return { value: serial, metadata: { style: dateStyle } };
      }
      return value ?? '';
    })
  );

  source.setData([columns.map((column) => column.header), ...rows]);
  source.setColumns(columns.map((column) => ({ width: Math.max(14, column.header.length + 2) })));
  prependWorksheet(workbook, source);
}

function addPivotView(workbook: Workbook, pivot: SlickPivot, viewOptions: PivotViewSheetOptions = {}): void {
  const grid = pivot.isPivotMode() ? pivot.getGrid() : undefined;
  const columns = (grid?.getColumns() ?? pivot.getColumns()).filter((column) => !column.hidden);
  const worksheet = workbook.createWorksheet({ name: viewOptions.sheetName || 'Pivot View' });
  viewOptions.customExcelHeader?.(workbook, worksheet);
  const bold = workbook.styleSheet.createFormat({ font: { bold: true } }).id;
  const template = document.createElement('template');
  const textFromHtml = (html: string): string => {
    template.innerHTML = html;
    return template.content.textContent ?? '';
  };
  const headers = columns.map((column) => {
    const info = pivot.getColumnInfo(column.id);
    const name = typeof column.name === 'string' ? textFromHtml(column.name) : (column.name?.textContent ?? '');
    return { value: [...(info?.groupPath.map((group) => group.label) ?? []), name].filter(Boolean).join(' › '), metadata: { style: bold } };
  });
  const rows = pivot.rowModel.getItems().map((item, rowIndex) =>
    columns.map((column, cellIndex) => {
      const info = pivot.getColumnInfo(column.id);
      let value: string;
      if (info?.type === 'rowHeader') {
        const label = item.__pivotLabels[info.rowFieldIndex ?? 0];
        value = label ? '  '.repeat(label.indent) + label.label : '';
      } else {
        const rawValue = item[column.field ?? column.id];
        const formatted = grid && column.formatter ? column.formatter(rowIndex, cellIndex, rawValue, column, item, grid) : undefined;
        if (typeof formatted === 'string') {
          value = textFromHtml(formatted);
        } else if (formatted instanceof Node) {
          value = formatted.textContent ?? '';
        } else if (formatted) {
          value = 'html' in formatted ? (formatted.html.textContent ?? '') : formatted.text;
        } else {
          value = pivot.formatValue(rawValue, info?.valueIndex ?? 0);
        }
      }
      return item.__pivot.type === 'leaf' && !info?.isTotal ? value : { value, metadata: { style: bold } };
    })
  );

  worksheet.setColumns(columns.map((column) => ({ width: Math.max(14, Math.ceil((column.width ?? 100) / 7)) })));
  // keep the rows a custom header added, as the ordinary grid export does
  worksheet.setData([...worksheet.data, headers, ...rows]);
  prependWorksheet(workbook, worksheet);
}

function prependWorksheet(workbook: Workbook, worksheet: Workbook['worksheets'][number]): void {
  // The writer assigns worksheet paths from their final order.
  workbook.addWorksheet(worksheet);
  workbook.worksheets.pop();
  workbook.worksheets.unshift(worksheet);
}
