import { SlickDataView, SlickGrid, type ContainerService } from '@slickgrid-universal/common';
import { type downloadExcelFile as writeDownload } from 'excel-builder-vanilla';
import { createPivotWorkbook } from 'excel-builder-vanilla/pivot';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { downloadPivotExcelFile, ExcelExportService } from '../excel.js';
import type { PivotSpec } from '../pivot.models.js';
import { SlickPivot } from '../slickPivot.js';

const downloadExcelFile = vi.hoisted(() => vi.fn<typeof writeDownload>());

vi.mock(import('@slickgrid-universal/excel-export'), () => import('../../../excel-export/src/index.js'));
vi.mock(import('excel-builder-vanilla'), async (importOriginal) => ({ ...(await importOriginal()), downloadExcelFile }));
vi.mock(import('excel-builder-vanilla/pivot'), async (importOriginal) => ({
  createPivotWorkbook: vi.fn((await importOriginal()).createPivotWorkbook),
}));

Object.defineProperty(document.styleSheets[0], 'ownerNode', { get: () => Array.from(document.querySelectorAll('style')).at(-1) });

function createExportGrid(options: { includeNativeSummary?: boolean; excelExportOptions?: Record<string, unknown>; spec?: Partial<PivotSpec> } = {}) {
  const container = document.createElement('div');
  const gridElement = document.createElement('div');
  container.appendChild(gridElement);
  document.body.appendChild(container);
  const data = new SlickDataView();
  data.setItems([
    { id: 1, amount: 10, region: 'West', date: new Date(2023, 0, 5) },
    { id: 2, amount: 5, region: 'East', date: new Date(2023, 6, 1) },
    { id: 3, amount: 20, region: 'West', date: new Date(2024, 1, 9) },
  ]);
  const columns = [
    { id: 'amount', field: 'amount', name: 'Amount' },
    { id: 'region', field: 'region', name: 'Region' },
    { id: 'date', field: 'date', name: 'Date' },
  ];
  const grid = new SlickGrid(
    gridElement,
    data,
    columns,
    SlickPivot.getGridOptions({ enableCellNavigation: true, excelExportOptions: { useStreamingExport: false, ...options.excelExportOptions } })
  );
  const pivot = new SlickPivot({ spec: options.spec ?? { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] } });
  const service = new ExcelExportService(pivot, { includeNativeSummary: options.includeNativeSummary });
  const publish = vi.fn();
  service.init(grid, { get: () => ({ publish }) } as unknown as ContainerService);
  grid.registerPlugin(pivot);
  return { container, grid, pivot, service, publish };
}

describe('ExcelExportService', () => {
  const warn = vi.spyOn(console, 'warn');

  beforeEach(() => {
    warn.mockReset().mockImplementation(() => {});
    downloadExcelFile.mockClear();
  });

  afterEach(() => {
    vi.mocked(createPivotWorkbook).mockClear();
  });

  it('adds a native PivotTable that refreshes from the source sheet on request', async () => {
    const { container, grid, service } = createExportGrid({ includeNativeSummary: true });
    try {
      await expect(service.exportToExcel()).resolves.toBe(true);
      const [workbook] = downloadExcelFile.mock.calls[0];
      expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Pivot View', 'Pivot Summary', 'Source Data']);
      // the source sheet follows the order of the grid columns, with the rows that the Pivot uses
      expect(workbook.worksheets[2].data[0]).toEqual(['Amount', 'Region', 'Date']);
      const files = await workbook.generateFiles();
      expect(files['/xl/pivotTables/pivotTable1.xml']).toBeDefined();
      expect(files['/xl/pivotCache/pivotCacheDefinition1.xml']).toContain('sheet="Source Data"');
      expect(files['/xl/pivotCache/pivotCacheDefinition1.xml']).toContain('recordCount="3"');
      expect(warn).not.toHaveBeenCalled();
    } finally {
      grid.destroy();
      container.remove();
    }
  });

  it('applies the sheet name and custom header to the Pivot View and skips source cell providers', async () => {
    const customExcelHeader = vi.fn((_workbook, sheet) => sheet.setData([['Sales report']]));
    const { container, grid, service } = createExportGrid({ excelExportOptions: { sheetName: 'Sales Pivot', customExcelHeader } });
    const onExcelExportEnd = vi.fn();
    (service as any)._cellProviders = [{ getExcelExportCellValue: vi.fn(), onExcelExportEnd }];
    try {
      await expect(service.exportToExcel()).resolves.toBe(true);
      const [workbook] = downloadExcelFile.mock.calls[0];
      expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Sales Pivot', 'Source Data']);
      expect(customExcelHeader).toHaveBeenCalledExactlyOnceWith(workbook, workbook.worksheets[0]);
      expect(workbook.worksheets[0].data[0]).toEqual(['Sales report']);
      expect(workbook.worksheets[0].data[1]).toEqual(expect.arrayContaining([expect.objectContaining({ value: 'Row Labels' })]));
      expect(onExcelExportEnd).not.toHaveBeenCalled();
    } finally {
      grid.destroy();
      container.remove();
    }
  });

  it('exports grouped Pivot captions and the caption of an extra grid column', async () => {
    const { container, grid, service } = createExportGrid({
      spec: {
        rows: ['region'],
        columns: ['date.year'],
        values: [
          { field: 'amount', aggregator: 'sum' },
          { field: 'amount', aggregator: 'count' },
        ],
      },
    });
    try {
      grid.setColumns([...grid.getColumns(), { id: 'notes', field: 'notes', name: '<b>Notes</b>' }]);
      await expect(service.exportToExcel()).resolves.toBe(true);
      const [workbook] = downloadExcelFile.mock.calls[0];
      expect(workbook.worksheets[0].data[0]).toContainEqual(expect.objectContaining({ value: 'Notes' }));
      expect(workbook.worksheets[0].data[0]).toContainEqual(expect.objectContaining({ value: '2023 › Sum of Amount' }));
    } finally {
      grid.destroy();
      container.remove();
    }
  });

  it('opens the native PivotTable workbook on the renamed Pivot View', async () => {
    const { container, grid, service } = createExportGrid({ includeNativeSummary: true, excelExportOptions: { sheetName: 'Sales Pivot' } });
    try {
      await expect(service.exportToExcel()).resolves.toBe(true);
      expect(vi.mocked(createPivotWorkbook).mock.calls[0][0].activeSheet).toBe('Sales Pivot');
      expect(downloadExcelFile.mock.calls[0][0].worksheets.map((sheet) => sheet.name)).toEqual(['Sales Pivot', 'Pivot Summary', 'Source Data']);
    } finally {
      grid.destroy();
      container.remove();
    }
  });

  it('uses the standard export action for the current layout and restores ordinary export in source mode', async () => {
    const { container, grid, pivot, service, publish } = createExportGrid();
    try {
      await expect(service.exportToExcel({ filename: 'Sales' })).resolves.toBe(true);
      const [workbook, filename] = downloadExcelFile.mock.calls[0];
      expect(filename).toBe('Sales.xlsx');
      expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Pivot View', 'Source Data']);
      expect(workbook.worksheets[1].data[0]).toEqual(['Amount', 'Region', 'Date']);
      // dates are Excel serials with a date format, not text
      expect(workbook.worksheets[1].data[1][2]).toEqual({ value: 44931, metadata: { style: expect.any(Number) } });
      expect(publish).toHaveBeenCalledWith('onAfterExportToExcel', expect.objectContaining({ filename }));

      await pivot.updateSpec({ values: [{ field: 'amount', aggregator: 'avg' }] });
      await expect(service.exportToExcel()).resolves.toBe(true);
      expect(downloadExcelFile.mock.calls[1][0].worksheets.map((sheet) => sheet.name)).toEqual(['Pivot View', 'Source Data']);

      await pivot.setPivotMode(false);
      await expect(service.exportToExcel({ sheetName: 'Sales' })).resolves.toBe(true);
      expect(downloadExcelFile.mock.calls[2][0].worksheets.map((sheet) => sheet.name)).toEqual(['Sales']);
    } finally {
      grid.destroy();
      container.remove();
    }
  });

  it('exports the static sheets when Excel cannot show the layout as a PivotTable', async () => {
    const { container, grid, service } = createExportGrid({
      includeNativeSummary: true,
      spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'median' }] },
    });
    try {
      await expect(service.exportToExcel()).resolves.toBe(true);
      const [workbook] = downloadExcelFile.mock.calls[0];
      expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Pivot View', 'Source Data']);
      expect(warn).toHaveBeenCalledWith('[SlickPivot] the Excel PivotTable was skipped because its "median" aggregator is not an Excel one.');
    } finally {
      grid.destroy();
      container.remove();
    }
  });

  it('exports the static sheets when the Excel writer rejects the data', async () => {
    const { container, grid, service, pivot } = createExportGrid({ includeNativeSummary: true });
    const loadRows = vi.spyOn(pivot, 'getCellSourceRows');
    const error = new Error('rejected');
    vi.mocked(createPivotWorkbook).mockImplementationOnce(() => {
      throw error;
    });
    try {
      await expect(service.exportToExcel()).resolves.toBe(true);
      expect(downloadExcelFile.mock.calls[0][0].worksheets.map((sheet) => sheet.name)).toEqual(['Pivot View', 'Source Data']);
      expect(loadRows).toHaveBeenCalledTimes(1);
      expect(warn).toHaveBeenCalledWith('[SlickPivot] the Excel PivotTable was skipped because the Excel writer rejected the data.', error);
    } finally {
      grid.destroy();
      container.remove();
    }
  });
});

describe('downloadPivotExcelFile', () => {
  const fields = [
    { id: 'region', field: 'territory', label: 'Region' },
    { id: 'country', label: 'Country' },
    { id: 'channel', label: 'Channel' },
    { id: 'orderDate', label: 'Order Date', type: 'date' as const },
    { id: 'sales', label: 'Sales', getter: (row: { cents: number }) => row.cents / 100 },
  ];
  const source = [
    { territory: 'West', country: 'France', channel: 'Online', orderDate: new Date(2023, 0, 5), cents: 12000 },
    { territory: 'East', country: 'China', channel: 'Retail', orderDate: new Date(2024, 4, 9), cents: 9000 },
    { territory: 'West', country: 'Spain', channel: 'Retail', orderDate: new Date(2024, 6, 1), cents: 18000 },
  ];
  const spec = { rows: ['region'], values: [{ field: 'sales', aggregator: 'sum' }] };

  beforeEach(() => {
    downloadExcelFile.mockClear();
  });

  it('downloads a PivotTable workbook built from the supplied options', async () => {
    await downloadPivotExcelFile(
      {
        source: {
          columns: ['Region', 'Sales'],
          rows: [
            ['West', 120],
            ['East', 90],
            ['West', 180],
          ],
        },
        rowFields: ['Region'],
        values: [{ field: 'Sales' }],
      },
      'Sales-by-region.xlsx'
    );

    expect(downloadExcelFile).toHaveBeenCalledExactlyOnceWith(expect.anything(), 'Sales-by-region.xlsx');
    const [workbook] = downloadExcelFile.mock.calls[0];
    expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Pivot Summary', 'Source Data']);
    const files = await workbook.generateFiles();
    expect(files['/xl/pivotTables/pivotTable1.xml']).toContain('name="Sum of Sales"');
    expect(files['/xl/pivotCache/pivotCacheDefinition1.xml']).toContain('recordCount="3"');
  });

  it('exports the multi-field layout of a Pivot with its filters, date groups and number formats', async () => {
    const pivot = new SlickPivot({
      fields,
      source,
      spec: {
        rows: ['region', 'country'],
        columns: ['orderDate.year'],
        filters: [{ field: 'channel' }, { field: 'region', include: ['West'] }],
        values: [
          { field: 'sales', aggregator: 'sum', numberFormat: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }, label: 'Total sales' },
          { field: 'sales', aggregator: 'count' },
        ],
        layout: 'tabular',
        subtotals: 'bottom',
        grandTotals: { rows: false, columns: true },
      },
      locale: 'en-US',
    });
    await downloadPivotExcelFile(pivot, 'Sales.xlsx');

    const [workbook] = downloadExcelFile.mock.calls[0];
    const files = await workbook.generateFiles();
    const cache = files['/xl/pivotCache/pivotCacheDefinition1.xml'];
    // the rows of the other region were filtered out of the source, the page field lists what is left
    expect(cache).toContain('recordCount="2"');
    expect(cache).not.toContain('East');
    for (const header of ['Region', 'Country', 'Order Date', 'Sales', 'Channel']) {
      expect(cache).toContain(`<cacheField name="${header}"`);
    }
    const table = files['/xl/pivotTables/pivotTable1.xml'];
    expect(table).toContain('name="Total sales"');
    expect(table).toContain('name="Count of Sales"');
    expect(table).toContain('<pageField');
    expect(table).toContain('rowGrandTotals="0"');
    expect(files['/xl/styles.xml']).toContain('&quot;$&quot;#,##0');
  });

  it('puts the current view first and opens on it', async () => {
    const pivot = new SlickPivot({ fields, source, spec: { ...spec, columns: ['channel'] }, locale: 'en-US' });
    const options = { source: { columns: ['Region', 'Sales'], rows: [['West', 300]] }, rowFields: ['Region'], values: [{ field: 'Sales' }], view: pivot };
    await downloadPivotExcelFile(options as Parameters<typeof downloadPivotExcelFile>[0] & object, 'Sales.xlsx');

    const [workbook] = downloadExcelFile.mock.calls[0];
    expect(workbook.worksheets.map((worksheet) => worksheet.name)).toEqual(['Pivot View', 'Pivot Summary', 'Source Data']);
    expect(vi.mocked(createPivotWorkbook).mock.lastCall?.[0].activeSheet).toBe('Pivot View');
    const files = await workbook.generateFiles();
    for (const label of ['Row Labels', 'Online', 'Retail', 'Grand Total']) {
      expect(files['/xl/sharedStrings.xml']).toContain(label);
    }
  });

  it('keeps the names the options give to the sheets and the active sheet', async () => {
    const pivot = new SlickPivot({ fields, source, spec });
    await downloadPivotExcelFile(
      {
        source: { columns: ['Region', 'Sales'], rows: [['West', 120]] },
        sourceSheetName: 'Sales Input',
        summarySheetName: 'Sales Summary',
        activeSheet: 'Sales Input',
        rowFields: ['Region'],
        values: [{ field: 'Sales' }],
        view: pivot,
      },
      'Sales.xlsx'
    );

    const [workbook] = downloadExcelFile.mock.calls[0];
    expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Pivot View', 'Sales Summary', 'Sales Input']);
    expect(vi.mocked(createPivotWorkbook).mock.lastCall?.[0].activeSheet).toBe('Sales Input');
  });

  it('uses visible grid columns and custom cell formatter text in the view', async () => {
    const pivot = new SlickPivot({
      fields,
      source: [...source, { territory: 'North', country: 'Norway', channel: 'Online', orderDate: new Date(2024, 1, 1), cents: 5000 }],
      spec,
    });
    const header = document.createElement('span');
    header.textContent = 'Formatted Sales';
    const markup = document.createElement('strong');
    markup.textContent = 'Rendered node';
    const formattedValues = ['<b>Rendered HTML</b>', markup, { html: markup }, { text: 'Rendered text' }];
    const [rowLabel, sales] = pivot.getColumns();
    const columns = [
      { ...sales, name: header, formatter: (row: number) => formattedValues[row] },
      { ...rowLabel, hidden: true },
    ];
    vi.spyOn(pivot, 'getGrid').mockReturnValue({ getColumns: () => columns } as unknown as SlickGrid);

    await downloadPivotExcelFile(
      { view: pivot, source: { columns: ['Region', 'Sales'], rows: [['West', 120]] }, rowFields: ['Region'], values: [{ field: 'Sales' }] },
      'Sales.xlsx'
    );

    const [workbook] = downloadExcelFile.mock.calls[0];
    const files = await workbook.generateFiles();
    const strings = files['/xl/sharedStrings.xml'];
    for (const text of ['Formatted Sales', 'Rendered HTML', 'Rendered node', 'Rendered text']) {
      expect(strings).toContain(`>${text}</t>`);
    }
    expect(workbook.worksheets[0].data[0]).toHaveLength(1);
  });

  it('rejects a layout that Excel cannot show as a PivotTable', async () => {
    const pivot = new SlickPivot({ fields, source, spec: { ...spec, measures: [{ id: 'm', label: 'M', compute: () => 1 }] } });

    await expect(downloadPivotExcelFile(pivot, 'Sales.xlsx')).rejects.toThrow(
      '[SlickPivot] the layout cannot be an Excel PivotTable because it has calculated measures.'
    );
    expect(downloadExcelFile).not.toHaveBeenCalled();
  });
});
