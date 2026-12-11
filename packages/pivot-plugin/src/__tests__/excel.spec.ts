import { SlickDataView, SlickGrid, type ContainerService } from '@slickgrid-universal/common';
import { Workbook, type downloadExcelFile as writeDownload } from 'excel-builder-vanilla';
import { createPivotWorkbook } from 'excel-builder-vanilla/pivot';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { downloadPivotExcelFile, ExcelExportService } from '../excel.js';
import { SlickPivot } from '../slickPivot.js';

const downloadExcelFile = vi.hoisted(() => vi.fn<typeof writeDownload>());

vi.mock(import('@slickgrid-universal/excel-export'), () => import('../../../excel-export/src/index.js'));
vi.mock(import('excel-builder-vanilla'), async (importOriginal) => ({ ...(await importOriginal()), downloadExcelFile }));
vi.mock(import('excel-builder-vanilla/pivot'), async (importOriginal) => ({
  createPivotWorkbook: vi.fn((await importOriginal()).createPivotWorkbook),
}));

Object.defineProperty(document.styleSheets[0], 'ownerNode', { get: () => Array.from(document.querySelectorAll('style')).at(-1) });

function createExportGrid(includeNativeSummary = false, excelExportOptions: Record<string, unknown> = {}) {
  const container = document.createElement('div');
  const gridElement = document.createElement('div');
  container.appendChild(gridElement);
  document.body.appendChild(container);
  const data = new SlickDataView();
  data.setItems([{ id: 1, amount: 10, region: 'West' }]);
  const columns = [
    { id: 'amount', field: 'amount', name: 'Amount' },
    { id: 'region', field: 'region', name: 'Region' },
  ];
  const grid = new SlickGrid(
    gridElement,
    data,
    columns,
    SlickPivot.getGridOptions({ enableCellNavigation: true, excelExportOptions: { useStreamingExport: false, ...excelExportOptions } })
  );
  const pivot = new SlickPivot({ spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] } });
  const service = new ExcelExportService(pivot, { includeNativeSummary });
  const publish = vi.fn();
  service.init(grid, { get: () => ({ publish }) } as unknown as ContainerService);
  grid.registerPlugin(pivot);
  return { container, grid, pivot, service, publish };
}

describe('ExcelExportService', () => {
  it('adds the native summary and its input only on request', async () => {
    const { container, grid, service } = createExportGrid(true);
    downloadExcelFile.mockClear();
    try {
      await expect(service.exportToExcel()).resolves.toBe(true);
      const [workbook] = downloadExcelFile.mock.calls[0];
      expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Pivot View', 'Source Data', 'Pivot Input', 'Pivot Summary']);
      expect((await workbook.generateFiles())['/xl/pivotTables/pivotTable1.xml']).toBeDefined();
    } finally {
      grid.destroy();
      container.remove();
    }
  });

  it('applies the sheet name and custom header to the Pivot View and skips source cell providers', async () => {
    const customExcelHeader = vi.fn((_workbook, sheet) => sheet.setData([['Sales report']]));
    const { container, grid, service } = createExportGrid(false, { sheetName: 'Sales Pivot', customExcelHeader });
    const onExcelExportEnd = vi.fn();
    (service as any)._cellProviders = [{ getExcelExportCellValue: vi.fn(), onExcelExportEnd }];
    downloadExcelFile.mockClear();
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

  it('uses the standard export action for the current layout and restores ordinary export in source mode', async () => {
    const { container, grid, pivot, service, publish } = createExportGrid();
    downloadExcelFile.mockClear();
    try {
      await expect(service.exportToExcel({ filename: 'Sales' })).resolves.toBe(true);
      const [workbook, filename] = downloadExcelFile.mock.calls[0];
      expect(filename).toBe('Sales.xlsx');
      expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Pivot View', 'Source Data']);
      expect(workbook.worksheets[1].data[0]).toEqual(['Amount', 'Region']);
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
});

describe('downloadPivotExcelFile', () => {
  const fields = [
    { id: 'region', field: 'territory', label: 'Region' },
    { id: 'sales', label: 'Sales', getter: (row: { cents: number }) => row.cents / 100 },
  ];
  const spec = { rows: ['region'], values: [{ field: 'sales', aggregator: 'sum' }] };

  beforeEach(() => {
    downloadExcelFile.mockClear();
  });

  it('downloads a PivotTable workbook built from the supplied source rows', async () => {
    const options = {
      rowField: 'Region',
      valueField: 'Sales',
      rows: [
        ['West', 120],
        ['East', 90],
        ['West', 180],
      ],
    } as const;
    await downloadPivotExcelFile(options, 'Sales-by-region.xlsx');

    expect(downloadExcelFile).toHaveBeenCalledExactlyOnceWith(expect.anything(), 'Sales-by-region.xlsx');
    const [workbook] = downloadExcelFile.mock.calls[0];
    const files = await workbook.generateFiles();
    expect(files['/xl/pivotTables/pivotTable1.xml']).toContain('name="Sum of Sales"');
    expect(files['/xl/pivotCache/pivotCacheDefinition1.xml']).toContain('recordCount="3"');
  });

  it('exports the current Pivot fields and rows after applying Pivot filters', async () => {
    const pivot = new SlickPivot({
      fields,
      source: {
        getItems: () => [
          { territory: 'West', cents: 12000 },
          { territory: 'East', cents: 9000 },
          { territory: 'West', cents: 18000 },
        ],
      },
      spec: {
        ...spec,
        filters: [{ field: 'region', include: ['West'] }],
        grandTotals: { rows: false, columns: false },
      },
    });
    await downloadPivotExcelFile(pivot, 'Sales-by-region.xlsx');

    expect(downloadExcelFile).toHaveBeenCalledExactlyOnceWith(expect.anything(), 'Sales-by-region.xlsx');
    const [workbook] = downloadExcelFile.mock.calls[0];
    const files = await workbook.generateFiles();
    const cache = files['/xl/pivotCache/pivotCacheDefinition1.xml'];
    expect(cache).toContain('recordCount="2"');
    expect(cache).toContain('<cacheField name="Region">');
    expect(cache).toContain('<s v="West"/>');
    expect(cache).not.toContain('East');
    expect(files['/xl/worksheets/sheet2.xml']).toContain('<v>300</v>');
  });

  it('preserves a custom source sheet name when ordering the workbook', async () => {
    await downloadPivotExcelFile({ rowField: 'Region', valueField: 'Sales', rows: [['West', 120]], sourceSheetName: 'Sales Input' }, 'Sales.xlsx');

    const [workbook] = downloadExcelFile.mock.calls[0];
    expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual(['Sales Input', 'Pivot Summary']);
    const files = await workbook.generateFiles();
    expect(files['/xl/pivotCache/pivotCacheDefinition1.xml']).toContain('sheet="Sales Input"');
    expect(files['/xl/worksheets/_rels/sheet2.xml.rels']).toContain('../pivotTables/pivotTable1.xml');
  });

  it('puts the current multi-field view before the source and refreshable summary', async () => {
    const pivot = new SlickPivot({
      fields: [...fields, { id: 'country' }, { id: 'year' }, { id: 'channel' }],
      source: [
        { territory: 'West', country: 'France', year: '2023', channel: 'Online', cents: 12000 },
        { territory: 'West', country: 'Spain', year: '2024', channel: 'Retail', cents: 18000 },
      ],
      spec: {
        rows: ['region', 'country'],
        columns: ['year', 'channel'],
        values: [{ field: 'sales', aggregator: 'sum', numberFormat: { locale: 'en-US', style: 'currency', currency: 'USD' } }],
      },
    });

    await downloadPivotExcelFile({ view: pivot, rowField: 'Region', valueField: 'Sales', rows: [['West', 300]] }, 'Sales-by-region.xlsx');

    const [workbook] = downloadExcelFile.mock.calls[0];
    expect(workbook.worksheets.map((worksheet) => worksheet.name)).toEqual(['Pivot View', 'Source Data', 'Pivot Summary']);
    const files = await workbook.generateFiles();
    for (const label of ['Row Labels', '2023 › Online', '2024 › Retail', 'France', 'Spain', 'Grand Total', '$300.00']) {
      expect(files['/xl/sharedStrings.xml']).toContain(label);
    }
    expect(files['/xl/worksheets/_rels/sheet3.xml.rels']).toContain('../pivotTables/pivotTable1.xml');
    expect(files['/xl/pivotCache/pivotCacheDefinition1.xml']).toContain('sheet="Source Data"');
  });

  it('uses visible grid columns and custom cell formatter text in the view', async () => {
    const pivot = new SlickPivot({
      fields,
      source: [
        { territory: 'West', cents: 12000 },
        { territory: 'East', cents: 18000 },
        { territory: 'North', cents: 9000 },
      ],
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
      {
        view: pivot,
        rowField: 'Region',
        valueField: 'Sales',
        rows: [['West', 120]],
      },
      'Sales-by-region.xlsx'
    );

    const [workbook] = downloadExcelFile.mock.calls[0];
    const files = await workbook.generateFiles();
    const strings = files['/xl/sharedStrings.xml'];
    for (const text of ['Formatted Sales', 'Rendered HTML', 'Rendered node', 'Rendered text']) {
      expect(strings).toContain(`>${text}</t>`);
    }
    expect(strings).not.toContain('Row Labels');
  });

  it('keeps the supplied source column order and a separate refresh range', async () => {
    await downloadPivotExcelFile(
      {
        rowField: 'Region',
        valueField: 'Sales',
        rows: [
          ['West', 120],
          ['East', 90],
        ],
        sourceColumns: [
          { header: 'Country', values: ['France', 'China'] },
          { header: 'Order Date', values: [new Date(2023, 0, 1), new Date(2023, 6, 1)] },
          { header: 'Notes', values: [null, null] },
          { header: 'Sales', values: [120, 90] },
          { header: 'Region', values: ['West', 'East'] },
        ],
      },
      'Sales-by-region.xlsx'
    );

    const [workbook] = downloadExcelFile.mock.calls[0];
    expect(workbook.worksheets.map((worksheet) => worksheet.name)).toEqual(['Source Data', 'Pivot Input', 'Pivot Summary']);
    const files = await workbook.generateFiles();
    const source = files['/xl/worksheets/sheet1.xml'];
    expect(files['/xl/sharedStrings.xml']).toContain('France');
    expect(files['/xl/sharedStrings.xml']).not.toContain('>null<');
    expect(source).toMatch(/<c r="D2"[^>]*><v>120<\/v>/);
    const sourceXml = new DOMParser().parseFromString(source, 'application/xml');
    const dateCell = sourceXml.querySelector('c[r="B2"]');
    expect(dateCell?.getAttribute('s')).toMatch(/^\d+$/);
    expect(dateCell?.textContent).toBe('44927');
    expect(sourceXml.querySelector('c[r="B3"]')?.textContent).toBe('45108');
    expect(files['/xl/styles.xml']).toContain('formatCode="yyyy-mm-dd"');
    expect(files['/xl/pivotCache/pivotCacheDefinition1.xml']).toContain('ref="A1:B3" sheet="Pivot Input"');
  });

  it('rejects source columns with missing row values', async () => {
    await expect(
      downloadPivotExcelFile(
        {
          rowField: 'Region',
          valueField: 'Sales',
          rows: [['West', 120]],
          sourceColumns: [{ header: 'Country', values: [] }],
        },
        'Sales-by-region.xlsx'
      )
    ).rejects.toThrow('one value per source row');
    expect(downloadExcelFile).not.toHaveBeenCalled();
  });

  it('rejects an Excel writer that ignores the configurable refresh sheet', async () => {
    const workbook = new Workbook();
    workbook.addWorksheet(workbook.createWorksheet({ name: 'Source Data' }));
    vi.mocked(createPivotWorkbook).mockReturnValueOnce(workbook);

    await expect(
      downloadPivotExcelFile(
        {
          rowField: 'Region',
          valueField: 'Sales',
          rows: [['West', 120]],
          sourceColumns: [{ header: 'Country', values: ['France'] }],
        },
        'Sales-by-region.xlsx'
      )
    ).rejects.toThrow('must support sourceSheetName');
    expect(downloadExcelFile).not.toHaveBeenCalled();
  });

  it('rejects unsupported Pivot layouts before creating a workbook', async () => {
    const pivot = new SlickPivot({ fields, spec: { ...spec, columns: ['region'] } });

    await expect(downloadPivotExcelFile(pivot, 'Sales-by-region.xlsx')).rejects.toThrow('with no column fields or calculations');

    expect(downloadExcelFile).not.toHaveBeenCalled();
  });

  it('rejects a provider-backed Pivot instance', async () => {
    const pivot = new SlickPivot({ fields, spec, provider: { execute: vi.fn() } });

    await expect(downloadPivotExcelFile(pivot, 'Sales-by-region.xlsx')).rejects.toThrow('requires a local data source');
  });

  it('rejects source values that Excel cannot use for this PivotTable', async () => {
    const pivot = new SlickPivot({ fields, spec, source: [{ territory: 'West', cents: Infinity }] });

    await expect(downloadPivotExcelFile(pivot, 'Sales-by-region.xlsx')).rejects.toThrow('source row 1 requires a nonempty text label and a finite number');
  });
});
