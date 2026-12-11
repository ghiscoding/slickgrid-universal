/// <reference types="node" />

import type { BasePubSubService } from '@slickgrid-universal/event-pub-sub';
import { of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';

import { basicFetchStub } from '../../../../../test/httpClientStub.js';
import { RxJsResourceStub } from '../../../../../test/rxjsResourceStub.js';
import { SlickEvent, SlickEventData, type SlickDataView, type SlickGrid } from '../../core/index.js';
import { Editors } from '../../editors/index.js';
import type { SlickColumnPicker } from '../../extensions/slickColumnPicker.js';
import type { SlickHybridSelectionModel } from '../../extensions/slickHybridSelectionModel.js';
import type {
  BackendService,
  CheckboxSelectorOption,
  Column,
  CurrentColumn,
  CurrentFilter,
  CurrentPagination,
  CurrentPinning,
  CurrentRowSelection,
  CurrentSorter,
  Editor,
  GridOption,
  GridState,
  GridStateChange,
  RowDetailView,
  RowMoveManager,
  TreeToggleStateChange,
} from '../../interfaces/index.js';
import type { ExtensionService } from '../extension.service.js';
import type { FilterService } from '../filter.service.js';
import { GridStateService } from '../gridState.service.js';
import { SharedService } from '../shared.service.js';
import type { SortService } from '../sort.service.js';
import type { TreeDataService } from '../treeData.service.js';

vi.useFakeTimers();

const fnCallbacks: any = {};
const mockPubSub = {
  publish: vi.fn(),
  subscribe: (eventName, fn) => {
    if (Array.isArray(eventName)) {
      eventName.forEach((ev) => (fnCallbacks[ev as string] = fn));
    } else {
      fnCallbacks[eventName as string] = fn;
    }
  },
  unsubscribe: vi.fn(),
  unsubscribeAll: vi.fn(),
} as BasePubSubService;
vi.mock('@slickgrid-universal/event-pub-sub', () => ({
  PubSubService: () => mockPubSub,
}));

const gridOptionMock = {
  enableAutoResize: true,
  pinning: {
    columns: { left: [], right: [] },
    rows: { top: [], bottom: [] },
  },
} as GridOption;

const backendServiceStub = {
  getCurrentFilters: vi.fn(),
  getCurrentPagination: vi.fn(),
  getCurrentSorters: vi.fn(),
} as unknown as BackendService;

const dataViewStub = {
  getAllSelectedIds: vi.fn(),
  getAllSelectedFilteredIds: vi.fn(),
  getFilteredItems: vi.fn(),
  getGrouping: vi.fn(),
  mapIdsToRows: vi.fn(),
  mapRowsToIds: vi.fn(),
  onBeforePagingInfoChanged: new SlickEvent(),
  onPagingInfoChanged: new SlickEvent(),
  onSelectedRowIdsChanged: new SlickEvent(),
} as unknown as SlickDataView;

const gridStub = {
  autosizeColumns: vi.fn(),
  getData: () => dataViewStub,
  getScrollbarDimensions: vi.fn(),
  getOptions: () => gridOptionMock,
  getColumns: vi.fn(),
  getSelectionModel: vi.fn(),
  getSelectedRows: vi.fn(),
  setColumns: vi.fn(),
  getCellEditor: vi.fn(),
  getVisibleColumns: vi.fn(),
  setSelectedRows: vi.fn(),
  onColumnsReordered: new SlickEvent(),
  onColumnsResized: new SlickEvent(),
  onAfterUpdateColumns: new SlickEvent(),
  onSetOptions: new SlickEvent(),
  onSelectedRowsChanged: new SlickEvent(),
} as unknown as SlickGrid;

const extensionServiceStub = {
  getExtensionByName: (_name: string) => {},
} as ExtensionService;

const filterServiceStub = {} as FilterService;

const sortServiceStub = {} as SortService;

const treeDataServiceStub = {
  getCurrentToggleState: vi.fn(),
} as unknown as TreeDataService;

const hybridSelectionModelStub = {
  pluginName: 'HybridSelectionModel',
  constructor: vi.fn(),
  init: vi.fn(),
  destroy: vi.fn(),
  getSelectedRanges: vi.fn(),
  setSelectedRanges: vi.fn(),
  getSelectedRows: vi.fn(),
  setSelectedRows: vi.fn(),
  onSelectedRangesChanged: new SlickEvent(),
} as unknown as SlickHybridSelectionModel;

describe('GridStateService', () => {
  let service: GridStateService;
  let sharedService: SharedService;

  beforeEach(() => {
    sharedService = new SharedService();
    service = new GridStateService(extensionServiceStub, filterServiceStub, mockPubSub, sharedService, sortServiceStub, treeDataServiceStub);
    service.init(gridStub);
    vi.spyOn(gridStub, 'getSelectionModel').mockReturnValue(hybridSelectionModelStub);
  });

  afterEach(() => {
    service.dispose();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  describe('init method', () => {
    let slickgridEvent: SlickEvent;

    beforeEach(() => {
      slickgridEvent = new SlickEvent();
      gridOptionMock.enableSelection = false;
    });

    afterEach(() => {
      slickgridEvent.unsubscribe();
    });

    it('should have called the "subscribeToAllGridChanges" method while initializing', () => {
      const gridStateSpy = vi.spyOn(service, 'subscribeToAllGridChanges');
      const pubSubSpy = vi.spyOn(mockPubSub, 'subscribe');

      service.init(gridStub);
      vi.spyOn(gridStub, 'getSelectionModel').mockReturnValue(hybridSelectionModelStub);

      expect(gridStateSpy).toHaveBeenCalled();
      expect(pubSubSpy).toHaveBeenCalledTimes(7);
      // expect(pubSubSpy).toHaveBeenNthCalledWith(1, `onFilterChanged`, () => { });
    });

    it('should have called the "subscribeToAllGridChanges" method while initializing with Hybrid Selection is enabled', () => {
      vi.spyOn(gridStub, 'getSelectionModel').mockReturnValueOnce(hybridSelectionModelStub);
      vi.clearAllMocks();
      const gridStateSpy = vi.spyOn(service, 'subscribeToAllGridChanges');
      const pubSubSpy = vi.spyOn(mockPubSub, 'subscribe');

      gridOptionMock.enableSelection = true;
      service.init(gridStub);
      vi.spyOn(gridStub, 'getSelectionModel').mockReturnValueOnce(hybridSelectionModelStub);

      expect(gridStateSpy).toHaveBeenCalled();
      expect(pubSubSpy).toHaveBeenCalledTimes(7);
      // expect(pubSubSpy).toHaveBeenNthCalledWith(1, `onFilterChanged`, () => { });
    });

    describe('getCurrentColumns method', () => {
      afterEach(() => {
        vi.clearAllMocks();
      });

      it('should call "getCurrentColumns" and return empty array when no columns is defined', () => {
        const output = service.getCurrentColumns();
        expect(output).toEqual([]);
      });

      it('should call "getCurrentColumns" and return Columns without "hidden" prop by default when the method is called', () => {
        const columnsMock = [
          { id: 'field1', field: 'field1', width: 100, cssClass: 'red', hidden: true },
          { id: 'field2', field: 'field2', width: 150, headerCssClass: 'blue', hidden: true },
          { id: 'field3', field: 'field3', hidden: true },
        ] as Column[];
        const getColSpy = vi.spyOn(gridStub, 'getColumns').mockReturnValue(columnsMock);
        const getVisibleColSpy = vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(columnsMock);
        getColSpy.mockClear();

        const output = service.getCurrentColumns();

        expect(getColSpy).not.toHaveBeenCalled();
        expect(getVisibleColSpy).toHaveBeenCalled();
        expect(output).toEqual([
          { columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 },
          { columnId: 'field2', cssClass: '', headerCssClass: 'blue', width: 150 },
          { columnId: 'field3', cssClass: '', headerCssClass: '', width: 0 },
        ] as CurrentColumn[]);
      });

      it('should call "getCurrentColumns" and return Columns with "hidden" prop when the method is called with true as argument', () => {
        const columnsMock = [
          { id: 'field1', field: 'field1', width: 100, cssClass: 'red', hidden: true },
          { id: 'field2', field: 'field2', width: 150, headerCssClass: 'blue', hidden: false },
          { id: 'field3', field: 'field3', hidden: true },
        ] as Column[];
        const getColSpy = vi.spyOn(gridStub, 'getColumns').mockReturnValue(columnsMock);
        const getVisibleColSpy = vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(columnsMock);

        const output = service.getCurrentColumns(true);

        expect(getColSpy).toHaveBeenCalled();
        expect(getVisibleColSpy).not.toHaveBeenCalled();
        expect(output).toEqual([
          { columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100, hidden: true },
          { columnId: 'field2', cssClass: '', headerCssClass: 'blue', width: 150, hidden: false },
          { columnId: 'field3', cssClass: '', headerCssClass: '', width: 0, hidden: true },
        ] as CurrentColumn[]);
      });
    });

    describe('applyColumnLayout method', () => {
      const rowCheckboxColumnMock: Column = { id: '_checkbox_selector', field: '_checkbox_selector', minWidth: 50 };
      const rowDetailColumnMock: Column = { id: '_detail_selector', field: '_detail_selector', minWidth: 50 };
      const rowMoveColumnMock: Column = { id: '_move', field: '_move', minWidth: 50 };
      let presetColumnsMock: CurrentColumn[];
      let columnsWithoutCheckboxMock: Column[];
      let allColumnsMock: Column[];

      beforeEach(() => {
        allColumnsMock = [
          rowDetailColumnMock,
          rowMoveColumnMock,
          rowCheckboxColumnMock,
          { id: 'field1', field: 'field1', width: 100, cssClass: 'red' },
          { id: 'field2', field: 'field2', width: 150, headerCssClass: 'blue' },
          { id: 'field3', field: 'field3' },
        ] as Column[];
        columnsWithoutCheckboxMock = [
          {
            field: 'field2',
            headerCssClass: 'blue',
            id: 'field2',
            hidden: false,
            originalWidth: 150,
            width: 150,
          },
          {
            cssClass: 'red',
            field: 'field1',
            hidden: false,
            id: 'field1',
            originalWidth: 100,
            width: 100,
          },
          {
            field: 'field3',
            hidden: false,
            id: 'field3',
          },
        ] as Column[];
        presetColumnsMock = [
          { columnId: 'field2', originalWidth: 150, width: 150, headerCssClass: 'blue' },
          { columnId: 'field1', originalWidth: 100, width: 100, cssClass: 'red' },
          { columnId: 'field3' },
        ] as CurrentColumn[];
      });

      afterEach(() => {
        gridOptionMock.enableCheckboxSelector = false;
        gridOptionMock.enableRowDetailView = false;
        gridOptionMock.enableRowMoveManager = false;
        vi.clearAllMocks();
      });

      it('should call the method and expect slickgrid "setColumns" and "autosizeColumns" to be called with newest columns', () => {
        gridOptionMock.enableCheckboxSelector = true;
        gridOptionMock.enableRowDetailView = true;
        gridOptionMock.enableRowMoveManager = true;
        gridOptionMock.rowDetailView = { columnIndexPosition: 0 } as unknown as RowDetailView;
        gridOptionMock.rowMoveManager = { columnIndexPosition: 1 } as unknown as RowMoveManager;
        gridOptionMock.checkboxSelector = { columnIndexPosition: 2 } as unknown as CheckboxSelectorOption;

        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');
        const autoSizeSpy = vi.spyOn(gridStub, 'autosizeColumns');
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

        service.applyColumnLayout(presetColumnsMock);

        expect(setColsSpy).toHaveBeenCalledWith([...columnsWithoutCheckboxMock]);
        expect(autoSizeSpy).toHaveBeenCalled();
        expect(pubSubSpy).not.toHaveBeenCalledWith('onFullResizeByContentRequested');
      });

      it('should call the method and expect slickgrid "setColumns" and a pubsub event "onFullResizeByContentRequested" to be called with newest columns when "triggerAutoSizeColumns" is false and "enableAutoResizeColumnsByCellContent" is true', () => {
        gridOptionMock.enableAutoResizeColumnsByCellContent = true;
        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');
        const autoSizeSpy = vi.spyOn(gridStub, 'autosizeColumns');
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

        service.applyColumnLayout(presetColumnsMock, false);

        expect(setColsSpy).toHaveBeenCalledWith(columnsWithoutCheckboxMock);
        expect(autoSizeSpy).not.toHaveBeenCalled();
        expect(pubSubSpy).toHaveBeenCalledWith('onFullResizeByContentRequested', { caller: 'GridStateService' });
      });

      it('should call the method and expect slickgrid "setColumns" but WITHOUT triggering pubsub event "onFullResizeByContentRequested" because it requires "enableAutoResizeColumnsByCellContent: true" AND "autosizeColumnsByCellContentOnFirstLoad: false" because this method is never called on first page load', () => {
        gridOptionMock.enableAutoResizeColumnsByCellContent = true;
        gridOptionMock.autosizeColumnsByCellContentOnFirstLoad = true;
        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');
        const autoSizeSpy = vi.spyOn(gridStub, 'autosizeColumns');
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

        service.applyColumnLayout(presetColumnsMock, false);

        expect(setColsSpy).toHaveBeenCalledWith(columnsWithoutCheckboxMock);
        expect(autoSizeSpy).not.toHaveBeenCalled();
        expect(pubSubSpy).not.toHaveBeenCalledWith('onFullResizeByContentRequested', { caller: 'GridStateService' });
      });

      it('should call the method and expect slickgrid "setColumns" and a pubsub event "onFullResizeByContentRequested" to be called with newest columns when "triggerAutoSizeColumns" is false and 3rd is set to true', () => {
        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');
        const autoSizeSpy = vi.spyOn(gridStub, 'autosizeColumns');
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

        service.applyColumnLayout(presetColumnsMock, false, true);

        expect(setColsSpy).toHaveBeenCalledWith(columnsWithoutCheckboxMock);
        expect(autoSizeSpy).not.toHaveBeenCalled();
        expect(pubSubSpy).toHaveBeenCalledWith('onFullResizeByContentRequested', { caller: 'GridStateService' });
      });

      it('should call the method and expect only 1 method of slickgrid "setColumns" to be called when we define 2nd argument (triggerAutoSizeColumns) as False', () => {
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');
        const autoSizeSpy = vi.spyOn(gridStub, 'autosizeColumns');
        const presetColumnsMock = [
          { columnId: 'field2', width: 150, headerCssClass: 'blue' },
          { columnId: 'field1', width: 100, cssClass: 'red' },
          { columnId: 'field3' },
        ] as CurrentColumn[];

        service.applyColumnLayout(presetColumnsMock, false);

        expect(setColsSpy).toHaveBeenCalledWith(columnsWithoutCheckboxMock);
        expect(autoSizeSpy).not.toHaveBeenCalled();
      });

      it('should use columns already set in service when method is being called and grid.getColumns() returns an empty array', () => {
        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(columnsWithoutCheckboxMock).mockReturnValueOnce(columnsWithoutCheckboxMock);
        vi.spyOn(gridStub, 'getColumns').mockReturnValue([]);
        vi.spyOn(service, 'getColumns').mockReturnValueOnce([
          { id: 'field1', field: 'field1', width: 100, cssClass: 'red', hidden: true },
          { id: 'field2', field: 'field2', width: 150, headerCssClass: 'blue', hidden: true },
          { id: 'field3', field: 'field3', hidden: true },
        ] as unknown as Column[]);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');
        const autoSizeSpy = vi.spyOn(gridStub, 'autosizeColumns');
        const presetColumnsMock = [
          { columnId: 'field2', width: 150, headerCssClass: 'blue' },
          { columnId: 'field1', width: 100, cssClass: 'red' },
          { columnId: 'field3' },
        ] as CurrentColumn[];

        service.applyColumnLayout(presetColumnsMock, false);

        expect(setColsSpy).toHaveBeenCalledWith([
          {
            cssClass: undefined,
            field: 'field2',
            headerCssClass: 'blue',
            id: 'field2',
            hidden: false,
            originalWidth: 150,
            width: 150,
          },
          {
            cssClass: 'red',
            field: 'field1',
            hidden: false,
            headerCssClass: undefined,
            id: 'field1',
            originalWidth: 100,
            width: 100,
          },
          {
            cssClass: undefined,
            field: 'field3',
            hidden: false,
            headerCssClass: undefined,
            id: 'field3',
            originalWidth: undefined,
            width: undefined,
          },
        ]);
        expect(autoSizeSpy).not.toHaveBeenCalled();
      });

      it('should insert checkbox selector column at the correct position when "enableCheckboxSelector" is enabled', () => {
        gridOptionMock.enableCheckboxSelector = true;
        gridOptionMock.checkboxSelector = { columnIndexPosition: 0 } as unknown as CheckboxSelectorOption;

        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');

        service.applyColumnLayout(presetColumnsMock, false);

        const setColumnsArg = setColsSpy.mock.calls[0][0];
        expect(setColumnsArg).toEqual(expect.arrayContaining([expect.objectContaining({ id: '_checkbox_selector', field: '_checkbox_selector' })]));
        // checkbox selector should be present in the output
        const checkboxIndex = setColumnsArg.findIndex((col: Column) => col.id === '_checkbox_selector');
        expect(checkboxIndex).toBeGreaterThanOrEqual(0);
      });

      it('should insert row detail view column at the correct position when "enableRowDetailView" is enabled', () => {
        gridOptionMock.enableRowDetailView = true;
        gridOptionMock.rowDetailView = { columnIndexPosition: 0 } as unknown as RowDetailView;

        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');

        service.applyColumnLayout(presetColumnsMock, false);

        const setColumnsArg = setColsSpy.mock.calls[0][0];
        expect(setColumnsArg).toEqual(expect.arrayContaining([expect.objectContaining({ id: '_detail_selector', field: '_detail_selector' })]));
        // row detail should be present in the output
        const detailIndex = setColumnsArg.findIndex((col: Column) => col.id === '_detail_selector');
        expect(detailIndex).toBeGreaterThanOrEqual(0);
      });

      it('should insert row move manager column at the correct position when "enableRowMoveManager" is enabled', () => {
        gridOptionMock.enableRowMoveManager = true;
        gridOptionMock.rowMoveManager = { columnIndexPosition: 0 } as unknown as RowMoveManager;

        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');

        service.applyColumnLayout(presetColumnsMock, false);

        const setColumnsArg = setColsSpy.mock.calls[0][0];
        expect(setColumnsArg).toEqual(expect.arrayContaining([expect.objectContaining({ id: '_move', field: '_move' })]));
        // row move should be present in the output
        const moveIndex = setColumnsArg.findIndex((col: Column) => col.id === '_move');
        expect(moveIndex).toBeGreaterThanOrEqual(0);
      });

      it('should insert both checkbox selector and row detail columns when both features are enabled', () => {
        gridOptionMock.enableCheckboxSelector = true;
        gridOptionMock.enableRowDetailView = true;
        gridOptionMock.checkboxSelector = { columnIndexPosition: 0 } as unknown as CheckboxSelectorOption;
        gridOptionMock.rowDetailView = { columnIndexPosition: 1 } as unknown as RowDetailView;

        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');

        service.applyColumnLayout(presetColumnsMock, false);

        const setColumnsArg = setColsSpy.mock.calls[0][0];
        expect(setColumnsArg).toEqual(
          expect.arrayContaining([
            expect.objectContaining({ id: '_checkbox_selector', field: '_checkbox_selector' }),
            expect.objectContaining({ id: '_detail_selector', field: '_detail_selector' }),
          ])
        );
        // both dynamic columns should be present in the output
        const checkboxIndex = setColumnsArg.findIndex((col: Column) => col.id === '_checkbox_selector');
        const detailIndex = setColumnsArg.findIndex((col: Column) => col.id === '_detail_selector');
        expect(checkboxIndex).toBeGreaterThanOrEqual(0);
        expect(detailIndex).toBeGreaterThanOrEqual(0);
      });

      it('should insert all three dynamic columns (checkbox selector, row detail, and row move) when all features are enabled', () => {
        gridOptionMock.enableCheckboxSelector = true;
        gridOptionMock.enableRowDetailView = true;
        gridOptionMock.enableRowMoveManager = true;
        gridOptionMock.checkboxSelector = { columnIndexPosition: 0 } as unknown as CheckboxSelectorOption;
        gridOptionMock.rowDetailView = { columnIndexPosition: 1 } as unknown as RowDetailView;
        gridOptionMock.rowMoveManager = { columnIndexPosition: 2 } as unknown as RowMoveManager;

        vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(allColumnsMock);
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(allColumnsMock);
        const setColsSpy = vi.spyOn(gridStub, 'setColumns');

        service.applyColumnLayout(presetColumnsMock, false);

        const setColumnsArg = setColsSpy.mock.calls[0][0];
        expect(setColumnsArg).toEqual(
          expect.arrayContaining([
            expect.objectContaining({ id: '_checkbox_selector', field: '_checkbox_selector' }),
            expect.objectContaining({ id: '_detail_selector', field: '_detail_selector' }),
            expect.objectContaining({ id: '_move', field: '_move' }),
          ])
        );
        // all three dynamic columns should be present in the output
        const checkboxIndex = setColumnsArg.findIndex((col: Column) => col.id === '_checkbox_selector');
        const detailIndex = setColumnsArg.findIndex((col: Column) => col.id === '_detail_selector');
        const moveIndex = setColumnsArg.findIndex((col: Column) => col.id === '_move');
        expect(checkboxIndex).toBeGreaterThanOrEqual(0);
        expect(detailIndex).toBeGreaterThanOrEqual(0);
        expect(moveIndex).toBeGreaterThanOrEqual(0);
      });
    });

    describe('bindExtensionAddonEventToGridStateChange tests', () => {
      it('should subscribe to some Extension Addon SlickGrid events and expect the event to be triggered when a notify is triggered after service was initialized', () => {
        const instanceMock = { onColumnsChanged: slickgridEvent };
        const columnsMock = [{ id: 'field1', field: 'field1', width: 100, cssClass: 'red' }] as Column[];
        const associatedColumnsMock = [{ columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 }] as CurrentColumn[];
        const extensionMock = { name: 'columnPicker', addon: instanceMock, instance: instanceMock as SlickColumnPicker, class: null };
        const gridStateMock = { columns: associatedColumnsMock, filters: [], sorters: [] } as GridState;
        const stateChangeMock = { change: { newValues: associatedColumnsMock, type: 'columns' }, gridState: gridStateMock } as GridStateChange;

        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
        const gridStateSpy = vi.spyOn(service, 'getCurrentGridState').mockReturnValue(gridStateMock);
        const extensionSpy = vi.spyOn(extensionServiceStub, 'getExtensionByName').mockReturnValue(extensionMock as any);

        service.init(gridStub);
        vi.spyOn(gridStub, 'getSelectionModel').mockReturnValue(hybridSelectionModelStub);
        slickgridEvent.notify({ columns: columnsMock }, new SlickEventData(), gridStub);

        expect(gridStateSpy).toHaveBeenCalled();
        expect(pubSubSpy).toHaveBeenNthCalledWith(1, `onGridStateChanged`, stateChangeMock);
        expect(extensionSpy).toHaveBeenCalledWith('columnPicker');
        expect(extensionSpy).toHaveBeenLastCalledWith('gridMenu');
      });
    });

    describe('bindSlickGridColumnChangeEventToGridStateChange tests', () => {
      it('should subscribe to some SlickGrid events and expect the event to be triggered when a notify is triggered after service was initialized', () => {
        const columnsMock = [{ id: 'field1', field: 'field1', width: 100, cssClass: 'red' }] as Column[];
        const associatedColumnsMock = [{ columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 }] as CurrentColumn[];
        const gridStateMock = { columns: associatedColumnsMock, filters: [], sorters: [] } as GridState;
        const stateChangeMock = { change: { newValues: associatedColumnsMock, type: 'columns' }, gridState: gridStateMock } as GridStateChange;

        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
        const gridColumnSpy = vi.spyOn(gridStub, 'getColumns').mockReturnValue(columnsMock);
        const gridColumnReorderSpy = vi.spyOn(gridStub.onColumnsReordered, 'subscribe');
        const gridColumnResizeSpy = vi.spyOn(gridStub.onColumnsResized, 'subscribe');
        const gridStateSpy = vi.spyOn(service, 'getCurrentGridState').mockReturnValue(gridStateMock);

        service.init(gridStub);
        vi.spyOn(gridStub, 'getSelectionModel').mockReturnValue(hybridSelectionModelStub);
        gridStub.onColumnsReordered.notify({ impactedColumns: columnsMock, previousColumnOrder: [], grid: gridStub }, new SlickEventData(), gridStub);
        service.resetColumns();

        expect(gridColumnSpy).toHaveBeenCalled();
        expect(gridColumnReorderSpy).toHaveBeenCalled();
        expect(gridColumnResizeSpy).toHaveBeenCalled();
        expect(gridStateSpy).toHaveBeenCalled();
        expect(pubSubSpy).toHaveBeenNthCalledWith(1, `onGridStateChanged`, stateChangeMock);
      });
    });

    describe('bindSlickGridOnSetOptionsEventToGridStateChange tests', () => {
      it('should subscribe to some SlickGrid events and expect the event to be triggered when a notify is triggered after service was initialized', () => {
        const mockGridOptionsBefore = { pinning: { columns: { left: [], right: [] }, rows: { top: [], bottom: [] } } } as GridOption;
        const mockGridOptionsAfter = { pinning: { columns: { left: ['field1'], right: [] }, rows: { top: [], bottom: [] } } } as GridOption;
        const gridStateMock = { pinning: mockGridOptionsBefore, columns: [], filters: [], sorters: [] } as GridState;
        const stateChangeMock = {
          change: { newValues: mockGridOptionsAfter.pinning, type: 'pinning' },
          gridState: gridStateMock,
        } as GridStateChange;
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
        const gridStateSpy = vi.spyOn(service, 'getCurrentGridState').mockReturnValue(gridStateMock);
        vi.spyOn(gridStub, 'getColumns')
          .mockReturnValueOnce([])
          .mockReturnValue([{ id: 'field1', field: 'field1', pinned: 'left' }] as Column[]);

        service.init(gridStub);
        gridStub.onSetOptions.notify({ optionsBefore: mockGridOptionsBefore, optionsAfter: mockGridOptionsAfter, grid: gridStub }, new SlickEventData());
        vi.runAllTicks();

        expect(gridStateSpy).toHaveBeenCalled();
        expect(pubSubSpy).toHaveBeenCalledWith(`onGridStateChanged`, stateChangeMock);
      });
    });
  });

  describe('getAssociatedCurrentColumns method', () => {
    it('should call "getAssociatedCurrentColumns" and expect "getCurrentColumns" to return current cached Columns', () => {
      const columnsMock = [
        { id: 'field1', field: 'field1', width: 100, cssClass: 'red' },
        { id: 'field2', field: 'field2', width: 150, headerCssClass: 'blue', pinned: 'left' },
        { id: 'field3', field: 'field3' },
      ] as Column[];
      const associatedColumnsMock = [
        { columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 },
        { columnId: 'field2', cssClass: '', headerCssClass: 'blue', width: 150 },
        { columnId: 'field3', cssClass: '', headerCssClass: '', width: 0 },
      ] as CurrentColumn[];
      vi.spyOn(gridStub, 'getColumns').mockReturnValue(columnsMock);
      vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(columnsMock);

      const associatedColumns = service.getAssociatedCurrentColumns(columnsMock);
      const currentColumns = service.getCurrentColumns();

      expect(associatedColumns).toEqual(associatedColumnsMock);
      expect(currentColumns).toEqual(associatedColumnsMock);
    });

    it('should serialize pinning on all four sides only in GridState.pinning, including hidden pinned columns', () => {
      const columns = [
        { id: 'field1', field: 'field1', pinned: 'left', hidden: true },
        { id: 'field2', field: 'field2' },
        { id: 'field3', field: 'field3', pinned: 'right' },
      ] as Column[];
      const rows = { top: [0, 'first-row'], bottom: [{ id: 99 }, { id: 'last-row' }] };
      vi.spyOn(gridStub, 'getColumns').mockReturnValue(columns);
      vi.spyOn(gridStub, 'getOptions').mockReturnValue({ pinning: { rows } } as GridOption);
      vi.spyOn(service, 'getCurrentFilters').mockReturnValue([]);
      vi.spyOn(service, 'getCurrentSorters').mockReturnValue([]);

      const state = service.getCurrentGridState(true);

      expect(state.columns).toEqual([
        { columnId: 'field1', cssClass: '', headerCssClass: '', width: 0, hidden: true },
        { columnId: 'field2', cssClass: '', headerCssClass: '', width: 0, hidden: undefined },
        { columnId: 'field3', cssClass: '', headerCssClass: '', width: 0, hidden: undefined },
      ]);
      expect(state.pinning).toEqual({ columns: { left: ['field1'], right: ['field3'] }, rows });
    });

    it('includes serializable state contributed by external resources', () => {
      sharedService.externalRegisteredResources = [{ pluginName: 'OptionalPlugin', getGridState: () => ({ definitions: [{ id: 'calculated-1' }] }) }];
      vi.spyOn(gridStub, 'getColumns').mockReturnValue([]);
      vi.spyOn(service, 'getCurrentFilters').mockReturnValue([]);
      vi.spyOn(service, 'getCurrentSorters').mockReturnValue([]);

      expect(service.getCurrentGridState().extensions).toEqual({ OptionalPlugin: { definitions: [{ id: 'calculated-1' }] } });
    });
  });

  describe('getCurrentPinning method', () => {
    it.each([undefined, { columns: { left: 0, right: 1 } }])('should return numeric column IDs as strings with configuration %j', (pinning) => {
      vi.spyOn(gridStub, 'getColumns').mockReturnValueOnce([
        { id: 1, field: 'field1', pinned: 'left' },
        { id: 'center', field: 'field2' },
        { id: 100, field: 'field3', pinned: 'right' },
      ] as Column[]);
      vi.spyOn(gridStub, 'getOptions').mockReturnValueOnce({ pinning } as GridOption);

      expect(service.getCurrentPinning()).toEqual({
        columns: { left: ['1'], right: ['100'] },
        rows: { top: [], bottom: [] },
      });
    });

    it('should return four empty arrays when there is no pinning', () => {
      vi.spyOn(gridStub, 'getColumns').mockReturnValueOnce([]);
      vi.spyOn(gridStub, 'getOptions').mockReturnValueOnce({});

      expect(service.getCurrentPinning()).toEqual({
        columns: { left: [], right: [] },
        rows: { top: [], bottom: [] },
      });
    });
  });

  describe('getAssociatedGridColumns method', () => {
    it('should call "getAssociatedGridColumns" and return empty array when empty array is provided as current columns', () => {
      const associatedGridColumns = service.getAssociatedGridColumns(gridStub, []);
      const columns = service.getColumns();

      expect(associatedGridColumns).toEqual([]);
      expect(columns).toEqual([]);
    });

    it('should call "getAssociatedGridColumns" and return empty array when empty array is provided as current columns', () => {
      const columnsMock = [
        { id: 'field1', field: 'field1', width: 100, cssClass: 'red' },
        { id: 'field2', field: 'field2', width: 150, headerCssClass: 'blue' },
        { id: 'field3', field: 'field3' },
      ] as Column[];
      const currentColumnsMock = [
        { columnId: 'field1', cssClass: 'purple', headerCssClass: 'custom-hdr', width: 100 },
        { columnId: 'field2', cssClass: '', width: 150 },
        { columnId: 'field3', cssClass: '', headerCssClass: '', width: 0 },
      ] as CurrentColumn[];
      vi.spyOn(gridStub, 'getColumns').mockReturnValue(columnsMock);

      const associatedGridColumns = service.getAssociatedGridColumns(gridStub, currentColumnsMock);
      const columns = service.getColumns();

      // cssClass: red will change to purple and headerCssClass will remain blue when defined in either
      expect(associatedGridColumns).toEqual([
        { id: 'field1', field: 'field1', width: 100, cssClass: 'purple', hidden: false, headerCssClass: 'custom-hdr' },
        { id: 'field2', field: 'field2', width: 150, cssClass: undefined, hidden: false, headerCssClass: 'blue' },
        { id: 'field3', field: 'field3', width: 0, cssClass: undefined, hidden: false, headerCssClass: undefined },
      ]);
      expect(columns).toEqual([
        { id: 'field1', field: 'field1', width: 100, cssClass: 'purple', hidden: false, headerCssClass: 'custom-hdr' },
        { id: 'field2', field: 'field2', width: 150, cssClass: undefined, hidden: false, headerCssClass: 'blue' },
        { id: 'field3', field: 'field3', width: 0, cssClass: undefined, hidden: false, headerCssClass: undefined },
      ]);
    });

    it('should ignore duplicate pinning from older column presets and preserve column definition pinning', () => {
      vi.spyOn(gridStub, 'getColumns').mockReturnValueOnce([{ id: 'field1', field: 'field1', pinned: 'right' }] as Column[]);
      const presetColumns = JSON.parse('[{"columnId":"field1","width":150,"pinned":"left"}]') as CurrentColumn[];

      const columns = service.getAssociatedGridColumns(gridStub, presetColumns);

      expect(columns).toEqual([expect.objectContaining({ id: 'field1', width: 150, pinned: 'right' })]);
    });
  });

  describe('getCurrentGrouping method', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should call "getCurrentGrouping" and return null when grouping is not enabled', () => {
      const gridOptionsMock = { enableGrouping: false, enableDraggableGrouping: false } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValueOnce(gridOptionsMock);

      const output = service.getCurrentGrouping();
      expect(output).toBeNull();
    });

    it('should call "getCurrentGrouping" and return grouped column Ids when enabled and Grouping getter are defined as strings', () => {
      const gridOptionsMock = { enableGrouping: true, enableDraggableGrouping: false } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      vi.spyOn(dataViewStub, 'getGrouping').mockReturnValue([{ getter: 'duration' }, { getter: 'active' }]);

      const output = service.getCurrentGrouping();
      const gridState = service.getCurrentGridState();

      expect(output).toEqual(['duration', 'active']);
      expect(gridState.grouping).toEqual(['duration', 'active']);
    });

    it('should call "getCurrentGrouping" and return grouped column Ids when enabled and DraggableGrouping getter are defined as strings', () => {
      const gridOptionsMock = { enableGrouping: false, enableDraggableGrouping: true } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      vi.spyOn(dataViewStub, 'getGrouping').mockReturnValue([{ getter: 'duration' }, { getter: 'active' }]);

      const output = service.getCurrentGrouping();
      const gridState = service.getCurrentGridState();

      expect(output).toEqual(['duration', 'active']);
      expect(gridState.grouping).toEqual(['duration', 'active']);
    });
  });

  describe('getCurrentPagination method', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should call "getCurrentPagination" and return null when no BackendService is used', () => {
      const output = service.getCurrentPagination();
      expect(output).toBeNull();
    });

    it('should call "getCurrentPagination" and return Pagination when using a Local Grid', () => {
      const gridOptionsMock = { enablePagination: true } as GridOption;
      const paginationMock = { pageNumber: 2, pageSize: 50 } as CurrentPagination;
      const gridSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      sharedService.currentPagination = paginationMock;

      const output = service.getCurrentPagination();

      expect(gridSpy).toHaveBeenCalled();
      expect(output).toBe(paginationMock);
    });

    it('should call "getCurrentPagination" and return Pagination when a BackendService is used', () => {
      const gridOptionsMock = { backendServiceApi: { service: backendServiceStub }, enablePagination: true } as GridOption;
      const paginationMock = { pageNumber: 2, pageSize: 50 } as CurrentPagination;
      const gridSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      const backendSpy = vi.spyOn(backendServiceStub, 'getCurrentPagination');
      (backendSpy as Mock).mockReturnValue(paginationMock);

      const output = service.getCurrentPagination();

      expect(gridSpy).toHaveBeenCalled();
      expect(backendSpy).toHaveBeenCalled();
      expect(output).toBe(paginationMock);
    });

    it('should call "getCurrentGridState" method and return Pagination', () => {
      const gridOptionsMock = {
        enablePagination: true,
        pinning: { columns: { left: [], right: [] }, rows: { top: [], bottom: [] } },
        enableTreeData: true,
      } as GridOption;
      const paginationMock = { pageNumber: 2, pageSize: 50 } as CurrentPagination;
      const columnMock = [{ columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 }] as CurrentColumn[];
      const filterMock = [{ columnId: 'field1', operator: 'EQ', searchTerms: [] }] as CurrentFilter[];
      const sorterMock = [
        { columnId: 'field1', direction: 'ASC' },
        { columnId: 'field2', direction: 'DESC' },
      ] as CurrentSorter[];
      const pinningMock = { columns: { left: [], right: [] }, rows: { top: [], bottom: [] } } as CurrentPinning;
      const treeDataMock = { type: 'full-expand', previousFullToggleType: 'full-expand', toggledItems: null } as TreeToggleStateChange;

      vi.spyOn(SharedService.prototype, 'gridOptions', 'get').mockReturnValue(gridOptionsMock);
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      const columnSpy = vi.spyOn(service, 'getCurrentColumns').mockReturnValue(columnMock);
      const filterSpy = vi.spyOn(service, 'getCurrentFilters').mockReturnValue(filterMock);
      const sorterSpy = vi.spyOn(service, 'getCurrentSorters').mockReturnValue(sorterMock);
      const paginationSpy = vi.spyOn(service, 'getCurrentPagination').mockReturnValue(paginationMock);
      const treeDataSpy = vi.spyOn(service, 'getCurrentTreeDataToggleState').mockReturnValue(treeDataMock);

      const output = service.getCurrentGridState();

      expect(columnSpy).toHaveBeenCalled();
      expect(filterSpy).toHaveBeenCalled();
      expect(sorterSpy).toHaveBeenCalled();
      expect(paginationSpy).toHaveBeenCalled();
      expect(treeDataSpy).toHaveBeenCalled();
      expect(output).toEqual({
        columns: columnMock,
        filters: filterMock,
        sorters: sorterMock,
        pagination: paginationMock,
        pinning: pinningMock,
        treeData: treeDataMock,
      } as GridState);
    });
  });

  describe('getCurrentRowSelections method', () => {
    let pinningMock: CurrentPinning;

    beforeEach(() => {
      vi.clearAllMocks();
      pinningMock = { columns: { left: [], right: [] }, rows: { top: [], bottom: [] } } as CurrentPinning;
    });

    it('should return null when "enableCheckboxSelector" flag is disabled', () => {
      const gridOptionsMock = { enableCheckboxSelector: false, enableSelection: false, pinning: pinningMock } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      const output = service.getCurrentRowSelections();

      expect(output).toBeNull();
    });

    it('should call "getCurrentGridState" method and return the Row Selection when either "enableCheckboxSelector" or "enableSelection" flag is enabled', () => {
      const selectedGridRows = [2];
      const selectedRowIds = [99];
      const gridOptionsMock = { enableCheckboxSelector: true, pinning: pinningMock } as GridOption;
      vi.spyOn(gridStub, 'getSelectedRows').mockReturnValue(selectedGridRows);
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      const columnMock = [{ columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 }] as CurrentColumn[];
      const filterMock = [{ columnId: 'field1', operator: 'EQ', searchTerms: [] }] as CurrentFilter[];
      const sorterMock = [
        { columnId: 'field1', direction: 'ASC' },
        { columnId: 'field2', direction: 'DESC' },
      ] as CurrentSorter[];
      const selectionMock = { gridRowIndexes: selectedGridRows, dataContextIds: selectedRowIds } as CurrentRowSelection;

      const columnSpy = vi.spyOn(service, 'getCurrentColumns').mockReturnValue(columnMock);
      const filterSpy = vi.spyOn(service, 'getCurrentFilters').mockReturnValue(filterMock);
      const sorterSpy = vi.spyOn(service, 'getCurrentSorters').mockReturnValue(sorterMock);
      const selectionSpy = vi.spyOn(service, 'getCurrentRowSelections').mockReturnValue(selectionMock);

      const output = service.getCurrentGridState();

      expect(columnSpy).toHaveBeenCalled();
      expect(filterSpy).toHaveBeenCalled();
      expect(sorterSpy).toHaveBeenCalled();
      expect(selectionSpy).toHaveBeenCalled();
      expect(output).toEqual({ columns: columnMock, filters: filterMock, sorters: sorterMock, rowSelection: selectionMock, pinning: pinningMock } as GridState);
    });

    it('should call the "mapIdsToRows" from the DataView and get the data IDs from the "selectedRowDataContextIds" array', () => {
      const mockRowIndexes = [3, 44];
      const mockRowIds = [333, 444];
      vi.spyOn(dataViewStub, 'getAllSelectedIds').mockReturnValue(mockRowIds);
      vi.spyOn(dataViewStub, 'getAllSelectedFilteredIds').mockReturnValue(mockRowIds);
      vi.spyOn(gridStub, 'getSelectedRows').mockReturnValue(mockRowIndexes);

      service.selectedRowDataContextIds = mockRowIds;
      const output = service.getCurrentRowSelections();

      expect(output).toEqual({ gridRowIndexes: mockRowIndexes, dataContextIds: mockRowIds, filteredDataContextIds: mockRowIds });
    });
  });

  describe('Row Selection - bindSlickGridRowSelectionToGridStateChange method', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    describe('with Pagination', () => {
      let pinningMock: CurrentPinning;
      beforeEach(() => {
        vi.clearAllMocks();
        service.dispose();
        pinningMock = { columns: { left: [], right: [] }, rows: { top: [], bottom: [] } } as CurrentPinning;
        const gridOptionsMock = { enablePagination: true, enableSelection: true, pinning: pinningMock } as GridOption;
        vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
        vi.spyOn(SharedService.prototype, 'gridOptions', 'get').mockReturnValue(gridOptionsMock);
      });

      it('should set new rows in the "selectedRowDataContextIds" setter when "onSelectedRowIdsChanged" is triggered with new selected row additions', () => {
        const mockPreviousDataIds = [333, 777];
        const mockNewRowIndexes = [3, 77, 55];
        const mockNewDataIds = [333, 777, 555];
        const columnMock = [{ columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 }] as CurrentColumn[];
        const paginationMock = { pageNumber: 3, pageSize: 25 } as CurrentPagination;

        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
        vi.spyOn(service, 'getCurrentColumns').mockReturnValue(columnMock);
        vi.spyOn(service, 'getCurrentPagination').mockReturnValue(paginationMock);
        vi.spyOn(dataViewStub, 'getAllSelectedIds').mockReturnValue(mockNewDataIds);
        vi.spyOn(dataViewStub, 'getAllSelectedFilteredIds').mockReturnValue(mockNewDataIds);
        vi.spyOn(gridStub, 'getSelectedRows').mockReturnValue(mockNewRowIndexes);

        service.init(gridStub);
        service.selectedRowDataContextIds = mockPreviousDataIds;

        dataViewStub.onSelectedRowIdsChanged.notify({
          rows: mockNewRowIndexes,
          filteredIds: mockNewDataIds,
          ids: mockNewDataIds,
          selectedRowIds: mockNewDataIds,
          dataView: dataViewStub,
          grid: gridStub,
        });

        vi.runAllTimers();

        expect(service.selectedRowDataContextIds).toEqual(mockNewDataIds);
        expect(pubSubSpy).toHaveBeenCalledWith(`onGridStateChanged`, {
          change: {
            newValues: { gridRowIndexes: mockNewRowIndexes, dataContextIds: mockNewDataIds, filteredDataContextIds: mockNewDataIds },
            type: 'rowSelection',
          },
          gridState: {
            columns: columnMock,
            filters: null,
            sorters: null,
            pagination: paginationMock,
            pinning: pinningMock,
            rowSelection: { gridRowIndexes: mockNewRowIndexes, dataContextIds: mockNewDataIds, filteredDataContextIds: mockNewDataIds },
          },
        });
      });
    });
  });

  describe('getCurrentSorters method', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it('should return null when no BackendService is used and SortService is missing the "getCurrentLocalSorters" method', () => {
      const gridSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue({});

      const output = service.getCurrentSorters();

      expect(gridSpy).toHaveBeenCalled();
      expect(output).toBeNull();
    });

    it('should return Sorters when a BackendService is used', () => {
      const gridOptionsMock = { backendServiceApi: { service: backendServiceStub } } as GridOption;
      const sorterMock = [
        { columnId: 'field1', direction: 'ASC' },
        { columnId: 'field2', direction: 'DESC' },
      ] as CurrentSorter[];
      const gridSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      const backendSpy = vi.spyOn(backendServiceStub, 'getCurrentSorters');
      (backendSpy as Mock).mockReturnValue(sorterMock);

      const output = service.getCurrentSorters();

      expect(gridSpy).toHaveBeenCalled();
      expect(backendSpy).toHaveBeenCalled();
      expect(output).toBe(sorterMock);
    });

    it('should return Sorters when Local grid is set and no BackendService is used', () => {
      const sorterMock = [
        { columnId: 'field1', direction: 'ASC' },
        { columnId: 'field2', direction: 'DESC' },
      ] as CurrentSorter[];
      sortServiceStub.getCurrentLocalSorters = () => sorterMock;
      const gridSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue({});
      const sortSpy = vi.spyOn(sortServiceStub, 'getCurrentLocalSorters').mockReturnValue(sorterMock);

      const output = service.getCurrentSorters();

      expect(gridSpy).toHaveBeenCalled();
      expect(sortSpy).toHaveBeenCalled();
      expect(output).toBe(sorterMock);
    });
  });

  describe('getCurrentTreeDataToggleState method', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it('should return null when Tree Data is not enabled', () => {
      const gridSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue({ enableTreeData: false });

      const output = service.getCurrentTreeDataToggleState();

      expect(gridSpy).toHaveBeenCalled();
      expect(output).toBeNull();
    });

    it('should expect Tree Data "getCurrentTreeDataToggleState" method to be called', () => {
      vi.spyOn(gridStub, 'getOptions').mockReturnValue({ enableTreeData: true });
      const treeDataMock = { type: 'full-expand', previousFullToggleType: 'full-expand', toggledItems: null } as TreeToggleStateChange;
      const getToggleSpy = vi.spyOn(treeDataServiceStub, 'getCurrentToggleState').mockReturnValue(treeDataMock);

      const output = service.getCurrentTreeDataToggleState();

      expect(getToggleSpy).toHaveBeenCalled();
      expect(output).toEqual(treeDataMock);
    });
  });

  describe('getCurrentFilters method', () => {
    afterEach(() => {
      gridStub.getOptions = () => gridOptionMock;
    });

    it('should return null when no BackendService is used and FilterService is missing the "getCurrentLocalFilters" method', () => {
      gridStub.getOptions = () => undefined as any;
      const output = service.getCurrentFilters();
      expect(output).toBeNull();
    });

    it('should return null when no BackendService is used and FilterService is missing the "getCurrentLocalFilters" method', () => {
      const gridSpy = vi.spyOn(gridStub, 'getOptions');

      const output = service.getCurrentFilters();

      expect(gridSpy).toHaveBeenCalled();
      expect(output).toBeNull();
    });

    it('should return null when no BackendService is used and FilterService is missing the "getCurrentLocalFilters" method', () => {
      const gridSpy = vi.spyOn(gridStub, 'getOptions');

      const output = service.getCurrentFilters();

      expect(gridSpy).toHaveBeenCalled();
      expect(output).toBeNull();
    });

    it('should return Sorters when a BackendService is used', () => {
      const gridOptionsMock = { backendServiceApi: { service: backendServiceStub } } as GridOption;
      const filterMock = [
        { columnId: 'field1', operator: 'EQ', searchTerms: [] },
        { columnId: 'field2', operator: '>=', searchTerms: [2] },
      ] as CurrentFilter[];
      const gridSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      const backendSpy = vi.spyOn(backendServiceStub, 'getCurrentFilters');
      (backendSpy as Mock).mockReturnValue(filterMock);

      const output = service.getCurrentFilters();

      expect(gridSpy).toHaveBeenCalled();
      expect(backendSpy).toHaveBeenCalled();
      expect(output).toBe(filterMock);
    });

    it('should return Sorters when Local grid is set and no BackendService is used', () => {
      const filterMock = [
        { columnId: 'field1', operator: 'EQ', searchTerms: [] },
        { columnId: 'field2', operator: '>=', searchTerms: [2] },
      ] as CurrentFilter[];
      filterServiceStub.getCurrentLocalFilters = () => filterMock;
      const gridSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue({});
      const filterSpy = vi.spyOn(filterServiceStub, 'getCurrentLocalFilters').mockReturnValue(filterMock);

      const output = service.getCurrentFilters();

      expect(gridSpy).toHaveBeenCalled();
      expect(filterSpy).toHaveBeenCalled();
      expect(output).toBe(filterMock);
    });
  });

  describe('needToPreserveRowSelection method', () => {
    it('should return false when there are no "dataView" property defined in the grid options', () => {
      const gridOptionsMock = { dataView: null } as unknown as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      const output = service.needToPreserveRowSelection();

      expect(output).toBe(false);
    });

    it('should return false when "dataView" property is defined in the grid options with "syncGridSelection" property', () => {
      const gridOptionsMock = { dataView: null } as unknown as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      const output = service.needToPreserveRowSelection();

      expect(output).toBe(false);
    });

    it('should return true when the "dataView" grid option is a boolean and is set to True', () => {
      const gridOptionsMock = { dataView: { syncGridSelection: true }, enableSelection: true } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      const output = service.needToPreserveRowSelection();

      expect(output).toBe(true);
    });

    it('should return false when using BackendServiceApi and the "dataView" grid option is a boolean and is set to True but "syncGridSelectionWithBackendService" is disabled', () => {
      const gridOptionsMock = {
        dataView: { syncGridSelection: true, syncGridSelectionWithBackendService: false },
        backendServiceApi: {
          service: backendServiceStub,
          process: vi.fn(),
        },
        enableSelection: true,
      } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      const output = service.needToPreserveRowSelection();

      expect(output).toBe(false);
    });

    it('should return true when using BackendServiceApi and the "dataView" grid option is a boolean and is set to True but "syncGridSelectionWithBackendService" is enabled', () => {
      const gridOptionsMock = {
        dataView: { syncGridSelection: true, syncGridSelectionWithBackendService: true },
        backendServiceApi: {
          service: backendServiceStub,
          process: vi.fn(),
        },
        enableSelection: true,
      } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      const output = service.needToPreserveRowSelection();

      expect(output).toBe(true);
    });

    it('should return true when the "dataView" grid option is provided as an object', () => {
      const gridOptionsMock = {
        dataView: { syncGridSelection: { preserveHidden: true, preserveHiddenOnSelectionChange: false } },
        enableSelection: true,
      } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);

      const output = service.needToPreserveRowSelection();

      expect(output).toBe(true);
    });
  });

  describe('resetColumns method', () => {
    it('should call the method without any column definitions and expect "onGridStateChanged" to be triggered with empty changes', () => {
      const gridStateMock = { columns: [], filters: [], sorters: [] } as GridState;
      const stateChangeMock = { change: { newValues: [], type: 'columns' }, gridState: gridStateMock } as GridStateChange;
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
      const serviceSpy = vi.spyOn(service, 'getCurrentGridState').mockReturnValue(gridStateMock);

      service.resetColumns();

      expect(serviceSpy).toHaveBeenCalled();
      // expect(pubSubSpy).toHaveBeenCalledTimes(1);
      expect(pubSubSpy).toHaveBeenLastCalledWith(`onGridStateChanged`, stateChangeMock);
    });

    it(`should call the method with column definitions and expect "onGridStateChanged" to be triggered
      with "newValues" property being the columns and still empty "gridState" property`, () => {
      const columnsMock = [{ id: 'field1', field: 'field1', width: 100, cssClass: 'red' }] as Column[];
      const currentColumnsMock = [{ columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 }] as CurrentColumn[];
      const gridStateMock = { columns: [], filters: [], sorters: [] } as GridState;
      const stateChangeMock = { change: { newValues: currentColumnsMock, type: 'columns' }, gridState: gridStateMock } as GridStateChange;
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
      const serviceSpy = vi.spyOn(service, 'getCurrentGridState').mockReturnValue(gridStateMock);

      service.resetColumns(columnsMock);

      expect(serviceSpy).toHaveBeenCalled();
      expect(pubSubSpy).toHaveBeenLastCalledWith(`onGridStateChanged`, stateChangeMock);
    });
  });

  describe('with editors', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should display a console warning when any of the column definition ids include a dot notation', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockReturnValue();
      const mockColDefs = [{ id: 'user.gender', field: 'user.gender', editor: { model: Editors.text, collection: ['male', 'female'] } }] as Column[];
      vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(mockColDefs);

      service.loadSlickGridEditors(mockColDefs);

      expect(consoleSpy).toHaveBeenCalledWith(
        '[Slickgrid-Universal] Make sure that none of your Column Definition "id" property includes a dot in its name because that will cause some problems with the Editors. For example if your column definition "field" property is "user.firstName" then use "firstName" as the column "id".'
      );
    });

    it('should be able to load async editors with a regular Promise', async () => {
      const mockCollection = ['male', 'female'];
      const promise = Promise.resolve(mockCollection);
      const mockColDefs = [{ id: 'gender', field: 'gender', editor: { model: Editors.text, collectionAsync: promise } }] as Column[];
      vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(mockColDefs);

      const columns = service.loadSlickGridEditors(mockColDefs);

      vi.advanceTimersByTime(5);
      await new Promise(process.nextTick);

      expect(columns[0].editor!.collection).toEqual(mockCollection);
      expect(columns[0].editor!.model).toEqual(Editors.text);
    });

    it('should be able to load collectionAsync and expect Editor to be destroyed and re-render when receiving new collection from await', async () => {
      const mockCollection = ['male', 'female'];
      const promise = Promise.resolve(mockCollection);
      const mockEditor = {
        disable: vi.fn(),
        destroy: vi.fn(),
        renderDomElement: vi.fn(),
      } as unknown as Editor;
      const mockColDefs = [{ id: 'gender', field: 'gender', editor: { model: Editors.text, collectionAsync: promise } }] as Column[];
      vi.spyOn(gridStub, 'getCellEditor').mockReturnValue(mockEditor);
      const disableSpy = vi.spyOn(mockEditor, 'disable');
      const destroySpy = vi.spyOn(mockEditor, 'destroy');
      const renderSpy = vi.spyOn(mockEditor, 'renderDomElement');
      vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(mockColDefs);

      const columns = service.loadSlickGridEditors(mockColDefs);

      vi.advanceTimersByTime(5);
      await new Promise(process.nextTick);

      expect(columns[0].editor!.collection).toEqual(mockCollection);
      expect(columns[0].editor!.model).toEqual(Editors.text);
      expect(disableSpy).toHaveBeenCalledWith(false);
      expect(destroySpy).toHaveBeenCalled();
      expect(renderSpy).toHaveBeenCalledWith(mockCollection);
    });

    it('should be able to load async editors with as a Promise with content to simulate http-client', async () => {
      const mockCollection = ['male', 'female'];
      const promise = Promise.resolve({ content: mockCollection });
      const mockColDefs = [{ id: 'gender', field: 'gender', editor: { model: Editors.text, collectionAsync: promise } }] as Column[];
      vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(mockColDefs);

      const columns = service.loadSlickGridEditors(mockColDefs);

      vi.advanceTimersByTime(5);
      await new Promise(process.nextTick);

      expect(columns[0].editor!.collection).toEqual(mockCollection);
      expect(columns[0].editor!.model).toEqual(Editors.text);
    });

    it('should be able to load async editors with a Fetch Promise', async () => {
      const mockCollection = ['male', 'female'];
      const collectionAsync = basicFetchStub('http://locahost/api', { method: 'GET' }, mockCollection);
      const mockColDefs = [{ id: 'gender', field: 'gender', editor: { model: Editors.text, collectionAsync } }] as Column[];
      vi.spyOn(SharedService.prototype, 'allColumns', 'get').mockReturnValueOnce(mockColDefs);

      const columns = service.loadSlickGridEditors(mockColDefs);

      vi.advanceTimersByTime(5);
      await new Promise(process.nextTick);

      expect(columns[0].editor!.collection).toEqual(mockCollection);
      expect(columns[0].editor!.model).toEqual(Editors.text);
    });

    it('should be able to load async editors with an Observable', async () => {
      const mockCollection = ['male', 'female'];
      const mockColDefs = [{ id: 'gender', field: 'gender', editor: { model: Editors.text, collectionAsync: of(mockCollection) } }] as Column[];

      const rxjsMock = new RxJsResourceStub();
      service.addRxJsResource(rxjsMock);
      const columns = service.loadSlickGridEditors(mockColDefs);

      vi.advanceTimersByTime(5);
      await new Promise(process.nextTick);

      expect(columns[0].editor!.collection).toEqual(mockCollection);
      expect(columns[0].editor!.model).toEqual(Editors.text);
      expect(columns[0].editorClass).toEqual(Editors.text);
    });

    it('should throw an error when Fetch Promise response bodyUsed is true', async () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockReturnValue();
      const mockCollection = ['male', 'female'];
      const collectionAsync = basicFetchStub('http://invalid-url', { method: 'GET' }, mockCollection);
      const mockColDefs = [{ id: 'gender', field: 'gender', editor: { model: Editors.text, collectionAsync } }] as Column[];

      service.loadSlickGridEditors(mockColDefs);

      vi.advanceTimersByTime(5);
      await new Promise(process.nextTick);

      expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('[SlickGrid-Universal] The response body passed to Fetch was already read.'));
    });
  });

  describe('resetToOriginalColumns method', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should call the method and expect 2x slickgrid methods to be called by default "setColumns" & "autosizeColumns"', () => {
      const setColsSpy = vi.spyOn(gridStub, 'setColumns');
      const autoSizeSpy = vi.spyOn(gridStub, 'autosizeColumns');

      service.resetToOriginalColumns();

      expect(setColsSpy).toHaveBeenCalled();
      expect(autoSizeSpy).toHaveBeenCalled();
    });

    it('should call the method and expect only 1 slickgrid methods to be called "setColumns"', () => {
      const setColsSpy = vi.spyOn(gridStub, 'setColumns');
      const autoSizeSpy = vi.spyOn(gridStub, 'autosizeColumns');

      service.resetToOriginalColumns(false);

      expect(setColsSpy).toHaveBeenCalled();
      expect(autoSizeSpy).not.toHaveBeenCalled();
    });
  });

  describe('resetRowSelectionWhenRequired method', () => {
    it('should call the method and do nothing when row selection is not in use', () => {
      const setSelectSpy = vi.spyOn(gridStub, 'setSelectedRows');
      service.resetRowSelectionWhenRequired();
      expect(setSelectSpy).not.toHaveBeenCalled();
    });

    it('should call the method and call the grid selection reset when the selection extension is used', () => {
      const extensionMock = { name: 'hybridSelection', addon: {}, instance: {} as unknown as SlickHybridSelectionModel, class: null };
      const gridOptionsMock = { enableSelection: true } as GridOption;
      const gridOptionSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      const setSelectionSpy = vi.spyOn(gridStub, 'setSelectedRows');
      const extensionSpy = vi.spyOn(extensionServiceStub, 'getExtensionByName').mockReturnValue(extensionMock as any);

      service.resetRowSelectionWhenRequired();

      expect(gridOptionSpy).toHaveBeenCalled();
      expect(extensionSpy).toHaveBeenCalledWith('hybridSelection');
      expect(setSelectionSpy).toHaveBeenCalled();
    });

    it('should call the method and call the grid selection reset when the selection extension is used', () => {
      vi.spyOn(gridStub, 'getSelectionModel').mockReturnValueOnce(hybridSelectionModelStub);
      const extensionMock = { name: 'hybridSelection', addon: {}, instance: {} as unknown as SlickHybridSelectionModel, class: null };
      const gridOptionsMock = { enableSelection: true } as GridOption;
      const gridOptionSpy = vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      const setSelectionSpy = vi.spyOn(gridStub, 'setSelectedRows');
      const extensionSpy = vi.spyOn(extensionServiceStub, 'getExtensionByName').mockReturnValue(extensionMock as any);

      service.resetRowSelectionWhenRequired();

      expect(gridOptionSpy).toHaveBeenCalled();
      expect(extensionSpy).toHaveBeenCalledWith('hybridSelection');
      expect(setSelectionSpy).toHaveBeenCalled();
    });
  });

  describe('subscribeToAllGridChanges events', () => {
    let columnsMock: Column[];
    let currentColumnsMock: CurrentColumn[];
    let filterMock: CurrentFilter[];
    let sorterMock: CurrentSorter[];
    let pinningMock: CurrentPinning;

    beforeEach(() => {
      pinningMock = { columns: { left: [], right: [] }, rows: { top: [], bottom: [] } } as CurrentPinning;
      const gridOptionsMock = { enablePagination: false, enableCheckboxSelector: false, ...pinningMock } as GridOption;
      vi.spyOn(gridStub, 'getOptions').mockReturnValue(gridOptionsMock);
      vi.spyOn(SharedService.prototype, 'gridOptions', 'get').mockReturnValue(gridOptionsMock);

      columnsMock = [{ id: 'field1', field: 'field1', width: 100, cssClass: 'red' }] as Column[];
      filterMock = [
        { columnId: 'field1', operator: 'EQ', searchTerms: [] },
        { columnId: 'field2', operator: '>=', searchTerms: [2] },
      ] as CurrentFilter[];
      sorterMock = [{ columnId: 'field1', direction: 'ASC' }] as CurrentSorter[];
      currentColumnsMock = [{ columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 }] as CurrentColumn[];

      vi.spyOn(filterServiceStub, 'getCurrentLocalFilters').mockReturnValue(filterMock);
      vi.spyOn(sortServiceStub, 'getCurrentLocalSorters').mockReturnValue(sorterMock);
      vi.spyOn(gridStub, 'getVisibleColumns').mockReturnValue(columnsMock);
    });

    it('should trigger a "onGridStateChanged" event when "onFilterChanged" is triggered', () => {
      const gridStateMock = { columns: currentColumnsMock, filters: filterMock, sorters: sorterMock, pinning: pinningMock } as GridState;
      const stateChangeMock = { change: { newValues: filterMock, type: 'filter' }, gridState: gridStateMock } as GridStateChange;

      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

      fnCallbacks['onFilterChanged'](filterMock);
      expect(pubSubSpy).toHaveBeenCalledWith(`onGridStateChanged`, stateChangeMock);
    });

    it('should trigger a "onGridStateChanged" event when "onFilterCleared" is triggered', () => {
      const gridStateMock = { columns: currentColumnsMock, filters: filterMock, sorters: sorterMock, pinning: pinningMock } as GridState;
      const stateChangeMock = { change: { newValues: [], type: 'filter' }, gridState: gridStateMock } as GridStateChange;

      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

      fnCallbacks['onFilterCleared'](filterMock);
      expect(pubSubSpy).toHaveBeenCalledWith(`onGridStateChanged`, stateChangeMock);
    });

    it('should trigger a "onGridStateChanged" event when "onSortChanged" is triggered', () => {
      const gridStateMock = { columns: currentColumnsMock, filters: filterMock, sorters: sorterMock, pinning: pinningMock } as GridState;
      const stateChangeMock = { change: { newValues: sorterMock, type: 'sorter' }, gridState: gridStateMock } as GridStateChange;

      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

      fnCallbacks['onSortChanged'](sorterMock);
      expect(pubSubSpy).toHaveBeenCalledWith(`onGridStateChanged`, stateChangeMock);
    });

    it('should trigger a "onGridStateChanged" event when "onSortCleared" is triggered', () => {
      const gridStateMock = { columns: currentColumnsMock, filters: filterMock, sorters: sorterMock, pinning: pinningMock } as GridState;
      const stateChangeMock = { change: { newValues: [], type: 'sorter' }, gridState: gridStateMock } as GridStateChange;

      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
      fnCallbacks['onSortCleared'](sorterMock);

      expect(pubSubSpy).toHaveBeenCalledWith(`onGridStateChanged`, stateChangeMock);
    });

    it('should trigger a "onGridStateChanged" event when "onHideColumns" or "onShowColumns" are triggered', () => {
      const columnsMock1 = [{ id: 'field1', field: 'field1', width: 100, cssClass: 'red' }] as Column[];
      const currentColumnsMock1 = [{ columnId: 'field1', cssClass: 'red', headerCssClass: '', width: 100 }] as CurrentColumn[];
      const gridStateMock = { columns: currentColumnsMock1, filters: [], sorters: [] } as GridState;
      const stateChangeMock = { change: { newValues: currentColumnsMock1, type: 'columns' }, gridState: gridStateMock } as GridStateChange;
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
      const getCurGridStateSpy = vi.spyOn(service, 'getCurrentGridState').mockReturnValue(gridStateMock);
      const getAssocCurColSpy = vi.spyOn(service, 'getAssociatedCurrentColumns').mockReturnValue(currentColumnsMock1);

      for (const eventName of ['onHideColumns', 'onShowColumns']) {
        fnCallbacks[eventName](columnsMock1);

        expect(getCurGridStateSpy).toHaveBeenCalled();
        expect(getAssocCurColSpy).toHaveBeenCalled();
        expect(pubSubSpy).toHaveBeenCalledWith('onGridStateChanged', stateChangeMock);
      }
    });

    it('should trigger a "onGridStateChanged" event when "onTreeItemToggled" is triggered', () => {
      const toggleChangeMock = {
        type: 'toggle-expand',
        fromItemId: 2,
        previousFullToggleType: 'full-collapse',
        toggledItems: [{ itemId: 2, isCollapsed: true }],
      } as TreeToggleStateChange;
      const gridStateMock = { columns: [], filters: [], sorters: [], treeData: toggleChangeMock } as GridState;
      const stateChangeMock = { change: { newValues: toggleChangeMock, type: 'treeData' }, gridState: gridStateMock } as GridStateChange;
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
      const getCurGridStateSpy = vi.spyOn(service, 'getCurrentGridState').mockReturnValue(gridStateMock);

      fnCallbacks['onTreeItemToggled'](toggleChangeMock);

      expect(getCurGridStateSpy).toHaveBeenCalled();
      expect(pubSubSpy).toHaveBeenCalledWith(`onGridStateChanged`, stateChangeMock);
    });

    it('should trigger a "onGridStateChanged" event when "onTreeFullToggleEnd" is triggered', () => {
      const toggleChangeMock = { type: 'full-expand', previousFullToggleType: 'full-expand', toggledItems: null } as TreeToggleStateChange;
      const gridStateMock = { columns: [], filters: [], sorters: [], treeData: toggleChangeMock } as GridState;
      const stateChangeMock = { change: { newValues: toggleChangeMock, type: 'treeData' }, gridState: gridStateMock } as GridStateChange;
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
      const getCurGridStateSpy = vi.spyOn(service, 'getCurrentGridState').mockReturnValue(gridStateMock);

      fnCallbacks['onTreeFullToggleEnd'](toggleChangeMock);

      expect(getCurGridStateSpy).toHaveBeenCalled();
      expect(pubSubSpy).toHaveBeenCalledWith(`onGridStateChanged`, stateChangeMock);
    });
  });
});
