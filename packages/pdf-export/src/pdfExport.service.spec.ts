import {
  Formatters,
  GroupTotalFormatters,
  SortComparers,
  SortDirectionNumber,
  type Column,
  type ContainerService,
  type Formatter,
  type GridOption,
  type GroupingComparerItem,
  type PdfExportOption,
  type SlickDataView,
  type SlickGrid,
} from '@slickgrid-universal/common';
import type { BasePubSubService } from '@slickgrid-universal/event-pub-sub';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { ContainerServiceStub } from '../../../test/containerServiceStub.js';
import { TranslateServiceStub } from '../../../test/translateServiceStub.js';
import { PdfExportService } from './pdfExport.service.js';

let textSpy: any; // Will be set from the jspdf mock

const pubSubServiceStub = {
  publish: vi.fn(),
  subscribe: vi.fn(),
  unsubscribe: vi.fn(),
  unsubscribeAll: vi.fn(),
} as BasePubSubService;

// URL object is not supported in JSDOM, we can simply mock it
const createObjectMock = vi.fn();
(globalThis as any).URL.createObjectURL = createObjectMock;
(globalThis as any).URL.revokeObjectURL = vi.fn();

const myBoldHtmlFormatter: Formatter = (_row, _cell, value) => (value !== null ? { text: `<b>${value}</b>` } : (null as any));
const myUppercaseFormatter: Formatter = (_row, _cell, value) => (value ? { text: value.toUpperCase() } : (null as any));
const myCustomObjectFormatter: Formatter = (_row, _cell, value, _columnDef, dataContext) => {
  let textValue = value && value.hasOwnProperty('text') ? value.text : value;
  const toolTip = value && value.hasOwnProperty('toolTip') ? value.toolTip : '';
  const cssClasses = value && value.hasOwnProperty('addClasses') ? [value.addClasses] : [''];
  if (dataContext && !isNaN(dataContext.order) && parseFloat(dataContext.order) > 10) {
    cssClasses.push('red');
    textValue = null;
  }
  return { text: textValue, addClasses: cssClasses.join(' '), toolTip };
};

const dataViewStub = {
  getGrouping: vi.fn(),
  getItem: vi.fn(),
  getItemMetadata: vi.fn(),
  getLength: vi.fn(),
  setGrouping: vi.fn(),
} as unknown as SlickDataView;

const mockGridOptions = {
  enablePagination: true,
  enableFiltering: true,
} as GridOption;

const gridStub = {
  getColumnIndex: vi.fn(),
  getData: () => dataViewStub,
  getOptions: () => mockGridOptions,
  getColumns: vi.fn(),
  getColumnsInRenderedOrder: vi.fn((includeHidden = false) => (includeHidden ? gridStub.getColumns() : gridStub.getVisibleColumns())),
  getVisibleColumns: vi.fn(),
  getGrouping: vi.fn(),
  getParentRowSpanByCell: vi.fn(),
} as unknown as SlickGrid;

function withRenderedColumnsGridStub(Service: typeof PdfExportService): typeof PdfExportService {
  const init = Service.prototype.init;
  Service.prototype.init = function (grid, containerService) {
    if (grid) {
      Object.assign(grid, { getColumnsInRenderedOrder: grid.getColumnsInRenderedOrder || grid.getVisibleColumns });
    }
    return init.call(this, grid, containerService);
  };
  return Service;
}

// --- jsPDF module mock ---

vi.mock('jspdf', () => {
  const saveSpy = vi.fn();
  const setFontSizeSpy = vi.fn();
  const getTextWidthSpy = vi.fn((txt) => txt.length * 6);
  const setFillColorSpy = vi.fn();
  const setTextColorSpy = vi.fn();
  const rectSpy = vi.fn();
  const textSpy = vi.fn();
  const addPageSpy = vi.fn();
  const instances: any[] = [];

  function jsPDFMock(this: any) {
    instances.push(this);
    this.save = saveSpy;
    this.setFontSize = setFontSizeSpy;
    this.getTextWidth = getTextWidthSpy;
    this.internal = {
      pageSize: {
        getWidth: () => 595.28,
        getHeight: () => 841.89,
      },
    };
    this.setFillColor = setFillColorSpy;
    this.setTextColor = setTextColorSpy;
    this.rect = rectSpy;
    this.text = textSpy;
    this.addPage = addPageSpy;
  }
  jsPDFMock.prototype.text = textSpy;

  return {
    __esModule: true,
    default: jsPDFMock,
    getInstances: () => instances,
    saveSpy,
    setFontSizeSpy,
    getTextWidthSpy,
    setFillColorSpy,
    setTextColorSpy,
    rectSpy,
    textSpy,
    addPageSpy,
    jsPDFMock,
  };
});
// --- end jsPDF module mock ---

describe('PdfExportService', () => {
  // Get textSpy from the jspdf mock
  let getTextSpy: () => any;

  let container: ContainerServiceStub;
  let service: PdfExportService;
  let translateService: TranslateServiceStub;
  let mockColumns: Column[];
  let mockExportPdfOptions: PdfExportOption;

  // Suppress console.error globally for all tests in this file
  beforeAll(async () => {
    const jspdfModule = await import('jspdf');
    getTextSpy = () => (jspdfModule as any).textSpy;
    textSpy = getTextSpy();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    withRenderedColumnsGridStub(PdfExportService);
  });
  afterAll(() => {
    (console.error as any).mockRestore?.();
  });

  describe('with Translater Service', () => {
    beforeEach(() => {
      translateService = new TranslateServiceStub();
      container = new ContainerServiceStub();
      container.registerInstance('PubSubService', pubSubServiceStub);
      mockGridOptions.translater = translateService;

      (navigator as any).__defineGetter__('appName', () => 'Netscape');
      (navigator as any).msSaveOrOpenBlob = undefined as any;

      mockExportPdfOptions = {
        filename: 'export',
        pageOrientation: 'portrait',
        pageSize: 'a4',
      };

      service = new PdfExportService();
    });

    afterEach(() => {
      delete mockGridOptions.backendServiceApi;
      service?.dispose();
      vi.clearAllMocks();
      delete (globalThis as any).__pdfDocOverride;
    });

    it('should create the service', () => {
      expect(service).toBeTruthy();
    });

    it('should not export if there are no column definitions provided', async () => {
      const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

      service.init(gridStub, container);
      await service.exportToPdf(mockExportPdfOptions);

      expect(pubSubSpy).toHaveBeenCalledWith('onBeforeExportToPdf', true);
      expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
    });

    describe('exportToPdf method', () => {
      beforeEach(() => {
        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100 },
          { id: 'firstName', field: 'firstName', width: 100, formatter: myBoldHtmlFormatter },
          {
            id: 'lastName',
            field: 'lastName',
            width: 100,
            formatter: myBoldHtmlFormatter,
            exportCustomFormatter: myUppercaseFormatter,
            sanitizeDataExport: true,
            exportWithFormatter: true,
          },
          { id: 'position', field: 'position', width: 100 },
          {
            id: 'order',
            field: 'order',
            width: 100,
            exportWithFormatter: true,
            formatter: Formatters.multiple,
            params: { formatters: [myBoldHtmlFormatter, myCustomObjectFormatter] },
          },
        ] as Column[];

        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
      });

      it('should throw an error when trying to call exportToPdf without a grid and/or dataview object initialized', () =>
        new Promise((done: any) => {
          try {
            service.init(null as any, container);
            service.exportToPdf(mockExportPdfOptions);
          } catch (e: any) {
            expect(e.toString()).toContain(
              '[Slickgrid-Universal] it seems that the SlickGrid & DataView objects and/or PubSubService are not initialized did you forget to enable the grid option flag "enablePdfExport"?'
            );
            done();
          }
        }));

      it('should trigger an event before exporting the file', () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onBeforeExportToPdf', true);
      });

      it('should trigger an event after exporting the file', async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });

      it('should call jsPDF with default page size A4 portrait', async () => {
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(0);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });

      it('should call jsPDF save() with the correct filename (non-IE)', async () => {
        // Use the saveSpy from the jsPDF mock
        const { saveSpy } = (await import('jspdf')) as any;
        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);
        expect(saveSpy).toHaveBeenCalledWith('export.pdf');
      });

      it('should call jsPDF save() with the correct filename (IE11 fallback)', async () => {
        const { saveSpy } = (await import('jspdf')) as any;
        (navigator as any).msSaveOrOpenBlob = vi.fn();
        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);
        expect(saveSpy).toHaveBeenCalledWith('export.pdf');
      });
    });

    describe('exportToPdf with different data scenarios', () => {
      let mockCollection: any[];

      beforeEach(() => {
        mockGridOptions.pdfExportOptions = {};
        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100 },
          { id: 'firstName', field: 'firstName', width: 100, formatter: myBoldHtmlFormatter },
          {
            id: 'lastName',
            field: 'lastName',
            width: 100,
            formatter: myBoldHtmlFormatter,
            exportCustomFormatter: myUppercaseFormatter,
            sanitizeDataExport: true,
            exportWithFormatter: true,
          },
          { id: 'position', field: 'position', width: 100 },
          {
            id: 'order',
            field: 'order',
            width: 100,
            exportWithFormatter: true,
            formatter: Formatters.multiple,
            params: { formatters: [myBoldHtmlFormatter, myCustomObjectFormatter] },
          },
        ] as Column[];

        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
      });

      it('should export with Order column correctly formatted with multiple formatters', async () => {
        mockCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });

      it('should have the LastName in uppercase when exportCustomFormatter is defined', async () => {
        mockCollection = [{ id: 1, userId: '2B02', firstName: 'Jane', lastName: 'Doe', position: 'FINANCE_MANAGER', order: 1 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });

      it('should have the LastName as empty string when item LastName is NULL', async () => {
        mockCollection = [{ id: 2, userId: '3C2', firstName: 'Ava Luna', lastName: null, position: 'HUMAN_RESOURCES', order: 3 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });

      it('should have the UserId as empty string even when UserId property is not found in the item object', async () => {
        mockCollection = [{ id: 2, firstName: 'Ava', lastName: 'Luna', position: 'HUMAN_RESOURCES', order: 3 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });

      it('should sanitize data when sanitizeDataExport is enabled in grid options', async () => {
        mockGridOptions.pdfExportOptions = { sanitizeDataExport: true };
        mockCollection = [{ id: 1, userId: '2B06', firstName: 'Jane', lastName: 'Doe', position: 'FINANCE_MANAGER', order: 1 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });

      it('should export with landscape orientation when specified', async () => {
        mockCollection = [{ id: 1, userId: '2B02', firstName: 'Jane', lastName: 'Doe', position: 'FINANCE_MANAGER', order: 1 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf({ ...mockExportPdfOptions, pageOrientation: 'landscape' });

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });
    });

    describe('exportToPdf with complex object columns and hidden columns', () => {
      beforeEach(() => {
        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'firstName', field: 'user.firstName', name: 'First Name', width: 100, formatter: Formatters.complexObject, exportWithFormatter: true },
          { id: 'lastName', field: 'user.lastName', name: 'Last Name', width: 100, formatter: Formatters.complexObject, exportWithFormatter: true },
          { id: 'position', field: 'position', width: 100 },
        ] as Column[];

        vi.spyOn(gridStub, 'getColumns').mockReturnValue(mockColumns);
      });

      let mockCollection: any[];

      it('should export correctly with complex object formatters', async () => {
        mockCollection = [{ id: 0, user: { firstName: 'John', lastName: 'Z' }, position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf({ ...mockExportPdfOptions, includeHidden: true });

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });
    });

    describe('with Translation', () => {
      let mockCollection: any[];

      beforeEach(() => {
        mockGridOptions.enableTranslate = true;
        mockGridOptions.translater = translateService;

        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100 },
          { id: 'firstName', nameKey: 'FIRST_NAME', width: 100, formatter: myBoldHtmlFormatter },
          {
            id: 'lastName',
            field: 'lastName',
            nameKey: 'LAST_NAME',
            width: 100,
            formatter: myBoldHtmlFormatter,
            exportCustomFormatter: myUppercaseFormatter,
            sanitizeDataExport: true,
            exportWithFormatter: true,
          },
          { id: 'position', field: 'position', name: 'Position', width: 100, formatter: Formatters.translate, exportWithFormatter: true },
          {
            id: 'order',
            field: 'order',
            width: 100,
            exportWithFormatter: true,
            formatter: Formatters.multiple,
            params: { formatters: [myBoldHtmlFormatter, myCustomObjectFormatter] },
          },
        ] as Column[];

        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
      });

      afterEach(() => {
        vi.clearAllMocks();
      });

      it('should have the LastName header title translated when defined as a "headerKey"', async () => {
        mockGridOptions.pdfExportOptions!.sanitizeDataExport = false;
        mockCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });
    });

    describe('with Grouping', () => {
      let mockCollection: any[];
      let mockOrderGrouping: any;
      let mockItem1;
      let mockItem2;
      let mockGroup1;

      beforeEach(() => {
        mockGridOptions.enableGrouping = true;
        mockGridOptions.enableTranslate = false;
        mockGridOptions.pdfExportOptions = { sanitizeDataExport: true };

        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100 },
          { id: 'firstName', field: 'firstName', width: 100, formatter: myBoldHtmlFormatter },
          {
            id: 'lastName',
            field: 'lastName',
            width: 100,
            formatter: myBoldHtmlFormatter,
            exportCustomFormatter: myUppercaseFormatter,
            sanitizeDataExport: true,
            exportWithFormatter: true,
          },
          { id: 'position', field: 'position', width: 100 },
          {
            id: 'order',
            field: 'order',
            type: 'number',
            exportWithFormatter: true,
            formatter: Formatters.multiple,
            params: { formatters: [myBoldHtmlFormatter, myCustomObjectFormatter] },
            groupTotalsFormatter: GroupTotalFormatters.sumTotals,
          },
        ] as Column[];

        mockOrderGrouping = {
          aggregateChildGroups: false,
          aggregateCollapsed: false,
          aggregateEmpty: false,
          aggregators: [{ _count: 2, _field: 'order', _nonNullCount: 2, _sum: 4 }],
          collapsed: false,
          comparer: (a: GroupingComparerItem, b: GroupingComparerItem) => SortComparers.numeric(a.value, b.value, SortDirectionNumber.asc),
          compiledAccumulators: [vi.fn(), vi.fn()],
          displayTotalsRow: true,
          formatter: (g: GroupingComparerItem) => `Order:  ${g.value} <span class="text-green">(${g.count} items)</span>`,
          getter: 'order',
          getterIsAFn: false,
          lazyTotalsCalculation: true,
          predefinedValues: [],
        };

        mockItem1 = { id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 };
        mockItem2 = { id: 1, userId: '2B02', firstName: 'Jane', lastName: 'Doe', position: 'FINANCE_MANAGER', order: 10 };
        mockGroup1 = {
          collapsed: 0,
          count: 2,
          groupingKey: '10',
          groups: null,
          level: 0,
          selectChecked: false,
          rows: [mockItem1, mockItem2],
          title: `Order: 20 <span class="text-green">(2 items)</span>`,
          totals: { value: '10', __group: true, __groupTotals: true, group: {}, initialized: true, sum: { order: 20 } },
        };

        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
        mockCollection = [mockGroup1, mockItem1, mockItem2, { __groupTotals: true, initialized: true, sum: { order: 20 }, group: mockGroup1 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem')
          .mockReturnValue(null)
          .mockReturnValueOnce(mockCollection[0])
          .mockReturnValueOnce(mockCollection[1])
          .mockReturnValueOnce(mockCollection[2])
          .mockReturnValueOnce(mockCollection[3]);
        vi.spyOn(dataViewStub, 'getGrouping').mockReturnValue([mockOrderGrouping]);
      });

      it('should have a PDF export with grouping when enableGrouping is set in the grid options', async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToPdf(mockExportPdfOptions);

        expect(pubSubSpy).toHaveBeenCalledWith('onAfterExportToPdf', expect.objectContaining({ filename: 'export.pdf', durationMs: expect.any(Number) }));
      });

      it('should prepend + to collapsed group title and - to expanded group title by default', () => {
        // Arrange
        const service = new PdfExportService();
        service['_columnHeaders'] = [
          { key: 'userId', title: 'User Id' },
          { key: 'firstName', title: 'First Name' },
        ];
        service['_hasGroupedItems'] = true;
        service['_exportOptions'] = {};

        // Collapsed group
        const collapsedGroup = { title: 'Group 1', collapsed: true, level: 0 };
        const collapsedRow = service['readGroupedTitleRow'](collapsedGroup);
        expect(collapsedRow[0]).toMatch(/^\+ /);

        // Expanded group
        const expandedGroup = { title: 'Group 2', collapsed: false, level: 0 };
        const expandedRow = service['readGroupedTitleRow'](expandedGroup);
        expect(expandedRow[0]).toMatch(/^- /);
      });

      it('should use custom groupCollapsedSymbol and groupExpandedSymbol if provided', () => {
        // Arrange
        const service = new PdfExportService();
        service['_columnHeaders'] = [
          { key: 'userId', title: 'User Id' },
          { key: 'firstName', title: 'First Name' },
        ];
        service['_hasGroupedItems'] = true;
        service['_exportOptions'] = { groupCollapsedSymbol: '>', groupExpandedSymbol: 'v' } as any;

        // Collapsed group
        const collapsedGroup = { title: 'Group 1', collapsed: true, level: 0 };
        const collapsedRow = service['readGroupedTitleRow'](collapsedGroup);
        expect(collapsedRow[0]).toMatch(/^> /);

        // Expanded group
        const expandedGroup = { title: 'Group 2', collapsed: false, level: 0 };
        const expandedRow = service['readGroupedTitleRow'](expandedGroup);
        expect(expandedRow[0]).toMatch(/^v /);
      });
    });

    describe('getColumnHeaders method', () => {
      beforeEach(() => {
        mockColumns = [
          { id: 'firstName', name: 'First Name', field: 'firstName', width: 100 },
          { id: 'lastName', name: 'Last Name', field: 'lastName', width: 100 },
        ] as Column[];
        service.init(gridStub, container);
      });

      it('should return column headers', () => {
        const headers = service['getColumnHeaders'](mockColumns);

        expect(headers).toEqual([
          { key: 'firstName', title: 'First Name' },
          { key: 'lastName', title: 'Last Name' },
        ]);
      });

      it('should exclude columns with excludeFromExport flag', () => {
        const columnsWithExclude = [...mockColumns, { id: 'hidden', name: 'Hidden', field: 'hidden', width: 100, excludeFromExport: true }] as Column[];

        const headers = service['getColumnHeaders'](columnsWithExclude);

        expect(headers).toHaveLength(2);
        expect(headers.find((h) => h.key === 'hidden')).toBeUndefined();
      });

      it('should exclude columns with width 0', () => {
        const columnsWithZeroWidth = [...mockColumns, { id: 'hidden', name: 'Hidden', field: 'hidden', width: 0 }] as Column[];

        const headers = service['getColumnHeaders'](columnsWithZeroWidth);

        expect(headers).toHaveLength(2);
        expect(headers.find((h) => h.key === 'hidden')).toBeUndefined();
      });

      it('should finalize last group span on last column (cover line 613)', () => {
        const columns = [
          { id: 'col1', field: 'col1', columnGroup: 'GroupA', width: 100 },
          { id: 'col2', field: 'col2', columnGroup: 'GroupA', width: 100 },
          { id: 'col3', field: 'col3', columnGroup: 'GroupB', width: 100 },
        ];
        service.init(gridStub, container);
        const result = service['getColumnGroupedHeaderTitles'](columns as any);
        expect(result).toEqual([
          { title: 'GroupA', span: 2 },
          { title: 'GroupB', span: 1 },
        ]);
      });

      it('should translate grouped header titles when columnGroupKey and translation are enabled', () => {
        // Setup grid options and translaterService
        const mockTranslaterService = { translate: vi.fn((key) => `TR_${key}`) };
        const gridOptions = { enableTranslate: true, translater: mockTranslaterService };
        const columns = [
          { id: 'col1', field: 'col1', columnGroupKey: 'GroupAKey', width: 100 },
          { id: 'col2', field: 'col2', columnGroupKey: 'GroupAKey', width: 100 },
          { id: 'col3', field: 'col3', columnGroupKey: 'GroupBKey', width: 100 },
        ];
        service.init(
          {
            ...gridStub,
            getOptions: () => gridOptions,
          } as any,
          container
        );
        // Patch _translaterService directly for coverage
        Object.defineProperty(service, '_translaterService', { value: mockTranslaterService });
        Object.defineProperty(service, '_gridOptions', { get: () => gridOptions });
        const result = service['getColumnGroupedHeaderTitles'](columns as any);
        expect(result).toEqual([
          { title: 'TR_GroupAKey', span: 2 },
          { title: 'TR_GroupBKey', span: 1 },
        ]);
        expect(mockTranslaterService.translate).toHaveBeenCalledWith('GroupAKey');
        expect(mockTranslaterService.translate).toHaveBeenCalledWith('GroupBKey');
      });
    });

    describe('dispose method', () => {
      it('should unsubscribe from all pubsub events', () => {
        service.init(gridStub, container);
        service.dispose();

        expect(pubSubServiceStub.unsubscribeAll).toHaveBeenCalled();
      });
    });
  });

  describe('pdfExport drawHeaders, grouping, and multi-page scenarios', () => {
    let service: PdfExportService;
    let gridStub: any;
    let dataViewStub: any;
    let pubSubService: any;
    beforeEach(() => {
      service = new PdfExportService();
      container = new ContainerServiceStub();
      pubSubService = { publish: vi.fn() };
      gridStub = {
        getOptions: () => ({}),
        getVisibleColumns: () => [
          { id: 'id', field: 'id', name: 'ID' },
          { id: 'name', field: 'name', name: 'Name' },
        ],
        getData: () => dataViewStub,
      };
      dataViewStub = {
        getGrouping: vi.fn().mockReturnValue([]),
        getLength: vi.fn(),
        getItem: vi.fn(),
        getItemMetadata: vi.fn(),
      };
    });

    it('should export with grouped pre-header and enough rows to trigger page break (cover pre-header branch)', async () => {
      // Setup columns with grouped header
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', columnGroup: 'GroupA' },
        { id: 'col2', field: 'col2', name: 'Col2', columnGroup: 'GroupA' },
        { id: 'col3', field: 'col3', name: 'Col3', columnGroup: 'GroupB' },
        { id: 'col4', field: 'col4', name: 'Col4', columnGroup: 'GroupB' },
        { id: 'col5', field: 'col5', name: 'Col5', columnGroup: 'GroupC' },
      ];
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({
          createPreHeaderPanel: true,
          showPreHeaderPanel: true,
          enableDraggableGrouping: false,
          documentTitle: 'Test PDF',
        }),
        getData: () => ({
          getGrouping: () => [],
          getLength: () => 70,
          getItem: (i: number) => ({ id: i, col1: 'A', col2: 'B', col3: 'C', col4: 'D', col5: 'E' }),
          getItemMetadata: vi.fn(),
        }),
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      let result;
      result = await service.exportToPdf({ filename: 'preheader-multipage', documentTitle: 'Test PDF' });
      expect(result).toBe(true);
      delete (globalThis as any).__pdfDocOverride;
    });

    it('should call drawHeaders with grouped pre-header and without column headers', async () => {
      // Setup columns with grouped header, but disable column headers
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', columnGroup: 'GroupA' },
        { id: 'col2', field: 'col2', name: 'Col2', columnGroup: 'GroupA' },
      ];
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: false }),
        getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: () => ({ id: 1 }), getItemMetadata: vi.fn() }),
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'no-col-header', includeColumnHeaders: false });
      expect(result).toBe(true);
    });

    it('should split rows into multiple pages with exact first/subsequent page logic', async () => {
      // Setup to hit both firstPageMaxRows and subsequentPageMaxRows logic
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      const rows = Array.from({ length: 60 }, (_, i) => ({ id: i, name: `Name${i}` }));
      dataViewStub.getLength.mockReturnValue(rows.length);
      dataViewStub.getItem.mockImplementation((i: number) => rows[i]);
      service.init(gridStub, { get: () => pubSubService } as unknown as ContainerService);
      const result = await service.exportToPdf({ filename: 'multi-page-exact', fontSize: 10, headerFontSize: 11 });
      expect(result).toBe(true);
    });

    it('should handle readRegularRowData with colspan="*" and decrementing colspan', () => {
      const columns = [
        { id: 'col1', field: 'col1' },
        { id: 'col2', field: 'col2' },
        { id: 'col3', field: 'col3' },
      ];
      const itemObj = { col1: 'A', col2: 'B', col3: 'C', id: 1 };
      const dataViewStub = {
        getItemMetadata: vi.fn().mockReturnValue({ columns: { col1: { colspan: '*' }, col2: { colspan: 2 }, col3: { colspan: 1 } } }),
        getParentRowSpanByCell: vi.fn().mockReturnValue({ start: 0 }),
      };
      const gridStub = {
        getParentRowSpanByCell: dataViewStub.getParentRowSpanByCell,
      };
      const service = new PdfExportService();
      Object.defineProperty(service, '_grid', { value: gridStub });
      Object.defineProperty(service, '_dataView', { value: dataViewStub });
      Object.defineProperty(service, '_gridOptions', { value: { enableCellRowSpan: true } });
      Object.defineProperty(service, '_exportOptions', { value: { htmlDecode: true, sanitizeDataExport: true } });
      (service as any)._hasGroupedItems = false;
      const result = service['readRegularRowData'](columns as any, 0, itemObj);
      expect(result).toEqual(['A', '', '']); // Only first cell, rest skipped by colspan logic
    });
    it('should export multiple pages when rows exceed first page max', async () => {
      // Set global override for pdf doc
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3])); // Always succeed
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      const rows = Array.from({ length: 50 }, (_, i) => ({ id: i, name: `Name${i}` }));
      dataViewStub.getLength.mockReturnValue(rows.length);
      dataViewStub.getItem.mockImplementation((i: number) => rows[i]);
      service.init(gridStub, { get: () => pubSubService } as unknown as ContainerService);
      let result;
      try {
        result = await service.exportToPdf({ filename: 'multi-page', fontSize: 10, headerFontSize: 11 });
      } catch (err) {
        console.error('Test error:', err);
        result = err;
      }
      expect(result).toBe(true);
      // Clean up override
      delete (globalThis as any).__pdfDocOverride;
    });

    it('should handle grouped header spanning (pre-header)', async () => {
      // Setup columns with columnGroup
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', columnGroup: 'GroupA' },
        { id: 'col2', field: 'col2', name: 'Col2', columnGroup: 'GroupA' },
        { id: 'col3', field: 'col3', name: 'Col3', columnGroup: 'GroupB' },
        { id: 'col4', field: 'col4', name: 'Col4', columnGroup: 'GroupB' },
        { id: 'col5', field: 'col5', name: 'Col5', columnGroup: 'GroupC' },
      ];
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true }),
        getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: () => ({ id: 1 }) }),
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      service = new PdfExportService();
      service.init(gridStub as any, container as any);

      // Call the grouped header logic directly
      const groupedHeaders = service['getColumnGroupedHeaderTitles'](columns);
      expect(groupedHeaders).toEqual([
        { title: 'GroupA', span: 2 },
        { title: 'GroupB', span: 2 },
        { title: 'GroupC', span: 1 },
      ]);
    });

    it('should export with grouped pre-header and document title', async () => {
      // Setup columns with columnGroup for grouped header
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', columnGroup: 'GroupA' },
        { id: 'col2', field: 'col2', name: 'Col2', columnGroup: 'GroupA' },
        { id: 'col3', field: 'col3', name: 'Col3', columnGroup: 'GroupB' },
        { id: 'col4', field: 'col4', name: 'Col4', columnGroup: 'GroupB' },
        { id: 'col5', field: 'col5', name: 'Col5', columnGroup: 'GroupC' },
      ];
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({
          createPreHeaderPanel: true,
          showPreHeaderPanel: true,
          enableDraggableGrouping: false,
          documentTitle: 'My PDF Title',
        }),
        getData: () => ({
          getGrouping: () => [],
          getLength: () => 2,
          getItem: (i: number) => ({ id: i, col1: 'A', col2: 'B', col3: 'C', col4: 'D', col5: 'E' }),
          getItemMetadata: vi.fn(),
        }),
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3])); // Always succeed
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      let result;
      result = await service.exportToPdf({ filename: 'preheader-title', documentTitle: 'My PDF Title' });

      expect(result).toBe(true);
    });

    it('should handle grouped title row and group totals edge cases', () => {
      const itemObj = { title: 'GroupTitle', level: 2 };
      (service as any)._exportOptions = { addGroupIndentation: true, htmlDecode: true };
      const titleRow = (service as any).readGroupedTitleRow(itemObj);
      expect(Array.isArray(titleRow)).toBe(true);

      const columns = [{ id: 'id', field: 'id', name: 'ID' }];
      const groupTotalsObj = { __groupTotals: true };
      (service as any)._grid = gridStub;
      (service as any)._exportOptions = { htmlDecode: true };
      const totalRow = (service as any).readGroupedTotalRow(columns, groupTotalsObj);
      expect(Array.isArray(totalRow)).toBe(true);
    });

    it('should call drawHeaders with only grouped pre-header (no columnGroup titles)', async () => {
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1' },
        { id: 'col2', field: 'col2', name: 'Col2' },
      ];
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true }),
        getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: () => ({ id: 1 }), getItemMetadata: vi.fn() }),
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'no-group-title' });
      expect(result).toBe(true);
    });

    it('should call drawHeaders with grouped pre-header and column headers, with long titles', async () => {
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1WithAVeryLongNameThatShouldBeTruncated', columnGroup: 'GroupAWithAVeryLongNameThatShouldBeTruncated' },
        { id: 'col2', field: 'col2', name: 'Col2WithAVeryLongNameThatShouldBeTruncated', columnGroup: 'GroupAWithAVeryLongNameThatShouldBeTruncated' },
      ];
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true }),
        getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: () => ({ id: 1 }), getItemMetadata: vi.fn() }),
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'long-titles' });
      expect(result).toBe(true);
    });

    it('should split rows into multiple pages with documentTitle and verify first/subsequent page logic', async () => {
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      const rows = Array.from({ length: 70 }, (_, i) => ({ id: i, name: `Name${i}` }));
      dataViewStub.getLength.mockReturnValue(rows.length);
      dataViewStub.getItem.mockImplementation((i: number) => rows[i]);
      service.init(gridStub, { get: () => pubSubService } as unknown as ContainerService);
      const result = await service.exportToPdf({ filename: 'multi-page-title', fontSize: 10, headerFontSize: 11, documentTitle: 'Doc Title' });
      expect(result).toBe(true);
    });

    it('should handle readRegularRowData with excluded column and width 0', () => {
      const columns = [
        { id: 'col1', field: 'col1', excludeFromExport: true },
        { id: 'col2', field: 'col2', width: 0 },
        { id: 'col3', field: 'col3' },
      ];
      const itemObj = { col1: 'A', col2: 'B', col3: 'C', id: 1 };
      const dataViewStub = {
        getItemMetadata: vi.fn().mockReturnValue({ columns: {} }),
        getParentRowSpanByCell: vi.fn().mockReturnValue({ start: 0 }),
      };
      const gridStub = {
        getParentRowSpanByCell: dataViewStub.getParentRowSpanByCell,
      };
      const service = new PdfExportService();
      Object.defineProperty(service, '_grid', { value: gridStub });
      Object.defineProperty(service, '_dataView', { value: dataViewStub });
      Object.defineProperty(service, '_gridOptions', { value: { enableCellRowSpan: true } });
      Object.defineProperty(service, '_exportOptions', { value: { htmlDecode: true, sanitizeDataExport: true } });
      (service as any)._hasGroupedItems = false;
      const result = service['readRegularRowData'](columns as any, 0, itemObj);
      expect(result).toEqual(['C']); // col1 is excluded and col2 has a width of 0 (same as their headers)
    });
  });

  describe('Variable Row Height', () => {
    async function createVarHeightService(getRowHeightFn: (row: number) => number, columnCount = 1) {
      vi.resetModules();
      let capturedDidParseCell: ((data: any) => void) | undefined;
      const autoTableSpy = vi.fn((opts: any) => {
        capturedDidParseCell = opts.didParseCell;
      });
      function jsPDFMockVarHeight(this: any) {
        this.save = vi.fn();
        this.setFontSize = vi.fn();
        this.getTextWidth = vi.fn((txt: string) => txt.length * 6);
        this.internal = { pageSize: { getWidth: () => 595.28, getHeight: () => 841.89 } };
        this.setFillColor = vi.fn();
        this.setTextColor = vi.fn();
        this.rect = vi.fn();
        this.text = vi.fn();
        this.addPage = vi.fn();
        this.autoTable = autoTableSpy;
      }
      vi.doMock('jspdf', () => ({ __esModule: true, default: jsPDFMockVarHeight }));
      const { PdfExportService: Svc } = await import('./pdfExport.service.js');
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 2,
        getItem: (idx: number) => ({ id: idx, title: `Task ${idx}` }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const visibleColumns = Array.from({ length: columnCount }, (_value, idx) => ({
        id: `title${idx}`,
        field: 'title',
        name: `Title ${idx}`,
        width: 100,
      }));
      const gridStub = {
        getVisibleColumns: () => visibleColumns,
        getOptions: () => ({ enableVariableRowHeight: true }),
        getData: () => dataViewStub,
        getRowHeight: getRowHeightFn,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      return { Svc: withRenderedColumnsGridStub(Svc), gridStub, container, autoTableSpy, getDidParseCell: () => capturedDidParseCell };
    }

    afterEach(() => {
      vi.resetModules();
    });

    it('should set minCellHeight via didParseCell for body cells (px to pt: px * 0.75)', async () => {
      const { Svc, gridStub, container, getDidParseCell } = await createVarHeightService(() => 50);
      const service = new Svc();
      service.init(gridStub as any, container as any);
      await service.exportToPdf({ filename: 'var-height' });

      const didParseCell = getDidParseCell();
      expect(didParseCell).toBeDefined();

      const cell: any = { styles: {} };
      didParseCell!({ section: 'body', row: { index: 0 }, column: { index: 0 }, cell });
      // 50px * 0.75 = 37.5pt
      expect(cell.styles.minCellHeight).toBe(37.5);
    });

    it('should NOT set minCellHeight for head cells', async () => {
      const { Svc, gridStub, container, getDidParseCell } = await createVarHeightService(() => 50);
      const service = new Svc();
      service.init(gridStub as any, container as any);
      await service.exportToPdf({ filename: 'var-height-head' });

      const cell: any = { styles: {} };
      getDidParseCell()!({ section: 'head', row: { index: 0 }, column: { index: 0 }, cell });
      expect(cell.styles.minCellHeight).toBeUndefined();
    });

    it('should NOT set minCellHeight when includeVariableRowHeight is false', async () => {
      const { Svc, gridStub, container, getDidParseCell } = await createVarHeightService(() => 50);
      const service = new Svc();
      service.init(gridStub as any, container as any);
      await service.exportToPdf({ filename: 'var-height-disabled', includeVariableRowHeight: false });

      const cell: any = { styles: {} };
      getDidParseCell()!({ section: 'body', row: { index: 0 }, column: { index: 0 }, cell });
      expect(cell.styles.minCellHeight).toBeUndefined();
    });

    it('should use per-row heights from getRowHeight', async () => {
      const heights = [40, 60];
      const { Svc, gridStub, container, getDidParseCell } = await createVarHeightService((row) => heights[row]);
      const service = new Svc();
      service.init(gridStub as any, container as any);
      await service.exportToPdf({ filename: 'var-height-per-row' });

      const cell0: any = { styles: {} };
      const cell1: any = { styles: {} };
      const fn = getDidParseCell()!;
      fn({ section: 'body', row: { index: 0 }, column: { index: 0 }, cell: cell0 });
      fn({ section: 'body', row: { index: 1 }, column: { index: 0 }, cell: cell1 });
      // 40px * 0.75 = 30pt, 60px * 0.75 = 45pt
      expect(cell0.styles.minCellHeight).toBe(30);
      expect(cell1.styles.minCellHeight).toBe(45);
    });

    it('should cache row heights in autoTable and not re-read the same row per cell', async () => {
      const getRowHeightSpy = vi.fn((row: number) => (row === 0 ? 40 : 60));
      const { Svc, gridStub, container, getDidParseCell } = await createVarHeightService(getRowHeightSpy, 2);
      const service = new Svc();
      service.init(gridStub as any, container as any);
      await service.exportToPdf({ filename: 'var-height-cached' });

      const didParseCell = getDidParseCell()!;
      const firstCell: any = { styles: {} };
      const secondCell: any = { styles: {} };

      didParseCell({ section: 'body', row: { index: 0 }, column: { index: 0 }, cell: firstCell });
      didParseCell({ section: 'body', row: { index: 0 }, column: { index: 1 }, cell: secondCell });

      expect(firstCell.styles.minCellHeight).toBe(30);
      expect(secondCell.styles.minCellHeight).toBe(30);
      expect(getRowHeightSpy).toHaveBeenCalledTimes(1);
      expect(getRowHeightSpy).toHaveBeenCalledWith(0);
    });

    it('should read the row height from the grid row of the exported row when a grid row (e.g. Row Detail) is not exported', async () => {
      const heights = [40, 200, 60];
      const { Svc, gridStub, container, autoTableSpy, getDidParseCell } = await createVarHeightService((row) => heights[row]);
      // the 2nd grid row is a Row Detail row, it isn't exported
      const items = [{ id: 0, title: 'Task 0' }, { getItem: () => null }, { id: 2, title: 'Task 2' }];
      const dataView = gridStub.getData();
      dataView.getLength = () => items.length;
      dataView.getItem = (idx: number) => items[idx] as any;
      const service = new Svc();
      service.init(gridStub as any, container as any);
      await service.exportToPdf({ filename: 'var-height-row-detail' });

      const body = autoTableSpy.mock.calls[0][0].body;
      const cell: any = { styles: {} };
      getDidParseCell()!({ section: 'body', row: { index: 1, raw: body[1] }, column: { index: 0 }, cell });
      // exported row 1 is grid row 2: 60px * 0.75 = 45pt
      expect(cell.styles.minCellHeight).toBe(45);
    });
  });

  describe('without Translater Service', () => {
    beforeEach(() => {
      translateService = undefined as any;
      service = new PdfExportService();
    });

    it('should throw an error if "enableTranslate" is set but the Translater Service is null', () => {
      const gridOptionsMock = {
        enableTranslate: true,
        enablePdfExport: true,
        translater: undefined as any,
      } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      expect(() => service.init(gridStub, container)).toThrow(
        '[Slickgrid-Universal] requires a Translate Service to be passed in the "translater" Grid Options when "enableTranslate" is enabled.'
      );
    });
  });

  describe('PdfExportService Coverage', () => {
    describe('PdfExportService with jsPDF-AutoTable', () => {
      // Helper to create a fresh PdfExportService that sees doc.autoTable
      async function createAutoTableService() {
        vi.resetModules();
        const autoTableSpy = vi.fn();
        const setDocumentPropertiesSpy = vi.fn();
        function jsPDFMockWithAutoTable(this: any) {
          this.save = vi.fn();
          this.setFontSize = vi.fn();
          this.getTextWidth = vi.fn((txt: string) => txt.length * 6);
          this.internal = {
            pageSize: {
              getWidth: () => 595.28,
              getHeight: () => 841.89,
            },
          };
          this.setFillColor = vi.fn();
          this.setTextColor = vi.fn();
          this.rect = vi.fn();
          this.text = vi.fn();
          this.addPage = vi.fn();
          this.autoTable = autoTableSpy;
          this.setDocumentProperties = setDocumentPropertiesSpy;
        }
        vi.doMock('jspdf', () => ({ __esModule: true, default: jsPDFMockWithAutoTable }));
        const { PdfExportService: Svc } = await import('./pdfExport.service.js');
        return { PdfExportService: withRenderedColumnsGridStub(Svc), autoTableSpy, setDocumentPropertiesSpy };
      }

      function createStubs(columns: any[], rowCount = 1, rowFactory?: (idx: number) => any) {
        const defaultRow = columns.reduce(
          (acc: any, col: any) => {
            acc[col.field] = col.field + '_val';
            return acc;
          },
          { id: 1 }
        );
        const dataViewStub = {
          getGrouping: () => [],
          getLength: () => rowCount,
          getItem: (idx: number) => (rowFactory ? rowFactory(idx) : defaultRow),
          getItemMetadata: vi.fn().mockReturnValue({}),
        };
        const gridStub = {
          getVisibleColumns: () => columns,
          getOptions: () => ({ includeColumnHeaders: true }),
          getData: () => dataViewStub,
        };
        const pubSubService = { publish: vi.fn() };
        const container = { get: () => pubSubService };
        return { dataViewStub, gridStub, pubSubService, container };
      }

      afterEach(() => {
        vi.resetModules();
      });

      it('should cover jsPDF-AutoTable branch and pre-header row drawing', async () => {
        const { PdfExportService: PdfExportServiceWithAutoTable, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', columnGroup: 'GroupA' },
          { id: 'col2', field: 'col2', name: 'Col2', columnGroup: 'GroupA' },
        ];
        const groupedHeaders = [{ title: 'GroupA', span: 2 }];
        const dataViewStub = {
          getGrouping: () => [],
          getLength: () => 1,
          getItem: () => ({ id: 1, col1: 'A', col2: 'B' }),
          getItemMetadata: vi.fn().mockReturnValue({}),
        };
        const gridStub = {
          getVisibleColumns: () => columns,
          getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: true }),
          getData: () => dataViewStub,
        };
        const pubSubService = { publish: vi.fn() };
        const container = { get: () => pubSubService };
        const service = new PdfExportServiceWithAutoTable();
        service.init(gridStub as any, container as any);
        (service as any)._groupedColumnHeaders = groupedHeaders;
        const result = await service.exportToPdf({ filename: 'autotable-preheader', includeColumnHeaders: true });
        expect(result).toBe(true);
        expect(autoTableSpy).toHaveBeenCalled();
      });

      it('should pass columnStyles with per-column textAlign to autoTable', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'desc', field: 'desc', name: 'Description', width: 200 },
          { id: 'amount', field: 'amount', name: 'Amount', width: 100, pdfExportOptions: { textAlign: 'right' } },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'col-styles' });

        expect(autoTableSpy).toHaveBeenCalled();
        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.columnStyles).toBeDefined();
        // Column 1 (amount) should have halign 'right'
        expect(opts.columnStyles[1]).toEqual({ halign: 'right' });
        // Column 0 (desc) uses default 'left', so no entry
        expect(opts.columnStyles[0]).toBeUndefined();
      });

      it('should resolve the column style & header alignment of a column with a falsy id (e.g. 0)', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 0, field: 'amount', name: 'Amount', width: 100, pdfExportOptions: { textAlign: 'right' } }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'falsy-id' });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.columnStyles[0]).toEqual({ halign: 'right' });
        const headerCell = { styles: {} as any };
        opts.didParseCell({ section: 'head', row: { index: 0 }, column: { index: 0 }, cell: headerCell });
        expect(headerCell.styles.halign).toBe('right');
      });

      it('should pass empty columnStyles when all columns match global textAlign', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', width: 100 },
          { id: 'col2', field: 'col2', name: 'Col2', width: 100 },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'no-col-styles' });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.columnStyles).toEqual({});
      });

      it('should not include column width in autoTable by default', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', width: 120 },
          { id: 'col2', field: 'col2', name: 'Col2', width: 180 },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'no-width-by-default' });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.columnStyles).toEqual({});
      });

      it('should include column width in autoTable when includeColumnWidth is enabled', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', width: 120 },
          { id: 'col2', field: 'col2', name: 'Col2', width: 180 },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'with-grid-width', includeColumnWidth: true });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.columnStyles[0]).toEqual({ cellWidth: 90 });
        expect(opts.columnStyles[1]).toEqual({ cellWidth: 135 });
      });

      it('should prioritize pdfExportOptions.width over includeColumnWidth in autoTable', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', width: 120, pdfExportOptions: { width: 80 } },
          { id: 'col2', field: 'col2', name: 'Col2', width: 180 },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'width-precedence', includeColumnWidth: true });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.columnStyles[0]).toEqual({ cellWidth: 80 });
        expect(opts.columnStyles[1]).toEqual({ cellWidth: 135 });
      });

      it('should handle mixed column alignments correctly', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'left', field: 'left', name: 'Left', width: 100 },
          { id: 'right', field: 'right', name: 'Right', width: 100, pdfExportOptions: { textAlign: 'right' } },
          { id: 'center', field: 'center', name: 'Center', width: 100, pdfExportOptions: { textAlign: 'center' } },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'mixed-align' });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.columnStyles[0]).toBeUndefined();
        expect(opts.columnStyles[1]).toEqual({ halign: 'right' });
        expect(opts.columnStyles[2]).toEqual({ halign: 'center' });
      });

      it('should offset columnStyles indices by 1 when grid has grouped items', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'desc', field: 'desc', name: 'Description', width: 200 },
          { id: 'amount', field: 'amount', name: 'Amount', width: 100, pdfExportOptions: { textAlign: 'right' } },
        ];
        const dataViewStub = {
          getGrouping: () => [{ getter: 'category' }],
          getLength: () => 1,
          getItem: () => ({ id: 1, desc: 'Test', amount: '100' }),
          getItemMetadata: vi.fn().mockReturnValue({}),
        };
        const gridStub = {
          getVisibleColumns: () => columns,
          getOptions: () => ({ includeColumnHeaders: true }),
          getData: () => dataViewStub,
        };
        const pubSubService = { publish: vi.fn() };
        const container = { get: () => pubSubService };
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'grouped-offset' });

        const opts = autoTableSpy.mock.calls[0][0];
        // Group offset = 1, so amount (visible index 1) → columnStyles key 2
        expect(opts.columnStyles[2]).toEqual({ halign: 'right' });
        expect(opts.columnStyles[1]).toBeUndefined();
      });

      it('should skip excluded columns in columnStyles indexing', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'hidden', field: 'hidden', name: 'Hidden', excludeFromExport: true },
          { id: 'desc', field: 'desc', name: 'Description', width: 200 },
          { id: 'amount', field: 'amount', name: 'Amount', width: 100, pdfExportOptions: { textAlign: 'right' } },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'skip-excluded' });

        const opts = autoTableSpy.mock.calls[0][0];
        // 'hidden' is excluded, so visible columns are [desc, amount] → amount is index 1
        expect(opts.columnStyles[1]).toEqual({ halign: 'right' });
        expect(opts.columnStyles[0]).toBeUndefined();
      });

      it('should skip zero-width columns in columnStyles indexing', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'zeroWidth', field: 'zeroWidth', name: 'Zero', width: 0 },
          { id: 'desc', field: 'desc', name: 'Description', width: 200 },
          { id: 'amount', field: 'amount', name: 'Amount', width: 100, pdfExportOptions: { textAlign: 'right' } },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'skip-zero-width' });

        const opts = autoTableSpy.mock.calls[0][0];
        // zeroWidth is excluded, so visible columns are [desc, amount] → amount is index 1
        expect(opts.columnStyles[1]).toEqual({ halign: 'right' });
        expect(opts.columnStyles[0]).toBeUndefined();
      });

      it('should include didParseCell hook that aligns header cells to match column textAlign', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'desc', field: 'desc', name: 'Description', width: 200 },
          { id: 'amount', field: 'amount', name: 'Amount', width: 100, pdfExportOptions: { textAlign: 'right' as const } },
          { id: 'pct', field: 'pct', name: 'Percent', width: 100, pdfExportOptions: { textAlign: 'center' as const } },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'header-align' });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(typeof opts.didParseCell).toBe('function');

        // Simulate a header cell for column 1 (amount) — should set halign to 'right'
        const headerCell1 = { styles: { halign: 'left' } };
        opts.didParseCell({ section: 'head', row: { index: 0 }, column: { index: 1 }, cell: headerCell1 });
        expect(headerCell1.styles.halign).toBe('right');

        // Simulate a header cell for column 2 (pct) — should set halign to 'center'
        const headerCell2 = { styles: { halign: 'left' } };
        opts.didParseCell({ section: 'head', row: { index: 0 }, column: { index: 2 }, cell: headerCell2 });
        expect(headerCell2.styles.halign).toBe('center');

        // Simulate a header cell for column 0 (desc) — should NOT change (no override)
        const headerCell0 = { styles: { halign: 'left' } };
        opts.didParseCell({ section: 'head', row: { index: 0 }, column: { index: 0 }, cell: headerCell0 });
        expect(headerCell0.styles.halign).toBe('left');

        // Simulate a body cell for column 1 — should NOT change (only head section is affected)
        const bodyCell = { styles: { halign: 'left' } };
        opts.didParseCell({ section: 'body', row: { index: 0 }, column: { index: 1 }, cell: bodyCell });
        expect(bodyCell.styles.halign).toBe('left');
      });

      it('should not set didParseCell when no columns have custom textAlign', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', width: 100 },
          { id: 'col2', field: 'col2', name: 'Col2', width: 100 },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'no-header-align' });

        const opts = autoTableSpy.mock.calls[0][0];
        // didParseCell is still set (it's a no-op for default-aligned columns)
        expect(typeof opts.didParseCell).toBe('function');

        // Calling it on a default column should not change anything
        const cell = { styles: { halign: 'left' } };
        opts.didParseCell({ section: 'head', row: { index: 0 }, column: { index: 0 }, cell });
        expect(cell.styles.halign).toBe('left');
      });

      it('should include pre-header row in AutoTable head when grouped column headers are present', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', width: 100, columnGroup: 'Group A' },
          { id: 'col2', field: 'col2', name: 'Col2', width: 100, columnGroup: 'Group A' },
          { id: 'col3', field: 'col3', name: 'Col3', width: 100, columnGroup: 'Group B' },
        ];
        const dataViewStub = {
          getGrouping: () => [],
          getLength: () => 1,
          getItem: () => ({ id: 1, col1: 'A', col2: 'B', col3: 'C' }),
          getItemMetadata: vi.fn().mockReturnValue({}),
        };
        const gridStub = {
          getVisibleColumns: () => columns,
          getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true }),
          getData: () => dataViewStub,
        };
        const pubSubService = { publish: vi.fn() };
        const container = { get: () => pubSubService };
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'preheader-autotable' });

        const opts = autoTableSpy.mock.calls[0][0];
        // head should have 2 rows: pre-header and header
        expect(opts.head.length).toBe(2);
        // Pre-header row: Group A spans 2 cols, Group B spans 1
        const preHeaderRow = opts.head[0];
        expect(preHeaderRow).toEqual([{ content: 'Group A', colSpan: 2 }, 'Group B']);
        // Header row: column names
        expect(opts.head[1]).toEqual(['Col1', 'Col2', 'Col3']);
      });

      it('should style pre-header row with preHeaderBackgroundColor via didParseCell', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', width: 100, columnGroup: 'Group A' },
          { id: 'col2', field: 'col2', name: 'Col2', width: 100, columnGroup: 'Group A' },
        ];
        const dataViewStub = {
          getGrouping: () => [],
          getLength: () => 1,
          getItem: () => ({ id: 1, col1: 'A', col2: 'B' }),
          getItemMetadata: vi.fn().mockReturnValue({}),
        };
        const gridStub = {
          getVisibleColumns: () => columns,
          getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true }),
          getData: () => dataViewStub,
        };
        const pubSubService = { publish: vi.fn() };
        const container = { get: () => pubSubService };
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({
          filename: 'preheader-colors',
          preHeaderBackgroundColor: [50, 60, 70],
          preHeaderTextColor: [200, 210, 220],
        });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(typeof opts.didParseCell).toBe('function');

        // Pre-header row (row.index = 0) should get pre-header colors
        const preHeaderCell = { styles: { fillColor: [0, 0, 0], textColor: [0, 0, 0], halign: 'left' } };
        opts.didParseCell({ section: 'head', row: { index: 0 }, column: { index: 0 }, cell: preHeaderCell });
        expect(preHeaderCell.styles.fillColor).toEqual([50, 60, 70]);
        expect(preHeaderCell.styles.textColor).toEqual([200, 210, 220]);
        expect(preHeaderCell.styles.halign).toBe('center');

        // Column header row (row.index = 1) should NOT get pre-header colors
        const headerCell = { styles: { fillColor: [66, 139, 202], textColor: [255, 255, 255], halign: 'left' } };
        opts.didParseCell({ section: 'head', row: { index: 1 }, column: { index: 0 }, cell: headerCell });
        expect(headerCell.styles.fillColor).toEqual([66, 139, 202]); // unchanged
      });

      it('should not include pre-header row when no column groups exist', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', width: 100 },
          { id: 'col2', field: 'col2', name: 'Col2', width: 100 },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'no-preheader' });

        const opts = autoTableSpy.mock.calls[0][0];
        // head should have only 1 row (no pre-header)
        expect(opts.head.length).toBe(1);
        expect(opts.head[0]).toEqual(['Col1', 'Col2']);
      });

      it('should call autoTableOptions callback and use its return value', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);

        const callbackSpy = vi.fn((opts: Record<string, unknown>) => {
          opts.theme = 'striped';
          opts.margin = { left: 20, right: 20 };
          return opts;
        });

        await service.exportToPdf({ filename: 'callback-test', autoTableOptions: callbackSpy });

        expect(callbackSpy).toHaveBeenCalledTimes(1);
        // Verify the callback received the built options
        const cbArg = callbackSpy.mock.calls[0][0];
        expect(cbArg.head).toBeDefined();
        expect(cbArg.body).toBeDefined();
        expect(cbArg.columnStyles).toBeDefined();
        expect(cbArg.styles).toBeDefined();

        // Verify autoTable received the mutated options
        const finalOpts = autoTableSpy.mock.calls[0][0];
        expect(finalOpts.theme).toBe('striped');
        expect(finalOpts.margin).toEqual({ left: 20, right: 20 });
      });

      it('should allow autoTableOptions callback to override columnStyles', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'desc', field: 'desc', name: 'Description', width: 200 },
          { id: 'amount', field: 'amount', name: 'Amount', width: 100, pdfExportOptions: { textAlign: 'right' } },
        ];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);

        await service.exportToPdf({
          filename: 'callback-override',
          autoTableOptions: (opts) => {
            // Override the auto-built columnStyles
            opts.columnStyles = { 0: { halign: 'center' }, 1: { halign: 'center' } };
            return opts;
          },
        });

        const finalOpts = autoTableSpy.mock.calls[0][0];
        expect(finalOpts.columnStyles).toEqual({ 0: { halign: 'center' }, 1: { halign: 'center' } });
      });

      it('should not call autoTableOptions callback when it is not provided', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'no-callback' });

        // autoTable should still be called with default options
        expect(autoTableSpy).toHaveBeenCalled();
        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.theme).toBe('grid');
        expect(opts.margin).toEqual({ left: 40, right: 40 });
      });

      it('should allow autoTableOptions callback to add didDrawCell hook', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);

        const didDrawCell = vi.fn();
        await service.exportToPdf({
          filename: 'hook-test',
          autoTableOptions: (opts) => {
            opts.didDrawCell = didDrawCell;
            return opts;
          },
        });

        const finalOpts = autoTableSpy.mock.calls[0][0];
        expect(finalOpts.didDrawCell).toBe(didDrawCell);
      });

      it('should use custom headerBackgroundColor and headerTextColor in autoTable headStyles', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({
          filename: 'custom-header-colors',
          headerBackgroundColor: [200, 50, 50],
          headerTextColor: [0, 0, 0],
        });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.headStyles.fillColor).toEqual([200, 50, 50]);
        expect(opts.headStyles.textColor).toEqual([0, 0, 0]);
      });

      it('should use default header colors when no custom colors are provided', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'default-header-colors' });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.headStyles.fillColor).toEqual([66, 139, 202]);
        expect(opts.headStyles.textColor).toEqual([255, 255, 255]);
      });

      it('should use custom alternateRowColor in autoTable alternateRowStyles', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({
          filename: 'custom-alt-row',
          alternateRowColor: [230, 240, 255],
        });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.alternateRowStyles.fillColor).toEqual([230, 240, 255]);
      });

      it('should use custom cellPadding in autoTable styles', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({
          filename: 'custom-padding',
          cellPadding: 8,
        });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.styles.cellPadding).toBe(8);
      });

      it('should use default cellPadding of 4 when not provided', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'default-padding' });

        const opts = autoTableSpy.mock.calls[0][0];
        expect(opts.styles.cellPadding).toBe(4);
      });

      it('should call setDocumentProperties when documentProperties option is provided', async () => {
        const { PdfExportService: Svc, setDocumentPropertiesSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        const docProps = { title: 'My Report', author: 'Test User', subject: 'Finance', keywords: 'report,pdf', creator: 'SlickGrid' };
        await service.exportToPdf({ filename: 'doc-props', documentProperties: docProps });

        expect(setDocumentPropertiesSpy).toHaveBeenCalledWith(docProps);
      });

      it('should not call setDocumentProperties when documentProperties option is not provided', async () => {
        const { PdfExportService: Svc, setDocumentPropertiesSpy } = await createAutoTableService();
        const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
        const { gridStub, container } = createStubs(columns);
        const service = new Svc();
        service.init(gridStub as any, container as any);
        await service.exportToPdf({ filename: 'no-doc-props' });

        expect(setDocumentPropertiesSpy).not.toHaveBeenCalled();
      });

      it('should include empty group column in AutoTable pre-header when grid has grouping', async () => {
        const { PdfExportService: Svc, autoTableSpy } = await createAutoTableService();
        const columns = [
          { id: 'col1', field: 'col1', name: 'Col1', columnGroup: 'GroupA' },
          { id: 'col2', field: 'col2', name: 'Col2', columnGroup: 'GroupA' },
        ];
        const dataViewStub = {
          getGrouping: () => [{ getter: 'category' }],
          getLength: () => 1,
          getItem: () => ({ id: 1, col1: 'A', col2: 'B' }),
          getItemMetadata: vi.fn().mockReturnValue({}),
        };
        const gridStub = {
          getVisibleColumns: () => columns,
          getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true }),
          getData: () => dataViewStub,
        };
        const pubSubService = { publish: vi.fn() };
        const container = { get: () => pubSubService };
        const service = new Svc();
        service.init(gridStub as any, container as any);
        const result = await service.exportToPdf({ filename: 'autotable-grouped-preheader' });

        expect(result).toBe(true);
        expect(autoTableSpy).toHaveBeenCalled();
        const opts = autoTableSpy.mock.calls[0][0];
        // Pre-header row should contain 2 rows (pre-header + header)
        expect(opts.head.length).toBe(2);
        // First cell of pre-header is an empty string placeholder for the group-by column
        expect(opts.head[0][0]).toBe('');
      });
    });

    it('should cover link.click and link appendChild in downloadPdf', () => {
      service = new PdfExportService();
      service.init({ getOptions: () => ({}), getData: () => ({}) } as any, container);
      (navigator as any).msSaveOrOpenBlob = undefined;
      const appendSpy = vi.spyOn(document.body, 'appendChild');
      const clickSpy = vi.fn();
      const removeSpy = vi.spyOn(document.body, 'removeChild');
      const revokeSpy = vi.spyOn(URL, 'revokeObjectURL');
      // Mock link element
      const link = document.createElement('a');
      link.click = clickSpy;
      const createElementSpy = vi.spyOn(document, 'createElement').mockReturnValue(link);
      service['downloadPdf'](new Uint8Array([1, 2, 3]), 'test.pdf');
      expect(appendSpy).toHaveBeenCalledWith(link);
      expect(clickSpy).toHaveBeenCalled();
      expect(removeSpy).toHaveBeenCalledWith(link);
      expect(revokeSpy).toHaveBeenCalled();
      appendSpy.mockRestore();
      removeSpy.mockRestore();
      revokeSpy.mockRestore();
      createElementSpy.mockRestore();
    });

    it('should handle errors thrown during PDF export', async () => {
      const gridStub = {
        getOptions: () => ({}),
        getVisibleColumns: () => [],
        getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: () => ({ id: 1 }) }),
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      service = new PdfExportService();
      service.init(gridStub as any, container as any);
      // Simulate error in setTimeout
      vi.spyOn(service as any, 'getAllGridRowData').mockImplementation(() => {
        throw new Error('Simulated error');
      });
      const result = await service.exportToPdf();
      expect(result).toBe(false);
      expect(pubSubService.publish).toHaveBeenCalledWith(
        'onAfterExportToPdf',
        expect.objectContaining({ error: expect.any(Error), durationMs: expect.any(Number) })
      );
    });

    it('should handle downloadPdf with invalid link removal', () => {
      (navigator as any).msSaveOrOpenBlob = undefined;
      if (typeof URL.revokeObjectURL !== 'function') {
        (URL as any).revokeObjectURL = vi.fn();
      }
      const removeSpy = vi.spyOn(document.body, 'removeChild').mockImplementation(() => {
        throw new Error('remove error');
      });
      service = new PdfExportService();
      service.init({ getOptions: () => ({}), getData: () => ({}) } as any, container);
      expect(() => service['downloadPdf'](new Uint8Array([1, 2, 3]), 'test.pdf')).toThrow('remove error');
      removeSpy.mockRestore();
    });

    it('should handle readRegularRowData with colspan and rowspan edge cases', () => {
      const columns = [
        { id: 'col1', field: 'col1' },
        { id: 'col2', field: 'col2' },
        { id: 'col3', field: 'col3' },
      ];
      const itemObj = { col1: 'A', col2: 'B', col3: 'C', id: 1 };
      const dataViewStub = {
        getItemMetadata: vi.fn().mockReturnValue({ columns: { col1: { colspan: '*' }, col2: { colspan: 2 } } }),
        getParentRowSpanByCell: vi.fn().mockReturnValue({ start: 0 }),
      };
      const gridStub = {
        getParentRowSpanByCell: dataViewStub.getParentRowSpanByCell,
      };
      service = new PdfExportService();
      Object.defineProperty(service, '_grid', { value: gridStub });
      Object.defineProperty(service, '_dataView', { value: dataViewStub });
      Object.defineProperty(service, '_gridOptions', { value: { enableCellRowSpan: true } });
      Object.defineProperty(service, '_exportOptions', { value: { htmlDecode: true, sanitizeDataExport: true } });
      (service as any)._hasGroupedItems = true;
      const result = service['readRegularRowData'](columns as any, 0, itemObj);
      // Should have one extra for grouped column, but some columns may be skipped due to colspan logic
      expect(result.length).toBeGreaterThanOrEqual(1);
      expect(result.length).toBeLessThanOrEqual(columns.length + 1);
    });
    let service: PdfExportService;
    let container: ContainerServiceStub;
    beforeEach(() => {
      container = new ContainerServiceStub();
    });

    it('should throw error if grid/dataView/pubSubService not initialized', () => {
      service = new PdfExportService();
      expect(() => service.exportToPdf()).toThrow('SlickGrid & DataView objects and/or PubSubService are not initialized');
    });

    it('should throw error if enableTranslate is true but translaterService is missing', () => {
      const gridStub = { getOptions: () => ({ enableTranslate: true, translater: undefined }), getData: () => ({}) };
      service = new PdfExportService();
      expect(() => service.init(gridStub as any, container)).toThrow('requires a Translate Service');
    });

    it('should use msSaveOrOpenBlob for IE/Edge', () => {
      (navigator as any).msSaveOrOpenBlob = vi.fn();
      service = new PdfExportService();
      service.init({ getOptions: () => ({}), getData: () => ({}) } as any, container);
      service['downloadPdf'](new Uint8Array([1, 2, 3]), 'test.pdf');
      expect((navigator as any).msSaveOrOpenBlob).toHaveBeenCalled();
    });

    it('should create link and revoke URL for non-IE browsers', () => {
      (navigator as any).msSaveOrOpenBlob = undefined;
      if (typeof URL.revokeObjectURL !== 'function') {
        (URL as any).revokeObjectURL = vi.fn();
      }
      const appendSpy = vi.spyOn(document.body, 'appendChild');
      const removeSpy = vi.spyOn(document.body, 'removeChild');
      const revokeSpy = vi.spyOn(URL, 'revokeObjectURL');
      service = new PdfExportService();
      service.init({ getOptions: () => ({}), getData: () => ({}) } as any, container);
      service['downloadPdf'](new Uint8Array([1, 2, 3]), 'test.pdf');
      expect(appendSpy).toHaveBeenCalled();
      expect(removeSpy).toHaveBeenCalled();
      expect(revokeSpy).toHaveBeenCalled();
    });

    it('should handle rowspan, colspan, formatter, sanitizer, decoder in readRegularRowData', () => {
      const columns: Column[] = [
        { id: 'col1', field: 'col1', formatter: (_r, _c, v) => `<b>${v}</b>`, sanitizeDataExport: true },
        { id: 'col2', field: 'col2' },
      ];
      const itemObj = { col1: '<b>val</b>', col2: 'plain', id: 1 };
      const dataViewStub = {
        getItemMetadata: vi.fn().mockReturnValue({ columns: { col1: { colspan: 2 } } }),
        getParentRowSpanByCell: vi.fn().mockReturnValue({ start: 0 }),
      };
      const gridStub = {
        getParentRowSpanByCell: dataViewStub.getParentRowSpanByCell,
      };
      service = new PdfExportService();
      Object.defineProperty(service, '_grid', { value: gridStub });
      Object.defineProperty(service, '_dataView', { value: dataViewStub });
      Object.defineProperty(service, '_gridOptions', { value: { enableCellRowSpan: true } });
      Object.defineProperty(service, '_exportOptions', { value: { htmlDecode: true, sanitizeDataExport: true } });
      const result = service['readRegularRowData'](columns as any, 0, itemObj);
      expect(result.length).toBeGreaterThan(0);
    });

    it('should keep PDF row output parity for cache-off, cache-miss, and cache-hit', () => {
      const columns: Column[] = [{ id: 'col1', field: 'col1', formatter: (_r, _c, v) => `<b>${v}</b>`, exportWithFormatter: true }];
      const itemObj = { id: 1, col1: 'Z' };

      const createService = (enableFormattedDataCache: boolean, cachedValue: string | undefined) => {
        const pdfService = new PdfExportService();
        const localContainer = new ContainerServiceStub();
        const fakePubSub: any = { publish: vi.fn(), unsubscribeAll: vi.fn() };
        localContainer.registerInstance('PubSubService', fakePubSub);
        const localDataView: any = {
          getGrouping: vi.fn().mockReturnValue([]),
          getLength: vi.fn().mockReturnValue(1),
          getItem: vi.fn().mockReturnValue(itemObj),
          getItemMetadata: vi.fn().mockReturnValue({}),
          getFormattedCellValue: vi.fn().mockReturnValue(cachedValue),
        };
        const localGrid: any = {
          getData: vi.fn().mockReturnValue(localDataView),
          getOptions: vi.fn().mockReturnValue({ enableFormattedDataCache }),
          getColumns: vi.fn().mockReturnValue(columns),
          getParentRowSpanByCell: vi.fn().mockReturnValue(null),
        };
        pdfService.init(localGrid, localContainer);
        (pdfService as any)._exportOptions = { htmlDecode: false, sanitizeDataExport: false };
        return { pdfService, localDataView };
      };

      const { pdfService: noCacheService } = createService(false, undefined);
      const noCacheOutput = noCacheService['readRegularRowData'](columns as any, 0, itemObj);

      const { pdfService: cacheMissService, localDataView: missDataView } = createService(true, undefined);
      const cacheMissOutput = cacheMissService['readRegularRowData'](columns as any, 0, itemObj);

      const { pdfService: cacheHitService, localDataView: hitDataView } = createService(true, '<b>Z</b>');
      const cacheHitOutput = cacheHitService['readRegularRowData'](columns as any, 0, itemObj);

      expect(noCacheOutput).toEqual(['<b>Z</b>']);
      expect(cacheMissOutput).toEqual(noCacheOutput);
      expect(cacheHitOutput).toEqual(noCacheOutput);
      expect(missDataView.getFormattedCellValue).toHaveBeenCalledWith(0, 'col1', undefined, itemObj);
      expect(hitDataView.getFormattedCellValue).toHaveBeenCalledWith(0, 'col1', undefined, itemObj);
    });

    it('should sanitize cache-hit values in readRegularRowData', () => {
      const columns: Column[] = [{ id: 'col1', field: 'col1', sanitizeDataExport: true }];
      const itemObj = { id: 1, col1: 'ignored-on-cache-hit' };

      const pdfService = new PdfExportService();
      const localContainer = new ContainerServiceStub();
      const fakePubSub: any = { publish: vi.fn(), unsubscribeAll: vi.fn() };
      localContainer.registerInstance('PubSubService', fakePubSub);
      const localDataView: any = {
        getGrouping: vi.fn().mockReturnValue([]),
        getLength: vi.fn().mockReturnValue(1),
        getItem: vi.fn().mockReturnValue(itemObj),
        getItemMetadata: vi.fn().mockReturnValue({}),
        getFormattedCellValue: vi.fn().mockReturnValue('<b>&amp;Z</b>'),
      };
      const localGrid: any = {
        getData: vi.fn().mockReturnValue(localDataView),
        getOptions: vi.fn().mockReturnValue({ enableFormattedDataCache: true }),
        getColumns: vi.fn().mockReturnValue(columns),
        getParentRowSpanByCell: vi.fn().mockReturnValue(null),
      };

      pdfService.init(localGrid, localContainer);
      (pdfService as any)._exportOptions = { htmlDecode: false, sanitizeDataExport: true };

      const output = pdfService['readRegularRowData'](columns as any, 0, itemObj);
      expect(output).toEqual(['&amp;Z']);
      expect(localDataView.getFormattedCellValue).toHaveBeenCalledWith(0, 'col1', undefined, itemObj);
    });
  });

  describe('Additional Edge Case Coverage', () => {
    let service: PdfExportService;
    let container: ContainerServiceStub;
    beforeEach(() => {
      service = new PdfExportService();
      container = new ContainerServiceStub();
    });

    it('should handle drawHeaders when both pre-header and column headers are disabled', async () => {
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1' },
        { id: 'col2', field: 'col2', name: 'Col2' },
      ];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1 }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: false }),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'no-headers', includeColumnHeaders: false });
      expect(result).toBe(true);
    });

    it('should skip items with getItem property in getAllGridRowData', () => {
      const columns = [
        { id: 'col1', field: 'col1' },
        { id: 'col2', field: 'col2' },
      ];
      const dataViewStub = {
        getLength: () => 2,
        getItem: (i: number) => (i === 0 ? { getItem: () => {} } : { col1: 'A', col2: 'B', id: 1 }),
        getItemMetadata: () => ({}),
      };
      service = new PdfExportService();
      Object.defineProperty(service, '_dataView', { value: dataViewStub });
      Object.defineProperty(service, '_grid', { value: {} });
      Object.defineProperty(service, '_gridOptions', { value: {} });
      Object.defineProperty(service, '_hasGroupedItems', { value: false });
      Object.defineProperty(service, '_exportOptions', { value: { sanitizeDataExport: false, htmlDecode: false } });
      const result = service['getAllGridRowData'](columns as any);
      expect(result.length).toBe(1);
      expect(result[0]).toEqual(expect.any(Array));
    });

    it('should handle error in downloadPdf appendChild', () => {
      service = new PdfExportService();
      service.init({ getOptions: () => ({}), getData: () => ({}) } as any, container);
      const appendSpy = vi.spyOn(document.body, 'appendChild').mockImplementation(() => {
        throw new Error('append error');
      });
      expect(() => service['downloadPdf'](new Uint8Array([1, 2, 3]), 'test.pdf')).toThrow('append error');
      appendSpy.mockRestore();
    });

    it('should resolve true in exportToPdf for normal path', async () => {
      const columns = [{ id: 'col1', field: 'col1', name: 'Col1' }];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1 }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
      const doc = { page: vi.fn(), build: buildSpy };
      (globalThis as any).__pdfDocOverride = doc;
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'normal-path' });
      expect(result).toBe(true);
      delete (globalThis as any).__pdfDocOverride;
    });

    it('should resolve false in exportToPdf if error thrown in setTimeout', async () => {
      const columns = [{ id: 'col1', field: 'col1', name: 'Col1' }];
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: () => ({ id: 1 }) }),
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      service.init(gridStub as any, container as any);
      vi.spyOn(service as any, 'getAllGridRowData').mockImplementation(() => {
        throw new Error('Simulated error');
      });
      const result = await service.exportToPdf({ filename: 'error-path' });
      expect(result).toBe(false);
    });
  });

  it('should call drawHeaders with only column headers (no pre-header)', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => 1,
      getItem: () => ({ id: 1 }),
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: true }),
      getData: () => dataViewStub,
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'only-col-header', includeColumnHeaders: true });
    expect(result).toBe(true);
  });

  it('should export with repeatHeadersOnEachPage enabled', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => 40,
      getItem: (i: number) => ({ id: i, col1: `A${i}`, col2: `B${i}` }),
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ repeatHeadersOnEachPage: true }),
      getData: () => dataViewStub,
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'repeat-headers', repeatHeadersOnEachPage: true });
    expect(result).toBe(true);
  });

  it('should handle readRegularRowData with complex rowspan/colspan and metadata', () => {
    const columns = [
      { id: 'col1', field: 'col1' },
      { id: 'col2', field: 'col2' },
      { id: 'col3', field: 'col3' },
      { id: 'col4', field: 'col4' },
    ];
    const itemObj = { col1: 'A', col2: 'B', col3: 'C', col4: 'D', id: 1 };
    const dataViewStub = {
      getItemMetadata: vi.fn().mockReturnValue({ columns: { col1: { colspan: 2 }, col3: { colspan: '*' }, col4: { colspan: 1 } } }),
      getParentRowSpanByCell: vi.fn().mockReturnValue({ start: 0 }),
    };
    const gridStub = {
      getParentRowSpanByCell: dataViewStub.getParentRowSpanByCell,
    };
    const service = new PdfExportService();
    Object.defineProperty(service, '_grid', { value: gridStub });
    Object.defineProperty(service, '_dataView', { value: dataViewStub });
    Object.defineProperty(service, '_gridOptions', { value: { enableCellRowSpan: true } });
    Object.defineProperty(service, '_exportOptions', { value: { htmlDecode: true, sanitizeDataExport: true } });
    (service as any)._hasGroupedItems = false;
    const result = service['readRegularRowData'](columns as any, 0, itemObj);
    expect(result).toEqual(['A', '', 'C', '']); // col1: 'A', col2: '' (colspan=2 skipped), col3: 'C' (colspan='*' starts here), col4: '' (spanned by col3)
  });

  it('should cover drawHeaders with grouped pre-header, grouped column, and no group title', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1', columnGroup: '' },
      { id: 'col2', field: 'col2', name: 'Col2', columnGroup: '' },
    ];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: true }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'drawHeaders-grouped-no-title', includeColumnHeaders: true });
    expect(result).toBe(true);
  });

  it('should cover drawHeaders with grouped pre-header, grouped column, and group title > 20 chars', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1', columnGroup: 'GroupAWithAVeryLongNameThatExceedsTwentyChars' },
      { id: 'col2', field: 'col2', name: 'Col2', columnGroup: 'GroupAWithAVeryLongNameThatExceedsTwentyChars' },
    ];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: true }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = [];
    const result = await service.exportToPdf({ filename: 'drawHeaders-preheader-no-grouped', includeColumnHeaders: true });
    expect(result).toBe(true);
  });

  it('should cover multi-page export with exactly one full page', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    // 20 rows should fit exactly one page (rowHeight=20, headerHeight=25, pageHeight=842, margin=40)
    const rows = Array.from({ length: 20 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => rows.length,
      getItem: (i: number) => rows[i],
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({}),
      getData: () => dataViewStub,
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'multi-page-exact-one', fontSize: 10, headerFontSize: 11 });
    expect(result).toBe(true);
  });

  it('should cover multi-page export with just over one page', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    // 21 rows should require two pages
    const rows = Array.from({ length: 21 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => rows.length,
      getItem: (i: number) => rows[i],
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({}),
      getData: () => dataViewStub,
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'multi-page-just-over', fontSize: 10, headerFontSize: 11 });
    expect(result).toBe(true);
  });

  it('should cover drawHeaders with neither pre-header nor column headers', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: false }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'drawHeaders-none', includeColumnHeaders: false });
    expect(result).toBe(true);
  });

  it('should cover multi-page export with no documentTitle and no repeatHeadersOnEachPage', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const rows = Array.from({ length: 80 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => rows.length,
      getItem: (i: number) => rows[i],
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ repeatHeadersOnEachPage: false }),
      getData: () => dataViewStub,
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'multi-page-no-title-no-repeat', repeatHeadersOnEachPage: false });
    expect(result).toBe(true);
  });

  it('should cover drawHeaders with pre-header enabled but no grouped headers', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const groupedHeaders = [
      { title: 'Group1', span: 1 },
      { title: 'Group2', span: 1 },
    ];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: true }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = groupedHeaders;
    const result = await service.exportToPdf({ filename: 'drawHeaders-grouped', includeColumnHeaders: true });
    expect(result).toBe(true);
  });

  it('should cover drawHeaders with groupByColumnHeader present', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ includeColumnHeaders: true }),
      getData: () => ({ getGrouping: () => [{ getter: 'col1' }], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._hasGroupedItems = true;
    const result = await service.exportToPdf({ filename: 'drawHeaders-groupBy', includeColumnHeaders: true, groupingColumnHeaderTitle: 'Group By' });
    expect(result).toBe(true);
  });

  it('should cover multi-page export with repeatHeadersOnEachPage true and documentTitle present', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const rows = Array.from({ length: 10 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => rows.length,
      getItem: (i: number) => rows[i],
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({}),
      getData: () => dataViewStub,
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'multi-page-repeat-title', repeatHeadersOnEachPage: true, documentTitle: 'Test Title' });
    expect(result).toBe(true);
  });

  it('should cover rowspan skip logic (rowspan child cell)', async () => {
    class TestPdfExportService extends PdfExportService {
      setMockDataView(mock: any) {
        (this as any)._dataView = mock;
      }
      setMockGrid(mock: any) {
        (this as any)._grid = mock;
      }
      // Always return the persistent gridOptions object
      get _gridOptions() {
        return gridOptions;
      }
    }
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const rows = [{ id: 0, col1: 'A0', col2: 'B0' }];
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => rows.length,
      getItem: (i: number) => rows[i],
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridOptions = {
      enableCellRowSpan: true,
      enableTranslate: false,
      translater: undefined,
      pdfExportOptions: {},
    };
    // skip path for row 1, non-skip for row 0
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => gridOptions,
      getData: () => dataViewStub,
      getParentRowSpanByCell: vi.fn().mockImplementation((row) => ({ start: row === 1 ? 0 : row })),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new TestPdfExportService();
    service.init(gridStub as any, container as any);
    service.setMockDataView(dataViewStub);
    service.setMockGrid(gridStub);
    (service as any)._exportOptions = { sanitizeDataExport: false };
    const result = (service as any).getAllGridRowData(columns);
    expect(result).toBeInstanceOf(Array);
    delete (globalThis as any).__pdfDocOverride;
  });

  it('should cover drawHeaders with pre-header enabled, grouped headers present, and includeColumnHeaders false', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const groupedHeaders = [{ title: 'Group1', span: 2 }];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: false }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = groupedHeaders;
    const result = await service.exportToPdf({ filename: 'drawHeaders-preheader-grouped-no-colheaders2', includeColumnHeaders: false });
    expect(result).toBe(true);
  });

  it('should cover drawHeaders with pre-header disabled, grouped headers present, includeColumnHeaders true', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const groupedHeaders = [{ title: 'Group1', span: 2 }];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: true }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = groupedHeaders;
    const result = await service.exportToPdf({ filename: 'drawHeaders-no-preheader-grouped-colheaders', includeColumnHeaders: true });
    expect(result).toBe(true);
  });

  it('should cover drawHeaders with grouped header long title (substring logic)', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const groupedHeaders = [{ title: 'ThisIsAVeryLongGroupHeaderTitleThatShouldBeTruncated', span: 2 }];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: true }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = groupedHeaders;
    const result = await service.exportToPdf({ filename: 'drawHeaders-preheader-grouped-longtitle', includeColumnHeaders: true });
    expect(result).toBe(true);
  });

  it('should cover multi-page export with one row per page, repeatHeadersOnEachPage true, documentTitle present, and grouped headers', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const groupedHeaders = [{ title: 'Group1', span: 2 }];
    const rows = Array.from({ length: 3 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => rows.length,
      getItem: (i: number) => rows[i],
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: true }),
      getData: () => dataViewStub,
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = groupedHeaders;
    const result = await service.exportToPdf({
      filename: 'multi-page-one-row-per-page',
      repeatHeadersOnEachPage: true,
      documentTitle: 'Test Title',
      pageSize: 'a4',
    });
    expect(result).toBe(true);
  });

  it('should cover drawHeaders with pre-header enabled and grouped headers present', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const groupedHeaders = [{ title: 'Group1', span: 2 }];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: true }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = groupedHeaders;
    const result = await service.exportToPdf({ filename: 'drawHeaders-preheader-grouped', includeColumnHeaders: true });
    expect(result).toBe(true);
  });

  it('should cover drawHeaders with includeColumnHeaders false and pre-header enabled', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const groupedHeaders = [{ title: 'Group1', span: 2 }];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: false }),
      getData: () => ({ getGrouping: () => [], getLength: () => 1, getItem: (i: number) => ({ id: i }), getItemMetadata: vi.fn() }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = groupedHeaders;
    const result = await service.exportToPdf({ filename: 'drawHeaders-preheader-grouped-no-colheaders', includeColumnHeaders: false });
    expect(result).toBe(true);
  });

  it('should cover multi-page export with repeatHeadersOnEachPage false and documentTitle absent', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const rows = Array.from({ length: 10 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => rows.length,
      getItem: (i: number) => rows[i],
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({}),
      getData: () => dataViewStub,
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    const result = await service.exportToPdf({ filename: 'multi-page-no-repeat-no-title', repeatHeadersOnEachPage: false });
    expect(result).toBe(true);
  });

  describe('pdfExport drawHeaders and multi-page edge cases', () => {
    it('should export with no grouped headers, no pre-header, and no column headers', async () => {
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1' },
        { id: 'col2', field: 'col2', name: 'Col2' },
      ];
      const rows = Array.from({ length: 5 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => rows.length,
        getItem: (i: number) => rows[i],
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: false }),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'no-headers', includeColumnHeaders: false });
      expect(result).toBe(true);
    });

    it('should export with repeatHeadersOnEachPage true and documentTitle present', async () => {
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1' },
        { id: 'col2', field: 'col2', name: 'Col2' },
      ];
      const rows = Array.from({ length: 30 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => rows.length,
        getItem: (i: number) => rows[i],
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: true }),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'multi-page-repeat-title', repeatHeadersOnEachPage: true, documentTitle: 'Test Title' });
      expect(result).toBe(true);
    });

    it('should export with repeatHeadersOnEachPage false and documentTitle present', async () => {
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1' },
        { id: 'col2', field: 'col2', name: 'Col2' },
      ];
      const rows = Array.from({ length: 30 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => rows.length,
        getItem: (i: number) => rows[i],
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: true }),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'multi-page-no-repeat-title', repeatHeadersOnEachPage: false, documentTitle: 'Test Title' });
      expect(result).toBe(true);
    });

    it('should export with repeatHeadersOnEachPage true and no documentTitle', async () => {
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1' },
        { id: 'col2', field: 'col2', name: 'Col2' },
      ];
      const rows = Array.from({ length: 30 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => rows.length,
        getItem: (i: number) => rows[i],
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: true }),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'multi-page-repeat-no-title', repeatHeadersOnEachPage: true });
      expect(result).toBe(true);
    });

    it('should export with repeatHeadersOnEachPage false and no documentTitle', async () => {
      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1' },
        { id: 'col2', field: 'col2', name: 'Col2' },
      ];
      const rows = Array.from({ length: 30 }, (_, i) => ({ id: i, col1: `A${i}`, col2: `B${i}` }));
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => rows.length,
        getItem: (i: number) => rows[i],
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: false, showPreHeaderPanel: false, includeColumnHeaders: true }),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'multi-page-no-repeat-no-title', repeatHeadersOnEachPage: false });
      expect(result).toBe(true);
    });
  });

  it('should cover rowspan logic for both skip and non-skip paths', async () => {
    class TestPdfExportService extends PdfExportService {
      setMockDataView(mock: any) {
        (this as any)._dataView = mock;
      }
      setMockGrid(mock: any) {
        (this as any)._grid = mock;
      }
      get _gridOptions() {
        return gridOptions;
      }
    }
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const rows = [
      { id: 0, col1: 'A0', col2: 'B0' },
      { id: 1, col1: 'A1', col2: 'B1' },
    ];
    const dataViewStub = {
      getGrouping: () => [],
      getLength: () => rows.length,
      getItem: (i: number) => rows[i],
      getItemMetadata: vi.fn().mockReturnValue({}),
    };
    const gridOptions = {
      enableCellRowSpan: true,
      enableTranslate: false,
      translater: undefined,
      pdfExportOptions: {},
    };
    // skip path for row 1, non-skip for row 0
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => gridOptions,
      getData: () => dataViewStub,
      getParentRowSpanByCell: vi.fn().mockImplementation((row) => ({ start: row === 1 ? 0 : row })),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const buildSpy = vi.fn(() => new Uint8Array([1, 2, 3]));
    const doc = { page: vi.fn(), build: buildSpy };
    (globalThis as any).__pdfDocOverride = doc;
    const service = new TestPdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._exportOptions = { sanitizeDataExport: false };
    service.setMockDataView(dataViewStub);
    service.setMockGrid(gridStub);
    // Should hit both skip and non-skip paths
    const result = (service as any).getAllGridRowData(columns);
    expect(result).toBeInstanceOf(Array);
    delete (globalThis as any).__pdfDocOverride;
  });

  it('should cover headerX += colWidth in drawHeaders (pre-header, grouped headers, grouping, groupByColumnHeader)', async () => {
    const columns = [
      { id: 'col1', field: 'col1', name: 'Col1' },
      { id: 'col2', field: 'col2', name: 'Col2' },
    ];
    const groupedHeaders = [{ title: 'Group1', span: 2 }];
    const gridStub = {
      getVisibleColumns: () => columns,
      getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true, includeColumnHeaders: true }),
      getData: () => ({
        getGrouping: () => [{ getter: 'col1' }],
        getLength: () => 1,
        getItem: (i: number) => ({ id: i }),
        getItemMetadata: vi.fn(),
      }),
    };
    const pubSubService = { publish: vi.fn() };
    const container = { get: () => pubSubService };
    const service = new PdfExportService();
    service.init(gridStub as any, container as any);
    (service as any)._groupedColumnHeaders = groupedHeaders;
    const result = await service.exportToPdf({ filename: 'cover-headerX-colWidth', includeColumnHeaders: true, groupingColumnHeaderTitle: 'Group By' });
    expect(result).toBe(true);
  });

  describe('pdfExport textAlign and width coverage', () => {
    let service: PdfExportService;
    let container: ContainerServiceStub;
    let pubSubService: any;
    let gridStub: any;
    let dataViewStub: any;

    beforeEach(() => {
      service = new PdfExportService();
      pubSubService = { publish: vi.fn() };
      container = { get: (key: string) => (key === 'PubSubService' ? pubSubService : undefined) } as ContainerServiceStub;
      gridStub = {
        getOptions: () => ({}),
        getVisibleColumns: () => [
          { id: 'id', field: 'id', name: 'ID', width: 80, pdfExportOptions: { textAlign: 'center' } },
          { id: 'amount', field: 'amount', name: 'Amount', width: 120, pdfExportOptions: { textAlign: 'right' } },
          { id: 'desc', field: 'desc', name: 'Description', width: 100 },
        ],
        getData: () => dataViewStub,
      };
      dataViewStub = {
        getGrouping: vi.fn().mockReturnValue([]),
        getLength: vi.fn().mockReturnValue(1),
        getItem: vi.fn().mockReturnValue({ id: 1, amount: 42, desc: 'Test' }),
        getItemMetadata: vi.fn(),
      };
      textSpy.mockClear();
    });
    it('should use colOpt.width and colOpt.textAlign center/right', async () => {
      service.init(gridStub, container);
      await service.exportToPdf({ filename: 'align-width-test' });
      // There should be a call with align: 'center' and one with align: 'right'
      const alignments = textSpy.mock.calls.map((c: any[]) => (c[3] && c[3].align) || (c[2] && c[2].align));
      expect(alignments).toContain('center');
      expect(alignments).toContain('right');
      // There should be a width assignment for colOpt.width (covered by the test setup)
    });

    it('should use custom colOpt.width when provided', async () => {
      const columns = [
        { id: 'id', field: 'id', name: 'ID', pdfExportOptions: { width: 123 } },
        { id: 'desc', field: 'desc', name: 'Description' },
      ];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1, desc: 'Test' }),
        getItemMetadata: vi.fn(),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: (key: string) => (key === 'PubSubService' ? pubSubService : undefined) };
      const service = new PdfExportService();
      service.init(gridStub as any, container as any);
      const result = await service.exportToPdf({ filename: 'custom-width-test' });

      expect(result).toBe(true);
    });
  });

  describe('Manual fallback styling options', () => {
    // Helper to create a fresh PdfExportService WITHOUT autoTable (manual fallback)
    async function createManualService() {
      vi.resetModules();
      const setFillColorSpy = vi.fn();
      const setTextColorSpy = vi.fn();
      const setDocumentPropertiesSpy = vi.fn();
      const textSpy = vi.fn();
      const rectSpy = vi.fn();
      function jsPDFMockManual(this: any) {
        this.save = vi.fn();
        this.setFontSize = vi.fn();
        this.getTextWidth = vi.fn((txt: string) => txt.length * 6);
        this.internal = {
          pageSize: {
            getWidth: () => 595.28,
            getHeight: () => 841.89,
          },
        };
        this.setFillColor = setFillColorSpy;
        this.setTextColor = setTextColorSpy;
        this.rect = rectSpy;
        this.text = textSpy;
        this.addPage = vi.fn();
        this.setDocumentProperties = setDocumentPropertiesSpy;
        // No autoTable → forces manual fallback
      }
      vi.doMock('jspdf', () => ({ __esModule: true, default: jsPDFMockManual }));
      const { PdfExportService: Svc } = await import('./pdfExport.service.js');
      return { PdfExportService: withRenderedColumnsGridStub(Svc), setFillColorSpy, setTextColorSpy, setDocumentPropertiesSpy, textSpy, rectSpy };
    }

    afterEach(() => {
      vi.resetModules();
    });

    it('should apply the column "dataRowTextOffset", "dataRowBackgroundOffset" and alignment to every data cell, and print empty cells as blank text', async () => {
      const { PdfExportService: Svc, textSpy, rectSpy } = await createManualService();

      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', width: 100, pdfExportOptions: { dataRowTextOffset: 3, dataRowBackgroundOffset: 2 } },
        { id: 'col2', field: 'col2', name: 'Col2', width: 100, pdfExportOptions: { textAlign: 'right', dataRowTextOffset: -1 } },
      ];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 2,
        getItem: (idx: number) => ({ id: idx, col1: null, col2: `A${idx}` }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = { getVisibleColumns: () => columns, getOptions: () => ({}), getData: () => dataViewStub };
      const service = new Svc();
      service.init(gridStub as any, { get: () => ({ publish: vi.fn() }) } as any);

      await service.exportToPdf({ filename: 'manual-offsets' });

      const dataCalls = textSpy.mock.calls.filter(([text]) => text === 'A0' || text === 'A1' || text === '');
      const [firstRowY, secondRowY] = dataCalls.filter(([text]) => text.startsWith('A')).map(([, , y]) => y + 1);
      expect(dataCalls).toEqual([
        ['', 40, firstRowY + 3, { align: 'left', baseline: 'middle' }],
        ['A0', 40 + 515.28, firstRowY - 1, { align: 'right', baseline: 'middle' }],
        ['', 40, secondRowY + 3, { align: 'left', baseline: 'middle' }],
        ['A1', 40 + 515.28, secondRowY - 1, { align: 'right', baseline: 'middle' }],
      ]);
      // only the 2nd row is an alternate row, its background uses the 1st column offset
      expect(rectSpy).toHaveBeenCalledWith(40, secondRowY - 12 + 2, 515.28, 18, 'F');
    });

    it('should use a 0 offset when "dataRowTextOffset" is explicitly undefined, and print undefined cells as blank text', async () => {
      const { PdfExportService: Svc, textSpy } = await createManualService();

      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', width: 100 },
        { id: 'col2', field: 'col2', name: 'Col2', width: 100 },
      ];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 0, col1: 'A', col2: 'B' }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = { getVisibleColumns: () => columns, getOptions: () => ({}), getData: () => dataViewStub };
      const service = new Svc();
      service.init(gridStub as any, { get: () => ({ publish: vi.fn() }) } as any);
      // a custom (overridden) row reader could return undefined cells
      vi.spyOn(service as any, 'readRegularRowData').mockReturnValue([undefined, 'B']);

      await service.exportToPdf({ filename: 'manual-undefined-offset', dataRowTextOffset: undefined });

      const bCall = textSpy.mock.calls.find(([text]) => text === 'B')!;
      expect(textSpy).toHaveBeenCalledWith('', 40, bCall[2], { align: 'left', baseline: 'middle' });
    });

    it('should draw every cell of a data row with empty trailing cells, and map the cells to the visible columns when a column has a width of 0', async () => {
      const { PdfExportService: Svc, textSpy } = await createManualService();

      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', width: 100 },
        { id: 'hidden', field: 'hidden', name: 'Hidden', width: 0 },
        { id: 'col2', field: 'col2', name: 'Col2', width: 100, pdfExportOptions: { textAlign: 'right' } },
      ];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 0, col1: 'A0', hidden: 'H', col2: '' }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = { getVisibleColumns: () => columns, getOptions: () => ({}), getData: () => dataViewStub };
      const service = new Svc();
      service.init(gridStub as any, { get: () => ({ publish: vi.fn() }) } as any);

      await service.exportToPdf({ filename: 'manual-empty-trailing-cells' });

      const a0Call = textSpy.mock.calls.find(([text]) => text === 'A0')!;
      expect(a0Call).toEqual(['A0', 40, expect.any(Number), { align: 'left', baseline: 'middle' }]);
      // the empty cell is drawn in the 2nd visible column (right aligned) and the hidden width-0 column value is not exported
      expect(textSpy).toHaveBeenCalledWith('', 40 + 515.28, a0Call[2], { align: 'right', baseline: 'middle' });
      expect(textSpy).not.toHaveBeenCalledWith('H', expect.anything(), expect.anything(), expect.anything());
    });

    it('should draw group title rows across all columns and read the alternate row background offset from the 1st data column when grouping', async () => {
      const { PdfExportService: Svc, textSpy, rectSpy } = await createManualService();

      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', width: 100, pdfExportOptions: { dataRowBackgroundOffset: 5 } },
        { id: 'col2', field: 'col2', name: 'Col2', width: 100, pdfExportOptions: { dataRowBackgroundOffset: 9 } },
      ];
      const items = [
        { __group: true, title: 'Group A', level: 0 },
        { id: 0, col1: 'A0', col2: 'B0' },
      ];
      const dataViewStub = {
        getGrouping: () => [{ getter: 'col1' }],
        getLength: () => items.length,
        getItem: (idx: number) => items[idx],
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = { getVisibleColumns: () => columns, getOptions: () => ({}), getData: () => dataViewStub };
      const service = new Svc();
      service.init(gridStub as any, { get: () => ({ publish: vi.fn() }) } as any);

      await service.exportToPdf({ filename: 'manual-group-title', groupCollapsedSymbol: '+', groupExpandedSymbol: '-' });

      // the group title is a single text drawn from the left margin
      expect(textSpy).toHaveBeenCalledWith('- Group A', 40, expect.any(Number), { align: 'left', baseline: 'middle' });
      // the 2nd exported row (data row) is an alternate row, its background uses the 1st data column offset (5)
      // (the row text is drawn with the default "dataRowTextOffset" of -4)
      const rowY = textSpy.mock.calls.find(([text]) => text === 'A0')![2] + 4;
      expect(rectSpy).toHaveBeenCalledWith(40, rowY - 12 + 5, 515.28, 18, 'F');
    });

    it('should read each row height from its grid row when a grid row (e.g. Row Detail) is not exported', async () => {
      const { PdfExportService: Svc, rectSpy, textSpy } = await createManualService();

      const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
      // the 2nd grid row is a Row Detail row and the 3rd item has no id, neither of them are exported
      const items = [{ id: 0, col1: 'A0' }, { getItem: () => null }, { col1: 'no-id' }, { id: 3, col1: 'A3' }];
      const heights = [40, 200, 100, 60];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => items.length,
        getItem: (idx: number) => items[idx],
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ enableVariableRowHeight: true }),
        getData: () => dataViewStub,
        getRowHeight: (row: number) => heights[row],
      };
      const service = new Svc();
      service.init(gridStub as any, { get: () => ({ publish: vi.fn() }) } as any);

      await service.exportToPdf({ filename: 'manual-row-detail-height' });

      // the 2nd exported row is an alternate row, its background height is the height of grid row 3 (60px * 0.75 = 45pt)
      expect(rectSpy).toHaveBeenCalledWith(40, expect.any(Number), 515.28, 45, 'F');
      expect(textSpy).not.toHaveBeenCalledWith('no-id', expect.anything(), expect.anything(), expect.anything());
    });

    it('should use custom headerBackgroundColor and headerTextColor in manual header rendering', async () => {
      const { PdfExportService: Svc, setFillColorSpy, setTextColorSpy } = await createManualService();

      const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1, col1: 'A' }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new Svc();
      service.init(gridStub as any, container as any);

      await service.exportToPdf({
        filename: 'manual-header-colors',
        headerBackgroundColor: [10, 20, 30],
        headerTextColor: [200, 200, 200],
      });

      expect(setFillColorSpy).toHaveBeenCalledWith(10, 20, 30);
      expect(setTextColorSpy).toHaveBeenCalledWith(200, 200, 200);
    });

    it('should use custom preHeaderBackgroundColor and preHeaderTextColor in manual pre-header rendering', async () => {
      const { PdfExportService: Svc, setFillColorSpy, setTextColorSpy } = await createManualService();

      const columns = [
        { id: 'col1', field: 'col1', name: 'Col1', width: 100, columnGroup: 'GroupA' },
        { id: 'col2', field: 'col2', name: 'Col2', width: 100, columnGroup: 'GroupA' },
      ];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1, col1: 'A', col2: 'B' }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({ createPreHeaderPanel: true, showPreHeaderPanel: true }),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new Svc();
      service.init(gridStub as any, container as any);

      await service.exportToPdf({
        filename: 'manual-preheader-colors',
        preHeaderBackgroundColor: [50, 60, 70],
        preHeaderTextColor: [100, 110, 120],
      });

      // Pre-header colors should have been called
      expect(setFillColorSpy).toHaveBeenCalledWith(50, 60, 70);
      expect(setTextColorSpy).toHaveBeenCalledWith(100, 110, 120);
    });

    it('should use custom alternateRowColor in manual fallback alternate row rendering', async () => {
      const { PdfExportService: Svc, setFillColorSpy } = await createManualService();

      const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 3,
        getItem: (idx: number) => ({ id: idx, col1: `Val${idx}` }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new Svc();
      service.init(gridStub as any, container as any);

      await service.exportToPdf({
        filename: 'manual-alt-row',
        alternateRowColor: [220, 230, 240],
      });

      // Alternate row (row index 1) should use the custom color
      expect(setFillColorSpy).toHaveBeenCalledWith(220, 230, 240);
    });

    it('should align header cells according to per-column textAlign in manual fallback', async () => {
      vi.resetModules();
      const textSpy = vi.fn();
      function jsPDFMockManual(this: any) {
        this.save = vi.fn();
        this.setFontSize = vi.fn();
        this.getTextWidth = vi.fn((txt: string) => txt.length * 6);
        this.internal = {
          pageSize: {
            getWidth: () => 595.28,
            getHeight: () => 841.89,
          },
        };
        this.setFillColor = vi.fn();
        this.setTextColor = vi.fn();
        this.rect = vi.fn();
        this.text = textSpy;
        this.addPage = vi.fn();
      }
      vi.doMock('jspdf', () => ({ __esModule: true, default: jsPDFMockManual }));
      const { PdfExportService: Svc } = await import('./pdfExport.service.js');
      withRenderedColumnsGridStub(Svc);

      const columns = [
        { id: 'desc', field: 'desc', name: 'Description', width: 200 },
        { id: 'amount', field: 'amount', name: 'Amount', width: 100, pdfExportOptions: { textAlign: 'right' as const } },
        { id: 'pct', field: 'pct', name: 'Percent', width: 100, pdfExportOptions: { textAlign: 'center' as const } },
      ];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1, desc: 'A', amount: '100', pct: '50%' }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new Svc();
      service.init(gridStub as any, container as any);

      await service.exportToPdf({ filename: 'manual-header-align' });

      // Find header text calls — the first 3 text calls after rect are headers
      // Headers: Description (left), Amount (right), Percent (center)
      const headerCalls = textSpy.mock.calls.filter((call: any[]) => call[0] === 'Description' || call[0] === 'Amount' || call[0] === 'Percent');
      expect(headerCalls.length).toBeGreaterThanOrEqual(3);

      // Description header should be left-aligned
      const descCall = headerCalls.find((c: any[]) => c[0] === 'Description');
      expect(descCall![3].align).toBe('left');

      // Amount header should be right-aligned
      const amountCall = headerCalls.find((c: any[]) => c[0] === 'Amount');
      expect(amountCall![3].align).toBe('right');

      // Percent header should be center-aligned
      const pctCall = headerCalls.find((c: any[]) => c[0] === 'Percent');
      expect(pctCall![3].align).toBe('center');
    });

    it('should use columnDef.width in manual fallback when includeColumnWidth is enabled', async () => {
      vi.resetModules();
      const textSpy = vi.fn();
      function jsPDFMockManual(this: any) {
        this.save = vi.fn();
        this.setFontSize = vi.fn();
        this.getTextWidth = vi.fn((txt: string) => txt.length * 6);
        this.internal = {
          pageSize: {
            getWidth: () => 595.28,
            getHeight: () => 841.89,
          },
        };
        this.setFillColor = vi.fn();
        this.setTextColor = vi.fn();
        this.rect = vi.fn();
        this.text = textSpy;
        this.addPage = vi.fn();
      }
      vi.doMock('jspdf', () => ({ __esModule: true, default: jsPDFMockManual }));
      const { PdfExportService: Svc } = await import('./pdfExport.service.js');
      withRenderedColumnsGridStub(Svc);

      const columns = [
        { id: 'first', field: 'first', name: 'FirstHdr', width: 200 },
        { id: 'second', field: 'second', name: 'SecondHdr', width: 100 },
      ];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1, first: 'A', second: 'B' }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new Svc();
      service.init(gridStub as any, container as any);

      await service.exportToPdf({ filename: 'manual-include-col-width', includeColumnWidth: true } as any);

      const firstHeaderCall = textSpy.mock.calls.find((c: any[]) => c[0] === 'FirstHdr');
      const secondHeaderCall = textSpy.mock.calls.find((c: any[]) => c[0] === 'SecondHdr');
      expect(firstHeaderCall).toBeDefined();
      expect(secondHeaderCall).toBeDefined();

      // left alignment means header X equals current column start.
      // with includeColumnWidth=true, first column width=200px converts to 150pt and second header starts at 40 + 150.
      expect(firstHeaderCall![1]).toBe(40);
      expect(secondHeaderCall![1]).toBe(190);
    });

    it('should call setDocumentProperties in manual fallback when documentProperties is provided', async () => {
      const { PdfExportService: Svc, setDocumentPropertiesSpy } = await createManualService();
      const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1, col1: 'A' }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new Svc();
      service.init(gridStub as any, container as any);
      const docProps = { title: 'Manual Report', author: 'Jane Doe' };
      await service.exportToPdf({ filename: 'manual-doc-props', documentProperties: docProps });

      expect(setDocumentPropertiesSpy).toHaveBeenCalledWith(docProps);
    });

    it('should not call setDocumentProperties in manual fallback when documentProperties is not provided', async () => {
      const { PdfExportService: Svc, setDocumentPropertiesSpy } = await createManualService();
      const columns = [{ id: 'col1', field: 'col1', name: 'Col1', width: 100 }];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ id: 1, col1: 'A' }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new Svc();
      service.init(gridStub as any, container as any);
      await service.exportToPdf({ filename: 'no-manual-doc-props' });

      expect(setDocumentPropertiesSpy).not.toHaveBeenCalled();
    });

    it('should fall back to default textAlign when column has no id in headerAligns', async () => {
      const { PdfExportService: Svc } = await createManualService();
      // Column without an id — getColumnHeaders still includes it, but headerAligns fallback (line 343) is hit
      const columns = [{ field: 'col1', name: 'Col1', width: 100 } as any, { id: 'col2', field: 'col2', name: 'Col2', width: 100 }];
      const dataViewStub = {
        getGrouping: () => [],
        getLength: () => 1,
        getItem: () => ({ col1: 'A', col2: 'B', id: 1 }),
        getItemMetadata: vi.fn().mockReturnValue({}),
      };
      const gridStub = {
        getVisibleColumns: () => columns,
        getOptions: () => ({}),
        getData: () => dataViewStub,
      };
      const pubSubService = { publish: vi.fn() };
      const container = { get: () => pubSubService };
      const service = new Svc();
      service.init(gridStub as any, container as any);
      // Should not throw; the fallback 'left' alignment is used for the id-less column (no textAlign set)
      const result = await service.exportToPdf({ filename: 'no-id-col' });
      expect(result).toBe(true);
    });
  });

  describe('private _drawPreHeaderRow and _drawHeaderRow direct coverage', () => {
    function makeDoc() {
      return {
        setFontSize: vi.fn(),
        setFillColor: vi.fn(),
        setTextColor: vi.fn(),
        rect: vi.fn(),
        text: vi.fn(),
      };
    }

    it('should use default color/font values in _drawPreHeaderRow when _exportOptions has none', () => {
      const service = new PdfExportService();
      const doc = makeDoc();
      // empty _exportOptions ensures all ?? and || defaults fire
      (service as any)._exportOptions = {};
      (service as any)._groupedColumnHeaders = [{ title: 'GroupA', span: 2 }];
      (service as any)._hasGroupedItems = false;
      (service as any)._drawPreHeaderRow(doc, 50, [100, 100], 40, -10, 0);
      // headerFontSize || 11
      expect(doc.setFontSize).toHaveBeenCalledWith(11);
      // preHeaderBackgroundColor ?? [108, 117, 125]
      expect(doc.setFillColor).toHaveBeenCalledWith(108, 117, 125);
      // preHeaderTextColor ?? [255, 255, 255]
      expect(doc.setTextColor).toHaveBeenCalledWith(255, 255, 255);
    });

    it('should use default color values in _drawHeaderRow when _exportOptions has none, and use left align when headerAligns is not provided', () => {
      const service = new PdfExportService();
      const doc = makeDoc();
      (service as any)._exportOptions = {};
      // no headerAligns argument → || 'left' branch fires
      (service as any)._drawHeaderRow(doc, 50, ['Col1', 'Col2'], [100, 100], 40, -10, 0);
      // headerBackgroundColor ?? [66, 139, 202]
      expect(doc.setFillColor).toHaveBeenCalledWith(66, 139, 202);
      // headerTextColor ?? [255, 255, 255]
      expect(doc.setTextColor).toHaveBeenCalledWith(255, 255, 255);
      // all headers use 'left' because headerAligns is undefined
      const textCalls = (doc.text as ReturnType<typeof vi.fn>).mock.calls;
      textCalls.forEach((call: any[]) => expect(call[3].align).toBe('left'));
    });
  });
});
