import {
  Formatters,
  GroupTotalFormatters,
  SortComparers,
  SortDirectionNumber,
  type Column,
  type Formatter,
  type GridOption,
  type GroupingComparerItem,
  type ItemMetadata,
  type SlickDataView,
  type SlickGrid,
  type TextExportOption,
} from '@slickgrid-universal/common';
import type { BasePubSubService } from '@slickgrid-universal/event-pub-sub';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ContainerServiceStub } from '../../../test/containerServiceStub.js';
import { TranslateServiceStub } from '../../../test/translateServiceStub.js';
import { TextExportService } from './textExport.service.js';

function removeMultipleSpaces(inputText: string) {
  return `${inputText}`.replace(/  +/g, '');
}

const pubSubServiceStub = {
  publish: vi.fn(),
  subscribe: vi.fn(),
  unsubscribe: vi.fn(),
  unsubscribeAll: vi.fn(),
} as BasePubSubService;

// URL object is not supported in JSDOM, we can simply mock it
(global as any).URL.createObjectURL = vi.fn();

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

describe('ExportService', () => {
  let container: ContainerServiceStub;
  let service: TextExportService;
  let translateService: TranslateServiceStub;
  let mockColumns: Column[];
  let mockExportCsvOptions: TextExportOption;
  let mockExportTxtOptions: TextExportOption;
  let mockCsvBlob: Blob;
  let mockTxtBlob: Blob;
  let anchorClickSpy: ReturnType<typeof vi.spyOn>;

  describe('with Translater Service', () => {
    beforeEach(() => {
      anchorClickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
      translateService = new TranslateServiceStub();
      container = new ContainerServiceStub();
      container.registerInstance('PubSubService', pubSubServiceStub);
      mockGridOptions.translater = translateService;

      (navigator as any).__defineGetter__('appName', () => 'Netscape');
      (navigator as any).msSaveOrOpenBlob = undefined as any;
      mockCsvBlob = new Blob(['', ''], { type: `text/csv` });
      mockTxtBlob = new Blob(['\uFEFF', ''], { type: `text/plain` });

      mockExportCsvOptions = {
        delimiter: ',',
        filename: 'export',
        format: 'csv',
        useUtf8WithBom: false,
      };

      mockExportTxtOptions = {
        delimiter: ';',
        filename: 'export',
        format: 'txt',
      };

      service = new TextExportService();
    });

    afterEach(() => {
      delete mockGridOptions.backendServiceApi;
      service?.dispose();
      anchorClickSpy.mockRestore();
      vi.clearAllMocks();
    });

    it('should create the service', () => {
      expect(service).toBeTruthy();
    });

    it('startDownloadFile should htmlDecode content before CSV encoding', () => {
      const encodeSpy = vi.spyOn(TextEncoder.prototype, 'encode');

      service.startDownloadFile({
        content: 'A &amp; B',
        filename: 'export.csv',
        format: 'csv',
        mimeType: 'text/plain',
        useUtf8WithBom: false,
      });

      expect(encodeSpy).toHaveBeenCalledWith('A & B');
      encodeSpy.mockRestore();
    });

    it('should not have any output since there are no column definitions provided', async () => {
      const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
      const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
      const spyDownload = vi.spyOn(service, 'startDownloadFile');

      const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
      const contentExpectation = '';

      service.init(gridStub, container);
      await service.exportToFile(mockExportCsvOptions);

      expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', expect.anything());
      expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
      expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
    });

    describe('exportToFile method', () => {
      beforeEach(() => {
        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100, exportCsvForceToKeepAsString: true },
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

      it('should throw an error when trying call exportToFile" without a grid and/or dataview object initialized', () =>
        new Promise((done: any) => {
          try {
            service.init(null as any, container);
            service.exportToFile(mockExportTxtOptions);
          } catch (e: any) {
            expect(e.toString()).toContain(
              '[Slickgrid-Universal] it seems that the SlickGrid & DataView objects and/or PubSubService are not initialized did you forget to enable the grid option flag "enableTextExport"?'
            );
            done();
          }
        }));

      it('should trigger an event before exporting the file', () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        service.exportToFile(mockExportTxtOptions);

        expect(pubSubSpy).toHaveBeenCalledWith(`onBeforeExportToTextFile`, true);
      });

      it('should trigger an event after exporting the file', async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');

        service.init(gridStub, container);
        await service.exportToFile(mockExportTxtOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', expect.anything());
      });

      it('should call "URL.createObjectURL" with a Blob and CSV file when browser is not IE11 (basically any other browser) when exporting as CSV', async () => {
        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
      });

      it('should call "msSaveOrOpenBlob" with a Blob and CSV file when browser is IE11 when exporting as CSV', async () => {
        (navigator as any).msSaveOrOpenBlob = vi.fn();
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyMsSave = vi.spyOn(navigator as any, 'msSaveOrOpenBlob');

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', expect.anything());
        expect(spyMsSave).toHaveBeenCalledWith(mockCsvBlob, 'export.csv');
      });

      it('should call "URL.createObjectURL" with a Blob and TXT file when browser is not IE11 (basically any other browser) when exporting as TXT', async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');

        service.init(gridStub, container);
        await service.exportToFile(mockExportTxtOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', expect.anything());
        expect(spyUrlCreate).toHaveBeenCalledWith(mockTxtBlob);
      });

      it('should call "msSaveOrOpenBlob" with a Blob and TXT file when browser is IE11 when exporting as TXT', async () => {
        (navigator as any).msSaveOrOpenBlob = vi.fn();
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyMsSave = vi.spyOn(navigator as any, 'msSaveOrOpenBlob');

        service.init(gridStub, container);
        await service.exportToFile(mockExportTxtOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', expect.anything());
        expect(spyMsSave).toHaveBeenCalledWith(mockTxtBlob, 'export.txt');
      });
    });

    describe('startDownloadFile call after all private methods ran', () => {
      let mockCollection: any[];

      beforeEach(() => {
        mockGridOptions.textExportOptions = { delimiterOverride: undefined };
      });

      it(`should have the Order exported correctly with multiple formatters which have 1 of them returning an object with a text property (instead of simple string)`, async () => {
        mockCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="1E06","John","Z","SALES_REP","<b>10</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should skip a column with a width of 0 in the data rows, the same way as its header`, async () => {
        const columnsWithHiddenPosition = mockColumns.map((col) => (col.id === 'position' ? { ...col, width: 0 } : col));
        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(columnsWithHiddenPosition);
        mockCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Order"
          ="1E06","John","Z","<b>10</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
      });

      it(`should have the Order exported correctly with multiple formatters and use a different delimiter when "delimiterOverride" is provided`, async () => {
        mockGridOptions.textExportOptions = { delimiterOverride: ';;' };
        mockCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id";;"FirstName";;"LastName";;"Position";;"Order"
              ="1E06";;"John";;"Z";;"SALES_REP";;"<b>10</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have the UserId escape with equal sign showing as prefix, to avoid Excel casting the value 1E06 to 1 exponential 6,
        when "exportCsvForceToKeepAsString" is enable in its column definition`, async () => {
        mockCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="1E06","John","Z","SALES_REP","<b>10</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have the LastName in uppercase when "formatter" is defined but also has "exportCustomFormatter" which will be used`, async () => {
        mockCollection = [{ id: 1, userId: '2B02', firstName: 'Jane', lastName: 'Doe', position: 'FINANCE_MANAGER', order: 1 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="2B02","Jane","DOE","FINANCE_MANAGER","<b>1</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have the LastName as empty string when item LastName is NULL and column definition "formatter" is defined but also has "exportCustomFormatter" which will be used`, async () => {
        mockCollection = [{ id: 2, userId: '3C2', firstName: 'Ava Luna', lastName: null, position: 'HUMAN_RESOURCES', order: 3 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="3C2","Ava Luna","","HUMAN_RESOURCES","<b>3</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have the UserId as empty string even when UserId property is not found in the item object`, async () => {
        mockCollection = [{ id: 2, firstName: 'Ava', lastName: 'Luna', position: 'HUMAN_RESOURCES', order: 3 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="","Ava","LUNA","HUMAN_RESOURCES","<b>3</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have the Order as empty string when using multiple formatters and last one result in a null output because its value is bigger than 10`, async () => {
        mockCollection = [{ id: 2, userId: '3C2', firstName: 'Ava', lastName: 'Luna', position: 'HUMAN_RESOURCES', order: 13 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="3C2","Ava","LUNA","HUMAN_RESOURCES",""`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have the UserId as empty string when its input value is null`, async () => {
        mockCollection = [{ id: 3, userId: undefined, firstName: '', lastName: 'Cash', position: 'SALES_REP', order: 3 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="","","CASH","SALES_REP","<b>3</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have the Order without html tags when the grid option has "sanitizeDataExport" enabled`, async () => {
        mockGridOptions.textExportOptions = { sanitizeDataExport: true };
        mockCollection = [{ id: 1, userId: '2B02', firstName: 'Jane', lastName: 'Doe', position: 'FINANCE_MANAGER', order: 1 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="2B02","Jane","DOE","FINANCE_MANAGER","1"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should export as CSV even when the grid option format was not defined`, async () => {
        mockGridOptions.textExportOptions!.format = undefined;
        mockGridOptions.textExportOptions!.sanitizeDataExport = false;
        mockCollection = [{ id: 1, userId: '2B02', firstName: 'Jane', lastName: 'Doe', position: 'FINANCE_MANAGER', order: 1 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","FirstName","LastName","Position","Order"
          ="2B02","Jane","DOE","FINANCE_MANAGER","<b>1</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it('exports the active row model after the grid switches data sources', async () => {
        const source = {
          getGrouping: () => [],
          getLength: () => 1,
          getItem: () => ({ orderId: 1, amount: 10 }),
        };
        const pivotRows = { getGrouping: () => [], getLength: () => 1, getItem: () => ({ id: 'total', amount: 42 }) };
        const getData = vi.fn().mockReturnValue(source);
        service.init(
          {
            ...gridStub,
            getData,
            getOptions: () => ({ datasetIdPropertyName: 'orderId', enableFormattedDataCache: true }),
            getColumnsInRenderedOrder: () => [{ id: 'amount', field: 'amount', name: 'Amount' }],
          } as unknown as SlickGrid,
          container
        );
        const download = vi.spyOn(service, 'startDownloadFile').mockImplementation(() => {});

        getData.mockReturnValue(pivotRows);
        await service.exportToFile(mockExportCsvOptions);
        expect(download).toHaveBeenLastCalledWith(expect.objectContaining({ content: '"Amount"\n"42"' }));

        getData.mockReturnValue(source);
        await service.exportToFile(mockExportCsvOptions);
        expect(download).toHaveBeenLastCalledWith(expect.objectContaining({ content: '"Amount"\n"10"' }));
      });

      it('should keep text row output parity for cache-off, cache-miss, and cache-hit', () => {
        const columns: Column[] = [
          { id: 'userId', field: 'userId', name: 'User Id', exportCsvForceToKeepAsString: true },
          { id: 'name', field: 'name', name: 'Name', formatter: (_r, _c, v) => `<b>${v}</b>`, sanitizeDataExport: true },
        ];
        const itemObj = { id: 1, userId: '1E06', name: '&amp;Z' };

        const createService = (enableFormattedDataCache: boolean, cachedValue: string | undefined) => {
          const textService = new TextExportService();
          const localContainer = new ContainerServiceStub();
          const fakePubSub: any = { publish: vi.fn(), unsubscribeAll: vi.fn() };
          localContainer.registerInstance('PubSubService', fakePubSub);
          const localDataView: any = {
            getGrouping: vi.fn().mockReturnValue([]),
            getLength: vi.fn().mockReturnValue(1),
            getItem: vi.fn().mockReturnValue(itemObj),
            getItemMetadata: vi.fn().mockReturnValue({}),
            getFormattedCellValue: vi.fn().mockImplementation((_row: number, columnId: string) => (columnId === 'name' ? cachedValue : undefined)),
          };
          const localGrid: any = {
            getData: vi.fn().mockReturnValue(localDataView),
            getOptions: vi.fn().mockReturnValue({ enableFormattedDataCache }),
            getColumns: vi.fn().mockReturnValue(columns),
            getVisibleColumns: vi.fn().mockReturnValue(columns),
            getParentRowSpanByCell: vi.fn().mockReturnValue(null),
          };
          textService.init(localGrid, localContainer);
          (textService as any)._exportOptions = { sanitizeDataExport: true };
          (textService as any)._fileFormat = 'csv';
          (textService as any)._exportQuoteWrapper = '"';
          (textService as any)._delimiter = ',';
          (textService as any)._hasGroupedItems = false;
          return { textService, localDataView };
        };

        const { textService: noCacheService } = createService(false, undefined);
        const noCacheOutput = noCacheService['readRegularRowData'](columns as any, 0, itemObj);

        const { textService: cacheMissService, localDataView: missDataView } = createService(true, undefined);
        const cacheMissOutput = cacheMissService['readRegularRowData'](columns as any, 0, itemObj);

        const { textService: cacheHitService, localDataView: hitDataView } = createService(true, '<b>&amp;Z</b>');
        const cacheHitOutput = cacheHitService['readRegularRowData'](columns as any, 0, itemObj);

        expect(noCacheOutput).toBe('="1E06","&amp;Z"');
        expect(cacheMissOutput).toBe(noCacheOutput);
        expect(cacheHitOutput).toBe(noCacheOutput);
        expect(missDataView.getFormattedCellValue).toHaveBeenCalledWith(0, 'userId', undefined, itemObj);
        expect(missDataView.getFormattedCellValue).toHaveBeenCalledWith(0, 'name', undefined, itemObj);
        expect(hitDataView.getFormattedCellValue).toHaveBeenCalledWith(0, 'userId', undefined, itemObj);
        expect(hitDataView.getFormattedCellValue).toHaveBeenCalledWith(0, 'name', undefined, itemObj);
      });

      it('should only add the "Group by" empty cell once when the first cells of a grouped row are rowspan children', () => {
        const columns: Column[] = [
          { id: 'name', field: 'name' },
          { id: 'code', field: 'code' },
        ];
        const textService = new TextExportService();
        const localContainer = new ContainerServiceStub();
        localContainer.registerInstance('PubSubService', { publish: vi.fn(), unsubscribeAll: vi.fn() });
        const localGrid: any = {
          getData: vi.fn().mockReturnValue({ getItemMetadata: vi.fn().mockReturnValue(null) }),
          getOptions: vi.fn().mockReturnValue({ enableCellRowSpan: true }),
          getParentRowSpanByCell: vi.fn().mockReturnValueOnce({ start: 0, end: 1 }).mockReturnValue(null),
        };
        textService.init(localGrid, localContainer);
        Object.assign(textService as any, { _exportOptions: {}, _fileFormat: 'csv', _exportQuoteWrapper: '"', _delimiter: ',' });
        (textService as any)._hasGroupedItems = true;

        expect(textService['readRegularRowData'](columns, 1, { id: 1, name: 'N', code: 'C' })).toBe('"",,"C"');
      });
    });

    describe('startDownloadFile with some columns having complex object and hidden columns', () => {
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

      it(`should export correctly with complex object formatters`, async () => {
        mockCollection = [{ id: 0, user: { firstName: 'John', lastName: 'Z' }, position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"First Name","Last Name","Position"
              "John","Z","SALES_REP"`;

        service.init(gridStub, container);
        await service.exportToFile({ ...mockExportCsvOptions, includeHidden: true });

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should skip lines that have an empty Slick DataView structure like "getItem" that is null and is part of the item object`, async () => {
        mockCollection = [
          { id: 0, user: { firstName: 'John', lastName: 'Z' }, position: 'SALES_REP', order: 10 },
          { id: 1, getItem: null, getItems: null, __parent: { id: 0, user: { firstName: 'John', lastName: 'Z' }, position: 'SALES_REP', order: 10 } },
        ];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]).mockReturnValueOnce(mockCollection[1]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"First Name","Last Name","Position"
              "John","Z","SALES_REP"`;

        service.init(gridStub, container);
        await service.exportToFile({ ...mockExportCsvOptions, includeHidden: true });

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });
    });

    describe('with Translation', () => {
      let mockCollection: any[];

      beforeEach(() => {
        mockGridOptions.enableTranslate = true;
        mockGridOptions.translater = translateService;

        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100, exportCsvForceToKeepAsString: true },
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

      it(`should have the LastName header title translated when defined as a "headerKey" and "translater" is set in grid option`, async () => {
        mockGridOptions.textExportOptions!.sanitizeDataExport = false;
        mockCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","First Name","Last Name","Position","Order"
          ="1E06","John","Z","Sales Rep.","<b>10</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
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
        mockGridOptions.textExportOptions = { sanitizeDataExport: true };

        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100, exportCsvForceToKeepAsString: true },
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

      it(`should have a CSV export with grouping (same as the grid, WYSIWYG) when "enableGrouping" is set in the grid options and grouping are defined`, async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"Group By","User Id","FirstName","LastName","Position","Order"
          "Order: 20 (2 items)"
             "",="1E06","John","Z","SALES_REP","10"
             "",="2B02","Jane","DOE","FINANCE_MANAGER","10"
             "","","","","","20"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have a TXT export with grouping (same as the grid, WYSIWYG) when "enableGrouping" is set in the grid options and grouping are defined`, async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.txt', format: 'txt', mimeType: 'text/plain', useUtf8WithBom: true };
        const contentExpectation = `Group By;User Id;FirstName;LastName;Position;Order
          Order: 20 (2 items)
             ;=1E06;John;Z;SALES_REP;10
             ;=2B02;Jane;DOE;FINANCE_MANAGER;10
             ;;;;;20`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportTxtOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockTxtBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should use the "delimiterOverride" and sanitize & escape the group totals row the same way as regular rows`, async () => {
        mockGridOptions.textExportOptions = { sanitizeDataExport: true, delimiterOverride: '|' };
        mockColumns[5].groupTotalsFormatter = (totals: any) => `<b>Total: "${totals.sum.order}"</b>`;
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"Group By"|"User Id"|"FirstName"|"LastName"|"Position"|"Order"
          "Order: 20 (2 items)"
             ""|="1E06"|"John"|"Z"|"SALES_REP"|"10"
             ""|="2B02"|"Jane"|"DOE"|"FINANCE_MANAGER"|"10"
             ""|""|""|""|""|"Total: ""20"""`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should keep the group totals HTML when sanitization is disabled and strip it when only the column enables "sanitizeDataExport"`, async () => {
        mockGridOptions.textExportOptions = { sanitizeDataExport: false };
        mockColumns[5].groupTotalsFormatter = (totals: any) => `<b>Total: "${totals.sum.order}"</b>`;
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        service.init(gridStub, container);
        await service.exportToFile(mockExportTxtOptions);
        expect(spyDownload.mock.lastCall![0].content.split('\n').pop()).toBe(';;;;;<b>Total: "20"</b>');

        mockColumns[5].sanitizeDataExport = true;
        vi.spyOn(dataViewStub, 'getItem')
          .mockReturnValue(null)
          .mockReturnValueOnce(mockCollection[0])
          .mockReturnValueOnce(mockCollection[1])
          .mockReturnValueOnce(mockCollection[2])
          .mockReturnValueOnce(mockCollection[3]);
        await service.exportToFile(mockExportTxtOptions);
        expect(spyDownload.mock.lastCall![0].content.split('\n').pop()).toBe(';;;;;Total: "20"');
      });
    });

    describe('with Grouping and Translation', () => {
      let mockCollection: any[];
      let mockOrderGrouping: any;
      let mockItem1: any;
      let mockItem2: any;
      let mockGroup1: any;

      beforeEach(() => {
        mockGridOptions.enableGrouping = true;
        mockGridOptions.enableTranslate = true;
        mockGridOptions.textExportOptions = { sanitizeDataExport: true };

        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100, exportCsvForceToKeepAsString: true },
          { id: 'firstName', field: 'firstName', nameKey: 'FIRST_NAME', width: 100, formatter: myBoldHtmlFormatter },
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

      it(`should have a CSV export with grouping (same as the grid, WYSIWYG) when "enableGrouping" is set in the grid options and grouping are defined`, async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"Grouped By","User Id","First Name","Last Name","Position","Order"
          "Order: 20 (2 items)"
             "",="1E06","John","Z","Sales Rep.","10"
             "",="2B02","Jane","DOE","Finance Manager","10"
             "","","","","","20"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have a TXT export with grouping (same as the grid, WYSIWYG) when "enableGrouping" is set in the grid options and grouping are defined`, async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.txt', format: 'txt', mimeType: 'text/plain', useUtf8WithBom: true };
        const contentExpectation = `Grouped By;User Id;First Name;Last Name;Position;Order
          Order: 20 (2 items)
             ;=1E06;John;Z;Sales Rep.;10
             ;=2B02;Jane;DOE;Finance Manager;10
             ;;;;;20`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportTxtOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockTxtBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });
    });

    describe('with Multiple Columns Grouping (by Order then by LastName) and Translation', () => {
      let mockCollection: any[];
      let mockOrderGrouping: any;
      let mockItem1: any;
      let mockItem2: any;
      let mockGroup1: any;
      let mockGroup2: any;
      let mockGroup3: any;

      beforeEach(() => {
        mockGridOptions.enableGrouping = true;
        mockGridOptions.enableTranslate = true;
        mockGridOptions.textExportOptions = { sanitizeDataExport: true };

        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100, exportCsvForceToKeepAsString: true },
          { id: 'firstName', field: 'firstName', nameKey: 'FIRST_NAME', width: 100, formatter: myBoldHtmlFormatter },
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
        mockGroup2 = {
          collapsed: 0,
          count: 2,
          groupingKey: '10:|:Z',
          groups: null,
          level: 0,
          selectChecked: false,
          rows: [mockItem1, mockItem2],
          title: `Last Name: Z <span class="text-green">(1 items)</span>`,
          totals: { value: '10', __group: true, __groupTotals: true, group: {}, initialized: true, sum: { order: 10 } },
        };
        mockGroup3 = {
          collapsed: 0,
          count: 2,
          groupingKey: '10:|:Doe',
          groups: null,
          level: 0,
          selectChecked: false,
          rows: [mockItem1, mockItem2],
          title: `Last Name: Doe <span class="text-green">(1 items)</span>`,
          totals: { value: '10', __group: true, __groupTotals: true, group: {}, initialized: true, sum: { order: 10 } },
        };

        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
        mockCollection = [
          mockGroup1,
          mockGroup2,
          mockItem1,
          mockGroup3,
          mockItem2,
          { __groupTotals: true, initialized: true, sum: { order: 20 }, group: mockGroup1 },
          { __groupTotals: true, initialized: true, sum: { order: 10 }, group: mockGroup2 },
        ];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem')
          .mockReturnValue(null)
          .mockReturnValueOnce(mockCollection[0])
          .mockReturnValueOnce(mockCollection[1])
          .mockReturnValueOnce(mockCollection[2])
          .mockReturnValueOnce(mockCollection[3])
          .mockReturnValueOnce(mockCollection[4])
          .mockReturnValueOnce(mockCollection[5])
          .mockReturnValueOnce(mockCollection[6]);
        vi.spyOn(dataViewStub, 'getGrouping').mockReturnValue([mockOrderGrouping]);
      });

      it(`should have a CSV export with grouping (same as the grid, WYSIWYG) when "enableGrouping" is set in the grid options and grouping are defined`, async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"Grouped By","User Id","First Name","Last Name","Position","Order"
          "Order: 20 (2 items)"
          "     Last Name: Z (1 items)"
             "",="1E06","John","Z","Sales Rep.","10"
          "     Last Name: Doe (1 items)"
             "",="2B02","Jane","DOE","Finance Manager","10"
             "","","","","","20"
             "","","","","","10"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      it(`should have a TXT export with grouping (same as the grid, WYSIWYG) when "enableGrouping" is set in the grid options and grouping are defined`, async () => {
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.txt', format: 'txt', mimeType: 'text/plain', useUtf8WithBom: true };
        const contentExpectation = `Grouped By;User Id;First Name;Last Name;Position;Order
          Order: 20 (2 items)
            Last Name: Z (1 items)
            ;=1E06;John;Z;Sales Rep.;10
            Last Name: Doe (1 items)
             ;=2B02;Jane;DOE;Finance Manager;10
             ;;;;;20
             ;;;;;10`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportTxtOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockTxtBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });
    });

    describe('Grouped Column Header Titles', () => {
      let mockCollection: any[];

      beforeEach(() => {
        mockGridOptions.createPreHeaderPanel = true;
        mockGridOptions.showPreHeaderPanel = true;
        mockGridOptions.textExportOptions = { delimiterOverride: undefined };
        mockColumns = [
          { id: 'id', field: 'id', excludeFromExport: true },
          { id: 'firstName', field: 'firstName', width: 100, formatter: myBoldHtmlFormatter, columnGroup: 'User Profile' },
          {
            id: 'lastName',
            field: 'lastName',
            width: 100,
            columnGroup: 'User Profile',
            formatter: myBoldHtmlFormatter,
            exportCustomFormatter: myUppercaseFormatter,
            sanitizeDataExport: true,
            exportWithFormatter: true,
          },
          { id: 'userId', field: 'userId', name: 'User Id', width: 100, exportCsvForceToKeepAsString: true, columnGroup: 'Company Profile' },
          { id: 'position', field: 'position', width: 100, columnGroup: 'Company Profile' },
          {
            id: 'order',
            field: 'order',
            width: 100,
            exportWithFormatter: true,
            columnGroup: 'Sales',
            formatter: Formatters.multiple,
            params: { formatters: [myBoldHtmlFormatter, myCustomObjectFormatter] },
          },
        ] as Column[];

        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
        vi.spyOn(dataViewStub, 'getGrouping').mockReturnValue(null as any);
      });

      it('should export with grouped header titles showing up on first row', async () => {
        mockCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockCollection[0]);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Profile","User Profile","Company Profile","Company Profile","Sales"
          "FirstName","LastName","User Id","Position","Order"
          "John","Z",="1E06","SALES_REP","<b>10</b>"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });

      describe('with Translation', () => {
        let mockTranslateCollection: any[];

        beforeEach(() => {
          mockGridOptions.enableTranslate = true;
          mockGridOptions.translater = translateService;

          mockColumns = [
            { id: 'id', field: 'id', excludeFromExport: true },
            { id: 'firstName', nameKey: 'FIRST_NAME', width: 100, columnGroupKey: 'USER_PROFILE', formatter: myBoldHtmlFormatter },
            {
              id: 'lastName',
              field: 'lastName',
              nameKey: 'LAST_NAME',
              width: 100,
              columnGroupKey: 'USER_PROFILE',
              formatter: myBoldHtmlFormatter,
              exportCustomFormatter: myUppercaseFormatter,
              sanitizeDataExport: true,
              exportWithFormatter: true,
            },
            { id: 'userId', field: 'userId', name: 'User Id', width: 100, columnGroupKey: 'COMPANY_PROFILE', exportCsvForceToKeepAsString: true },
            {
              id: 'position',
              field: 'position',
              name: 'Position',
              width: 100,
              columnGroupKey: 'COMPANY_PROFILE',
              formatter: Formatters.translate,
              exportWithFormatter: true,
            },
            {
              id: 'order',
              field: 'order',
              width: 100,
              exportWithFormatter: true,
              columnGroupKey: 'SALES',
              formatter: Formatters.multiple,
              params: { formatters: [myBoldHtmlFormatter, myCustomObjectFormatter] },
            },
          ] as Column[];
          vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
        });

        afterEach(() => {
          vi.clearAllMocks();
        });

        it(`should have the LastName header title translated when defined as a "headerKey" and "translater" is set in grid option`, async () => {
          mockGridOptions.textExportOptions!.sanitizeDataExport = false;
          mockTranslateCollection = [{ id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 }];
          vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockTranslateCollection.length);
          vi.spyOn(dataViewStub, 'getItem').mockReturnValue(null).mockReturnValueOnce(mockTranslateCollection[0]);
          const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
          const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
          const spyDownload = vi.spyOn(service, 'startDownloadFile');

          const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
          const contentExpectation = `"User Profile","User Profile","Company Profile","Company Profile","Sales"
            "First Name","Last Name","User Id","Position","Order"
            "John","Z",="1E06","Sales Rep.","<b>10</b>"`;

          service.init(gridStub, container);
          await service.exportToFile(mockExportCsvOptions);

          expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
          expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
          expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
        });
      });
    });

    describe('grid with colspan', () => {
      let mockCollection;
      const oddMetatadata = { columns: { lastName: { colspan: 2 } } } as ItemMetadata;
      const evenMetatadata = { columns: { 0: { colspan: '*' } } } as ItemMetadata;

      beforeEach(() => {
        mockGridOptions.enableTranslate = true;
        mockGridOptions.translater = translateService;
        mockGridOptions.textExportOptions = {};
        mockGridOptions.createPreHeaderPanel = false;
        mockGridOptions.showPreHeaderPanel = false;

        mockColumns = [
          { id: 'userId', field: 'userId', name: 'User Id', width: 100, exportCsvForceToKeepAsString: true },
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
          { id: 'order', field: 'order', width: 100 },
        ] as Column[];

        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
      });

      afterEach(() => {
        vi.clearAllMocks();
      });

      it(`should export same colspan in the csv export as defined in the grid`, async () => {
        mockCollection = [
          { id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 },
          { id: 1, userId: '1E09', firstName: 'Jane', lastName: 'Doe', position: 'DEVELOPER', order: 15 },
          { id: 2, userId: '2ABC', firstName: 'Sponge', lastName: 'Bob', position: 'IT_ADMIN', order: 33 },
        ];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem')
          .mockReturnValue(null)
          .mockReturnValueOnce(mockCollection[0])
          .mockReturnValueOnce(mockCollection[1])
          .mockReturnValueOnce(mockCollection[2]);
        vi.spyOn(dataViewStub, 'getItemMetadata')
          .mockReturnValue(oddMetatadata)
          .mockReturnValueOnce(evenMetatadata)
          .mockReturnValueOnce(oddMetatadata)
          .mockReturnValueOnce(evenMetatadata);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","First Name","Last Name","Position","Order"
              ="1E06",,,,
              ="1E09","Jane","DOE",,"15"
              ="2ABC",,,,`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });
    });

    describe('grid with rowspan', () => {
      let mockCollection;
      const oddMetatadata = { columns: { userId: { colspan: 2, rowspan: 2 } } } as ItemMetadata;
      const evenMetatadata = { columns: { 1: { colspan: 1, rowspan: 3 } } } as ItemMetadata;

      beforeEach(() => {
        mockGridOptions.enableTranslate = true;
        mockGridOptions.translater = translateService;
        mockGridOptions.textExportOptions = {};
        mockGridOptions.createPreHeaderPanel = false;
        mockGridOptions.showPreHeaderPanel = false;
        mockGridOptions.enableCellRowSpan = true;

        mockColumns = [
          { id: 'userId', field: 'userId', name: 'User Id', width: 100, exportCsvForceToKeepAsString: true },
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
          { id: 'order', field: 'order', width: 100 },
        ] as Column[];

        vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(mockColumns);
      });

      afterEach(() => {
        vi.clearAllMocks();
      });

      it(`should export same rowspan in the csv export as defined in the grid`, async () => {
        mockCollection = [
          { id: 0, userId: '1E06', firstName: 'John', lastName: 'Z', position: 'SALES_REP', order: 10 },
          { id: 1, userId: '1E09', firstName: 'Jane', lastName: 'Doe', position: 'DEVELOPER', order: 15 },
          { id: 2, userId: '2ABC', firstName: 'Sponge', lastName: 'Bob', position: 'IT_ADMIN', order: 33 },
          { id: 3, userId: '3DEF', firstName: 'Mustafa', lastName: 'Smith', position: 'DEVELOPER', order: 35 },
        ];
        vi.spyOn(dataViewStub, 'getLength').mockReturnValue(mockCollection.length);
        vi.spyOn(dataViewStub, 'getItem')
          .mockReturnValue(null)
          .mockReturnValueOnce(mockCollection[0])
          .mockReturnValueOnce(mockCollection[1])
          .mockReturnValueOnce(mockCollection[2])
          .mockReturnValueOnce(mockCollection[3]);
        vi.spyOn(dataViewStub, 'getItemMetadata')
          .mockReturnValue(oddMetatadata)
          .mockReturnValueOnce(evenMetatadata)
          .mockReturnValueOnce(oddMetatadata)
          .mockReturnValueOnce(evenMetatadata);
        const pubSubSpy = vi.spyOn(pubSubServiceStub, 'publish');
        const spyUrlCreate = vi.spyOn(URL, 'createObjectURL');
        const spyDownload = vi.spyOn(service, 'startDownloadFile');
        vi.spyOn(gridStub, 'getParentRowSpanByCell')
          // 1st row
          .mockReturnValueOnce({ start: 0, end: 1, range: '0:1' })
          .mockReturnValueOnce({ start: 0, end: 1, range: '0:1' })
          .mockReturnValueOnce({ start: 0, end: 2, range: '0:2' })
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          // 2nd row
          .mockReturnValueOnce({ start: 0, end: 1, range: '0:1' })
          .mockReturnValueOnce(null)
          .mockReturnValueOnce({ start: 0, end: 2, range: '0:2' })
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          // 3rd row
          .mockReturnValueOnce({ start: 0, end: 1, range: '0:1' })
          .mockReturnValueOnce(null)
          .mockReturnValueOnce({ start: 0, end: 2, range: '0:2' })
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          // 4th row
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          // 5th row
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null)
          .mockReturnValueOnce(null);

        const optionExpectation = { filename: 'export.csv', format: 'csv', mimeType: 'text/plain', useUtf8WithBom: false };
        const contentExpectation = `"User Id","First Name","Last Name","Position","Order"
          ="1E06","John","Z","Sales Rep.","10"
          ,"Jane",,"Developer","15"
          ,"Sponge",,"IT Admin","33"
          ="3DEF",,"SMITH","Developer","35"`;

        service.init(gridStub, container);
        await service.exportToFile(mockExportCsvOptions);

        expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onAfterExportToTextFile', optionExpectation);
        expect(spyUrlCreate).toHaveBeenCalledWith(mockCsvBlob);
        expect(spyDownload).toHaveBeenCalledWith({ ...optionExpectation, content: removeMultipleSpaces(contentExpectation) });
      });
    });
  });

  describe('without Translater Service', () => {
    beforeEach(() => {
      translateService = undefined as any;
      service = new TextExportService();
    });

    it('should throw an error if "enableTranslate" is set but the Translater Service is null', () => {
      const gridOptionsMock = {
        enableTranslate: true,
        enableGridMenu: true,
        translater: undefined as any,
        gridMenu: { hideForceFitButton: false, hideSyncResizeButton: true, columnTitleKey: 'TITLE' },
      } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      expect(() => service.init(gridStub, container)).toThrow(
        '[Slickgrid-Universal] requires a Translate Service to be passed in the "translater" Grid Options when "enableTranslate" is enabled.'
      );
    });
  });
});
