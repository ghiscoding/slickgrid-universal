import { ExcelExportService as GridExcelExportService } from '@slickgrid-universal/excel-export';
import { createWorkbook, downloadExcelFile, type ExcelColumnMetadata, type Workbook, type Worksheet } from 'excel-builder-vanilla';
import type { PivotWorkbookOptions } from 'excel-builder-vanilla/pivot';

import type { SlickPivot } from './slickPivot.js';
import { PIVOT_VALUES_FIELD, PivotEngine } from './slickPivotEngine.js';

export interface PivotExcelExportOptions extends PivotWorkbookOptions {
  /** Include a worksheet showing the current Pivot grid alongside the native Excel PivotTable. */
  view?: SlickPivot;
  /** Ordered Source Data columns, with one value per row in the same order as `rows`. */
  sourceColumns?: ReadonlyArray<{ header: string; values: ReadonlyArray<string | number | boolean | Date | null> }>;
}

export interface PivotExcelServiceOptions {
  /** Add a separate refreshable one-field summary and its input sheet when the layout supplies a text field and a Sum. */
  includeNativeSummary?: boolean;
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
  const rootKey = PivotEngine.getNodeKey([]);
  const sourceRows = await pivot.getCellSourceRows(rootKey, rootKey);
  const sourceColumns = pivot
    .getSourceColumns()
    ?.filter((column) => !column.hidden && column.field)
    .map((column) => ({
      header: typeof column.name === 'string' ? column.name : (column.name?.textContent ?? String(column.field)),
      values: sourceRows.map((row) => row[column.field!] ?? null),
    }));
  if (options.includeNativeSummary) {
    const spec = pivot.getSpec();
    const rowField = [...spec.rows, ...spec.columns].find((id) => id !== PIVOT_VALUES_FIELD && pivot.inferFieldType(id) === 'string');
    const valueField = spec.values.find((value) => value.aggregator === 'sum' && !value.hidden && !value.showAs)?.field;

    if (rowField && valueField && sourceRows.length) {
      const engine = pivot.getEngine();
      return buildPivotWorkbook(
        {
          view: pivot,
          sourceColumns,
          rowField: engine.getFieldLabel(rowField),
          valueField: engine.getFieldLabel(valueField),
          rows: sourceRows.map((row) => [engine.getFieldValue(rowField, row), engine.getFieldValue(valueField, row)] as const),
        },
        viewOptions
      );
    }
  }
  const workbook = createWorkbook();
  if (sourceColumns?.length) {
    addSourceSheet(workbook, sourceRows.length, sourceColumns);
  }
  addPivotView(workbook, pivot, viewOptions);
  return workbook;
}

/** Download a workbook with the supplied source rows and a refreshable Excel PivotTable. */
export async function downloadPivotExcelFile(pivot: SlickPivot, filename: string): Promise<void>;
export async function downloadPivotExcelFile(options: PivotExcelExportOptions, filename: string): Promise<void>;
export async function downloadPivotExcelFile(source: SlickPivot | PivotExcelExportOptions, filename: string): Promise<void> {
  const options = 'getSpec' in source ? await getPivotExcelOptions(source) : source;
  await downloadExcelFile(await buildPivotWorkbook(options), filename);
}

async function buildPivotWorkbook(options: PivotExcelExportOptions, viewOptions: PivotViewSheetOptions = {}): Promise<Workbook> {
  const { createPivotWorkbook } = await import('excel-builder-vanilla/pivot');
  const sourceColumns = options.sourceColumns;
  const workbookOptions = sourceColumns?.length ? { ...options, sourceSheetName: 'Pivot Input' } : options;
  const workbook = createPivotWorkbook(workbookOptions);
  const sourceIndex = workbook.worksheets.findIndex((sheet) => sheet.name === (workbookOptions.sourceSheetName ?? 'Source Data'));
  if (sourceColumns?.length) {
    if (sourceIndex < 0) {
      throw new Error('The installed Excel PivotTable writer must support sourceSheetName to export the grid column order.');
    }
  }
  if (sourceIndex > 0) {
    workbook.worksheets.unshift(...workbook.worksheets.splice(sourceIndex, 1));
  }
  if (sourceColumns?.length) {
    addSourceSheet(workbook, options.rows.length, sourceColumns);
  }
  if (options.view) {
    addPivotView(workbook, options.view, viewOptions);
  }
  return workbook;
}

function addSourceSheet(workbook: Workbook, rowCount: number, columns: NonNullable<PivotExcelExportOptions['sourceColumns']>): void {
  if (columns.some((column) => column.values.length !== rowCount)) {
    throw new Error('Each Excel source column must have one value per source row.');
  }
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

async function getPivotExcelOptions(pivot: SlickPivot): Promise<PivotExcelExportOptions> {
  const spec = pivot.getSpec();
  const [rowField] = spec.rows;
  const [value] = spec.values;
  const hasColumnFields = spec.columns.some((field) => field !== PIVOT_VALUES_FIELD);
  if (
    spec.rows.length !== 1 ||
    rowField === PIVOT_VALUES_FIELD ||
    hasColumnFields ||
    spec.values.length !== 1 ||
    value.aggregator !== 'sum' ||
    value.hidden ||
    value.showAs ||
    spec.measures?.length
  ) {
    throw new Error(
      'Excel PivotTable export requires one text row field and one visible Sum value, with no column fields or calculations.'
    );
  }
  if (pivot.getOptions().provider) {
    throw new Error('Excel PivotTable export from a SlickPivot instance requires a local data source.');
  }

  const engine = pivot.getEngine();
  const rootKey = PivotEngine.getNodeKey([]);
  const sourceRows = await pivot.getCellSourceRows(rootKey, rootKey);
  const rows = sourceRows.map((row, index): readonly [string, number] => {
    const label = engine.getFieldValue(rowField, row);
    const amount = engine.getFieldValue(value.field, row);
    if (typeof label !== 'string' || !label.trim() || typeof amount !== 'number' || !Number.isFinite(amount)) {
      throw new Error(`Excel PivotTable source row ${index + 1} requires a nonempty text label and a finite number.`);
    }
    return [label, amount];
  });

  return { rowField: engine.getFieldLabel(rowField), valueField: engine.getFieldLabel(value.field), rows };
}
