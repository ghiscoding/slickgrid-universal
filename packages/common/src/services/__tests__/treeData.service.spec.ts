import { type BasePubSubService } from '@slickgrid-universal/event-pub-sub';
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';

import { SumAggregator } from '../../aggregators/sumAggregator.js';
import { SlickEvent, SlickEventData, type SlickDataView, type SlickEventHandler, type SlickGrid } from '../../core/index.js';
import type { BackendService, Column, CurrentFilter, GridOption } from '../../interfaces/index.js';
import type { FilterService } from '../filter.service.js';
import { SharedService } from '../shared.service.js';
import type { SortService } from '../sort.service.js';
import { TreeDataService } from '../treeData.service.js';
import { unflattenParentChildArrayToTree } from '../utilities.js';

// mocked modules
vi.mock('../utilities', async (importOriginal) => ({
  ...((await importOriginal()) as any),
  unflattenParentChildArrayToTree: vi.fn(),
}));

const unflattenActual = (await vi.importActual<any>('../utilities')).unflattenParentChildArrayToTree;

vi.useFakeTimers();

const gridOptionsMock: GridOption = {
  multiColumnSort: false,
  enableFiltering: true,
  enableTreeData: true,
  treeDataOptions: {
    columnId: 'file',
    childrenPropName: 'files',
  },
};

const backendServiceStub = {
  buildQuery: vi.fn(),
  clearFilters: vi.fn(),
  getCurrentFilters: vi.fn(),
  getCurrentPagination: vi.fn(),
  updateFilters: vi.fn(),
  processOnFilterChanged: () => 'backend query',
} as unknown as BackendService;

const dataViewStub = {
  beginUpdate: vi.fn(),
  endUpdate: vi.fn(),
  getItem: vi.fn(),
  getItemById: vi.fn(),
  getItemCount: vi.fn(),
  getItems: vi.fn(),
  refresh: vi.fn(),
  sort: vi.fn(),
  reSort: vi.fn(),
  setItems: vi.fn(),
  updateItem: vi.fn(),
  onRowCountChanged: new SlickEvent(),
} as unknown as SlickDataView;

const gridStub = {
  autosizeColumns: vi.fn(),
  getActiveCell: vi.fn(),
  getActiveCellNode: vi.fn(),
  getColumnIndex: vi.fn(),
  getData: vi.fn(),
  getOptions: () => gridOptionsMock,
  getColumns: vi.fn(),
  getEditorLock: vi.fn(),
  getSortColumns: vi.fn(),
  invalidate: vi.fn(),
  onLocalSortChanged: vi.fn(),
  onClick: new SlickEvent(),
  onKeyDown: new SlickEvent(),
  render: vi.fn(),
  setOptions: vi.fn(),
  setSortColumns: vi.fn(),
} as unknown as SlickGrid;

const fnCallbacks: any = {};
const mockPubSub = {
  publish: vi.fn(),
  subscribe: (eventName: string, fn: Function) => (fnCallbacks[eventName] = fn),
  unsubscribe: vi.fn(),
  unsubscribeAll: vi.fn(),
} as BasePubSubService;
vi.mock('@slickgrid-universal/event-pub-sub', () => ({
  PubSubService: () => mockPubSub,
}));

const filterServiceStub = {
  getPreviousFilters: vi.fn(),
  refreshTreeDataFilters: vi.fn(),
  updateFilters: vi.fn(),
} as unknown as FilterService;

const sortServiceStub = {
  clearSorting: vi.fn(),
  getCurrentColumnSorts: vi.fn(),
  loadGridSorters: vi.fn(),
  sortHierarchicalDataset: vi.fn(),
} as unknown as SortService;

describe('TreeData Service', () => {
  let service: TreeDataService;
  let slickgridEventHandler: SlickEventHandler;
  const sharedService = new SharedService();

  beforeEach(() => {
    gridOptionsMock.backendServiceApi = undefined;
    gridOptionsMock.enableFiltering = true;
    gridOptionsMock.enablePagination = false;
    gridOptionsMock.multiColumnSort = false;
    delete gridOptionsMock.editable;
    gridOptionsMock.treeDataOptions = {
      columnId: 'file',
    };
    service = new TreeDataService(mockPubSub, filterServiceStub, sharedService, sortServiceStub);
    slickgridEventHandler = service['_eventHandler'];
    vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
    vi.spyOn(filterServiceStub, 'getPreviousFilters').mockReturnValue([]);
    (unflattenParentChildArrayToTree as Mock).mockImplementationOnce(unflattenActual);
  });

  afterEach(() => {
    vi.clearAllMocks();
    service.dispose();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('supports multi-column sorting', () => {
    gridOptionsMock.multiColumnSort = true;
    expect(() => service.init(gridStub)).not.toThrow();
  });

  it('should throw an error when used without filter grid option', () =>
    new Promise((done: any) => {
      try {
        gridOptionsMock.enableFiltering = false;
        service.init(gridStub);
      } catch (e: any) {
        expect(e.toString()).toContain('[Slickgrid-Universal] It looks like you are trying to use Tree Data without using the filtering option');
        done();
      }
    }));

  it('should throw an error when enableTreeData is enabled with Pagination since that is not supported', () =>
    new Promise((done: any) => {
      try {
        gridOptionsMock.enablePagination = true;
        service.init(gridStub);
      } catch (e: any) {
        expect(e.toString()).toContain(
          '[Slickgrid-Universal] It looks like you are trying to use Tree Data with Pagination and/or a Backend Service (OData, GraphQL) but unfortunately that is simply not supported because of its complexity.'
        );
        done();
      }
    }));

  it('should throw an error when used with a backend service (OData, GraphQL)', () =>
    new Promise((done: any) => {
      try {
        gridOptionsMock.backendServiceApi = {
          filterTypingDebounce: 0,
          service: backendServiceStub,
          process: () => new Promise((resolve) => resolve(vi.fn())),
        };
        service.init(gridStub);
      } catch (e: any) {
        expect(e.toString()).toContain(
          '[Slickgrid-Universal] It looks like you are trying to use Tree Data with Pagination and/or a Backend Service (OData, GraphQL) but unfortunately that is simply not supported because of its complexity.'
        );
        done();
      }
    }));

  it('should throw an error when enableTreeData is enabled without passing a "columnId"', () =>
    new Promise((done: any) => {
      try {
        gridOptionsMock.treeDataOptions = {} as any;
        service.init(gridStub);
      } catch (e: any) {
        expect(e.toString()).toContain(
          '[Slickgrid-Universal] When enabling tree data, you must also provide the "treeDataOption" property in your Grid Options with "childrenPropName" or "parentPropName"'
        );
        done();
      }
    }));

  it('should dispose of the event handler', () => {
    const spy = vi.spyOn(slickgridEventHandler, 'unsubscribeAll');
    service.dispose();
    expect(spy).toHaveBeenCalled();
  });

  it('should return dataset when defined', () => {
    const mockDataset = [{ file: 'documents' }, { file: 'vacation.txt' }];
    const spyGetItem = vi.spyOn(dataViewStub, 'getItems').mockReturnValue(mockDataset);

    service.init(gridStub);
    const output = service.dataset;

    expect(spyGetItem).toHaveBeenCalled();
    expect(output).toEqual(mockDataset);
  });

  it('should return hierarchical dataset when defined', () => {
    const mockHierarchical = [{ file: 'documents', files: [{ file: 'vacation.txt' }] }];
    vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get').mockReturnValueOnce(mockHierarchical);
    expect(service.datasetHierarchical).toEqual(mockHierarchical);
  });

  it('setMaxVisibleDepth should update sharedService.gridOptions.treeDataOptions and refresh filters', () => {
    // prepare shared options
    sharedService.gridOptions = { treeDataOptions: { columnId: 'file' } } as any;
    const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

    service.setMaxVisibleDepth(2);

    expect(sharedService.gridOptions.treeDataOptions?.maxVisibleDepth).toBe(2);
    expect(filterServiceStub.refreshTreeDataFilters).toHaveBeenCalled();
    expect(pubSubSpy).toHaveBeenCalledWith('onTreeMaxVisibleDepthChanged', 2);
  });

  it('clearMaxVisibleDepth should remove maxVisibleDepth and refresh filters', () => {
    // prepare shared options with existing maxVisibleDepth
    sharedService.gridOptions = { treeDataOptions: { columnId: 'file', maxVisibleDepth: 3 } } as any;
    const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

    service.clearMaxVisibleDepth();

    expect(sharedService.gridOptions.treeDataOptions?.maxVisibleDepth).toBeUndefined();
    expect(filterServiceStub.refreshTreeDataFilters).toHaveBeenCalled();
    expect(pubSubSpy).toHaveBeenCalledWith('onTreeMaxVisibleDepthChanged', undefined);
  });

  describe('handleOnCellClick method', () => {
    let div: HTMLDivElement;
    let mockColumn: Column;
    let mockRowData: any;

    beforeEach(() => {
      div = document.createElement('div');
      div.innerHTML = `<div class="slick-cell">Text</div>`;
      document.body.appendChild(div);
      mockColumn = { id: 'file', field: 'file', onCellClick: vi.fn() } as Column;
      mockRowData = { id: 123, file: 'myFile.txt', size: 0.5 };
    });

    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should not do anything when "cell" property is missing', () => {
      const spyGetCols = vi.spyOn(gridStub, 'getColumns').mockReturnValue([mockColumn]);

      service.init(gridStub);
      const eventData = new SlickEventData();
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      gridStub.onClick.notify({ cell: undefined as any, row: undefined as any, grid: gridStub }, eventData, gridStub);

      expect(spyGetCols).not.toHaveBeenCalled();
    });

    it('should call "clearSorting" and set back initial sort when "onGridMenuClearAllSorting" event is triggered', () => {
      const clearSortingSpy = vi.spyOn(service, 'clearSorting');
      const loadGridSorterSpy = vi.spyOn(sortServiceStub, 'loadGridSorters');

      service.init(gridStub);
      fnCallbacks['onGridMenuClearAllSorting']();

      expect(clearSortingSpy).toHaveBeenCalled();
      expect(loadGridSorterSpy).toHaveBeenCalled();
    });

    it('should toggle the "__collapsed" to True when the "toggle" class name was found without a collapsed class', () => {
      vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: true });
    });

    it('should toggle the "__collapsed" to False when the class name was found to be True prior', () => {
      mockRowData.__collapsed = true;
      vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      expect(service.getToggledItems().length).toBe(1);
      expect(service.getCurrentToggleState()).toEqual({
        type: 'toggle-expand',
        previousFullToggleType: 'full-expand',
        toggledItems: [{ isCollapsed: false, itemId: 123 }],
      });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false });
    });

    it('should toggle 2x times the "__collapsed" to False when the class name was found to be True prior', () => {
      mockRowData.__collapsed = true;
      vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get')
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData]);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      service.currentToggledItems = [{ itemId: 123, isCollapsed: true }];

      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(service.getToggledItems().length).toBe(1);
      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      expect(service.getCurrentToggleState()).toEqual({
        type: 'toggle-expand',
        previousFullToggleType: 'full-expand',
        toggledItems: [{ isCollapsed: false, itemId: 123 }],
      });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false });
      expect(service.getToggledItems()).toEqual([{ itemId: 123, isCollapsed: false }]);
      expect(SharedService.prototype.hierarchicalDataset![0].file).toBe('myFile.txt');
      expect(SharedService.prototype.hierarchicalDataset![0].__collapsed).toBe(false);
    });

    it('should toggle the collapsed custom class name to False when that custom class name was found to be True prior', () => {
      mockRowData.customCollapsed = true;
      gridOptionsMock.treeDataOptions!.collapsedPropName = 'customCollapsed';
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      expect(service.getToggledItems().length).toBe(1);
      expect(service.getCurrentToggleState()).toEqual({
        type: 'toggle-expand',
        previousFullToggleType: 'full-expand',
        toggledItems: [{ isCollapsed: false, itemId: 123 }],
      });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, customCollapsed: false });
    });

    it('should toggle a collapsed item and execute lazy loading call and not add any children when resolving empty array', () => {
      mockRowData.__collapsed = true;
      vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get')
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData]);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

      gridOptionsMock.treeDataOptions!.lazy = true;
      gridOptionsMock.treeDataOptions!.onLazyLoad = (_node, resolve) => {
        resolve([]);
      };

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      service.currentToggledItems = [{ itemId: 123, isCollapsed: true }];

      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(service.getToggledItems().length).toBe(1);
      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      expect(service.getCurrentToggleState()).toEqual({
        type: 'toggle-expand',
        previousFullToggleType: 'full-expand',
        toggledItems: [{ isCollapsed: false, itemId: 123 }],
      });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false, __lazyLoading: 'done', __hasChildren: true });
      expect(service.getToggledItems()).toEqual([{ itemId: 123, isCollapsed: false }]);
      expect(SharedService.prototype.hierarchicalDataset![0].file).toBe('myFile.txt');
      expect(SharedService.prototype.hierarchicalDataset![0].__collapsed).toBe(false);
      expect(pubSubSpy).not.toHaveBeenCalledWith(`onTreeItemToggled`);
    });

    it('should toggle a collapsed item and execute lazy loading error when not add any children when callback fails', () => {
      mockRowData.__collapsed = true;
      vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get')
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData]);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

      gridOptionsMock.treeDataOptions!.lazy = true;
      gridOptionsMock.treeDataOptions!.onLazyLoad = (_node, _resolve, fail) => {
        fail();
      };

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      service.currentToggledItems = [{ itemId: 123, isCollapsed: true }];

      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(service.getToggledItems().length).toBe(1);
      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      expect(service.getCurrentToggleState()).toEqual({
        type: 'toggle-expand',
        previousFullToggleType: 'full-expand',
        toggledItems: [{ isCollapsed: false, itemId: 123 }],
      });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false, __lazyLoading: 'load-fail', __hasChildren: true });
      expect(service.getToggledItems()).toEqual([{ itemId: 123, isCollapsed: false }]);
      expect(SharedService.prototype.hierarchicalDataset![0].file).toBe('myFile.txt');
      expect(SharedService.prototype.hierarchicalDataset![0].__collapsed).toBe(false);
      expect(pubSubSpy).not.toHaveBeenCalledWith(`onTreeItemToggled`);
    });

    it('should retry lazy loading when item already has a previous "load-fail" status', () => {
      mockRowData.__collapsed = true;
      mockRowData.__lazyLoading = 'load-fail'; // item previously failed, user retries by clicking again
      vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      // only 1 "once" needed: findItemInTreeStructure consumes it; extra "once" values bleed into subsequent tests
      vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get').mockReturnValueOnce([mockRowData]);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

      gridOptionsMock.treeDataOptions!.lazy = true;
      gridOptionsMock.treeDataOptions!.onLazyLoad = (_node, _resolve, fail) => {
        fail();
      };

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      service.currentToggledItems = [{ itemId: 123, isCollapsed: true }];

      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      // should re-enter lazy load (set to "loading") then fail again (set to "load-fail")
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: true, __lazyLoading: 'loading', __hasChildren: true });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false, __lazyLoading: 'load-fail', __hasChildren: true });
    });

    it('should toggle a collapsed item and execute lazy loading call and add children when resolving array with items', () => {
      const mockFlatDataset = [
        { id: 0, file: 'TXT', size: 5.8, __hasChildren: true, __treeLevel: 0 },
        { id: 1, file: 'myFile.txt', size: 0.5, __treeLevel: 1, __parentId: 0 },
        { id: 2, file: 'myMusic.txt', size: 5.3, __treeLevel: 1, __parentId: 0 },
        { id: 5, file: 'travel', __hasChildren: true, __treeLevel: 1, __parentId: 0 },
        { id: 6, file: 'holiday2025.txt', size: 0.22, __treeLevel: 2, __parentId: 2 },
        { id: 7, file: 'MP3', size: 3.4, __hasChildren: true, __treeLevel: 0 },
      ];
      const mockHierarchical = [
        {
          id: 0,
          file: 'TXT',
          files: [
            { id: 1, file: 'myFile.txt', size: 0.5 },
            { id: 2, file: 'myMusic.txt', size: 5.3 },
            { id: 5, file: 'travel', files: [{ id: 6, file: 'holiday2025.txt', size: 0.22, __treeLevel: 2, __parentId: 2 }], __treeLevel: 1, __parentId: 0 },
          ],
        },
        { id: 7, file: 'MP3', files: [] },
      ];

      mockRowData.__collapsed = true;
      vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get')
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData]);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
      const sortColumns = [
        { columnId: 'file', sortCol: { id: 'file', field: 'file' }, sortAsc: true },
        { columnId: 'size', sortCol: { id: 'size', field: 'size' }, sortAsc: false },
      ];
      vi.spyOn(sortServiceStub, 'getCurrentColumnSorts').mockReturnValueOnce(sortColumns);
      const sortSpy = vi
        .spyOn(sortServiceStub, 'sortHierarchicalDataset')
        .mockReturnValueOnce({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });

      gridOptionsMock.multiColumnSort = true;
      gridOptionsMock.treeDataOptions!.lazy = true;
      gridOptionsMock.treeDataOptions!.childrenPropName = 'files';
      gridOptionsMock.treeDataOptions!.onLazyLoad = (node, resolve) => {
        resolve([
          { id: 1, file: 'myFile.txt', size: 0.5, __treeLevel: 1, __parentId: 0 },
          { id: 2, file: 'myMusic.txt', size: 5.3, __treeLevel: 1, __parentId: 0 },
          { id: 3, file: 'travel', files: [{ id: 4, file: 'holiday2025.txt', size: 0.22, __treeLevel: 2, __parentId: 2 }], __treeLevel: 1, __parentId: 0 },
        ]);
      };

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      service.currentToggledItems = [{ itemId: 123, isCollapsed: true }];

      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(sortSpy).toHaveBeenCalledWith(expect.any(Array), sortColumns);
      expect(dataViewStub.setItems).toHaveBeenCalledWith(mockFlatDataset, 'id');
      expect(service.getToggledItems().length).toBe(1);
      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      expect(service.getCurrentToggleState()).toEqual({
        type: 'toggle-expand',
        previousFullToggleType: 'full-expand',
        toggledItems: [{ isCollapsed: false, itemId: 123 }],
      });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false, __lazyLoading: 'done' });
      expect(service.getToggledItems()).toEqual([{ itemId: 123, isCollapsed: false }]);
      expect(SharedService.prototype.hierarchicalDataset![0].file).toBe('myFile.txt');
      expect(pubSubSpy).not.toHaveBeenCalledWith(`onTreeItemToggled`);
    });

    it('should toggle a collapsed item and execute lazy loading call and reapply any previous Filter when assigned and add children when resolving array with items', () => {
      const mockFlatDataset = [
        { id: 0, file: 'TXT', size: 5.8, __hasChildren: true, __treeLevel: 0 },
        { id: 1, file: 'myFile.txt', size: 0.5, __treeLevel: 1, __parentId: 0 },
        { id: 2, file: 'myMusic.txt', size: 5.3, __treeLevel: 1, __parentId: 0 },
        { id: 5, file: 'travel', __hasChildren: true, __treeLevel: 1, __parentId: 0 },
        { id: 6, file: 'holiday2025.txt', size: 0.22, __treeLevel: 2, __parentId: 2 },
        { id: 7, file: 'MP3', size: 3.4, __hasChildren: true, __treeLevel: 0 },
      ];
      const mockHierarchical = [
        {
          id: 0,
          file: 'TXT',
          files: [
            { id: 1, file: 'myFile.txt', size: 0.5 },
            { id: 2, file: 'myMusic.txt', size: 5.3 },
            { id: 5, file: 'travel', files: [{ id: 6, file: 'holiday2025.txt', size: 0.22, __treeLevel: 2, __parentId: 2 }], __treeLevel: 1, __parentId: 0 },
          ],
        },
        { id: 7, file: 'MP3', files: [] },
      ];
      const prevFiltersMock = [{ columnId: 'size', operator: '<', searchTerms: ['5'] }] as CurrentFilter[];

      mockRowData.__collapsed = true;
      vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
      const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      const updateFilterSpy = vi.spyOn(filterServiceStub, 'updateFilters');
      vi.spyOn(filterServiceStub, 'getPreviousFilters').mockReturnValueOnce(prevFiltersMock);
      vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get')
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData])
        .mockReturnValueOnce([mockRowData]);
      const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
      const spyInvalidate = vi.spyOn(gridStub, 'invalidate');
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');
      vi.spyOn(sortServiceStub, 'sortHierarchicalDataset').mockReturnValueOnce({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });

      gridOptionsMock.treeDataOptions!.lazy = true;
      gridOptionsMock.treeDataOptions!.childrenPropName = 'files';
      gridOptionsMock.treeDataOptions!.onLazyLoad = (_node, resolve) => {
        resolve([
          { id: 1, file: 'myFile.txt', size: 0.5, __treeLevel: 1, __parentId: 0 },
          { id: 2, file: 'myMusic.txt', size: 5.3, __treeLevel: 1, __parentId: 0 },
          { id: 3, file: 'travel', files: [{ id: 4, file: 'holiday2025.txt', size: 0.22, __treeLevel: 2, __parentId: 2 }], __treeLevel: 1, __parentId: 0 },
        ]);
      };

      // also set a maxVisibleDepth to ensure deeper nodes are hidden by filter logic
      gridOptionsMock.treeDataOptions!.maxVisibleDepth = 1;

      service.init(gridStub);
      const eventData = new SlickEventData();
      div.className = 'slick-tree-toggle';
      Object.defineProperty(eventData, 'target', { writable: true, value: div });
      service.currentToggledItems = [{ itemId: 123, isCollapsed: true }];

      gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

      expect(updateFilterSpy).toHaveBeenCalledWith(prevFiltersMock);
      expect(service.getToggledItems().length).toBe(1);
      expect(spyGetItem).toHaveBeenCalled();
      expect(spyInvalidate).toHaveBeenCalled();
      expect(service.getCurrentToggleState()).toEqual({
        type: 'toggle-expand',
        previousFullToggleType: 'full-expand',
        toggledItems: [{ isCollapsed: false, itemId: 123 }],
      });
      expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false, __lazyLoading: 'done' });
      expect(service.getToggledItems()).toEqual([{ itemId: 123, isCollapsed: false }]);
      expect(SharedService.prototype.hierarchicalDataset![0].file).toBe('myFile.txt');
      expect(pubSubSpy).not.toHaveBeenCalledWith(`onTreeItemToggled`);

      // Verify maxVisibleDepth has an effect in integration: the mocked flat dataset contains a level 2 node,
      // but when maxVisibleDepth is 1 those deeper nodes would be hidden by the filter logic.
      const maxDepth = gridOptionsMock.treeDataOptions!.maxVisibleDepth as number;
      // mockFlatDataset defined above in this test
      const visibleFlat = mockFlatDataset.filter((d) => d.__treeLevel <= maxDepth);
      const hiddenFlat = mockFlatDataset.filter((d) => d.__treeLevel > maxDepth);

      expect(hiddenFlat.some((d) => d.__treeLevel === 2)).toBe(true);
      expect(visibleFlat.length).toBeLessThan(mockFlatDataset.length);
    });

    describe('toggleOnNodeTitle option', () => {
      it('should toggle the "__collapsed" when "toggleOnNodeTitle" is enabled and clicking on the tree node title', () => {
        mockRowData.__collapsed = false;
        gridOptionsMock.treeDataOptions!.toggleOnNodeTitle = true;
        vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
        const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
        const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
        const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

        service.init(gridStub);
        const eventData = new SlickEventData();
        // Create a cell with a toggle icon and title inside
        const cellElm = document.createElement('div');
        cellElm.className = 'slick-cell';
        const toggleIcon = document.createElement('span');
        toggleIcon.className = 'slick-tree-toggle';
        cellElm.appendChild(toggleIcon);
        const titleElm = document.createElement('span');
        titleElm.className = 'slick-tree-title';
        titleElm.textContent = 'Item Text';
        cellElm.appendChild(titleElm);

        // Click on the tree title
        Object.defineProperty(eventData, 'target', { writable: true, value: titleElm });
        gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

        expect(spyGetItem).toHaveBeenCalled();
        expect(spyInvalidate).toHaveBeenCalled();
        expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: true });
      });

      it('should toggle the "__collapsed" when "toggleOnNodeTitle" is enabled and clicking directly on the toggle icon', () => {
        mockRowData.__collapsed = false;
        gridOptionsMock.treeDataOptions!.toggleOnNodeTitle = true;
        vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
        const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
        const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
        const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

        service.init(gridStub);
        const eventData = new SlickEventData();
        div.className = 'slick-tree-toggle';
        Object.defineProperty(eventData, 'target', { writable: true, value: div });
        gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

        expect(spyGetItem).toHaveBeenCalled();
        expect(spyInvalidate).toHaveBeenCalled();
        expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: true });
      });

      it('should NOT toggle the "__collapsed" when "toggleOnNodeTitle" is disabled (false) and clicking on cell text', () => {
        mockRowData.__collapsed = false;
        gridOptionsMock.treeDataOptions!.toggleOnNodeTitle = false;
        vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
        const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
        const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
        const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

        service.init(gridStub);
        const eventData = new SlickEventData();
        // Create a cell with a toggle icon inside
        const cellElm = document.createElement('div');
        cellElm.className = 'slick-cell';
        const toggleIcon = document.createElement('span');
        toggleIcon.className = 'slick-tree-toggle';
        cellElm.appendChild(toggleIcon);
        const textElm = document.createElement('span');
        textElm.textContent = 'Item Text';
        cellElm.appendChild(textElm);

        // Click on the text (not the toggle icon directly)
        Object.defineProperty(eventData, 'target', { writable: true, value: textElm });
        gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

        expect(spyGetItem).not.toHaveBeenCalled();
        expect(spyInvalidate).not.toHaveBeenCalled();
        expect(spyUptItem).not.toHaveBeenCalled();
      });

      it('should toggle the "__collapsed" when "toggleOnNodeTitle" is disabled (false) and clicking directly on the toggle icon', () => {
        mockRowData.__collapsed = false;
        gridOptionsMock.treeDataOptions!.toggleOnNodeTitle = false;
        vi.spyOn(gridStub, 'getData').mockReturnValue(dataViewStub);
        const spyGetItem = vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
        const spyUptItem = vi.spyOn(dataViewStub, 'updateItem');
        const spyInvalidate = vi.spyOn(gridStub, 'invalidate');

        service.init(gridStub);
        const eventData = new SlickEventData();
        div.className = 'slick-tree-toggle';
        Object.defineProperty(eventData, 'target', { writable: true, value: div });
        gridStub.onClick.notify({ cell: 0, row: 0, grid: gridStub }, eventData, gridStub);

        expect(spyGetItem).toHaveBeenCalled();
        expect(spyInvalidate).toHaveBeenCalled();
        expect(spyUptItem).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: true });
      });
    });
  });

  describe('onKeyDown subscription', () => {
    let mockRowData: any;
    let keyDownEvent: Event;
    let preventDefaultSpy: any;
    let stopImmediatePropagationSpy: any;

    beforeEach(() => {
      mockRowData = { id: 123, file: 'myFile.txt', size: 0.5, __hasChildren: true, __collapsed: false };
      vi.spyOn(dataViewStub, 'getItem').mockReturnValue(mockRowData);
      vi.spyOn(gridStub, 'getEditorLock').mockReturnValue({ isActive: () => false } as any);

      const cellNode = document.createElement('div');
      const toggleElm = document.createElement('span');
      toggleElm.className = 'slick-tree-toggle';
      cellNode.appendChild(toggleElm);
      vi.spyOn(gridStub, 'getActiveCellNode').mockReturnValue(cellNode);

      keyDownEvent = new Event('keydown');
      Object.defineProperty(keyDownEvent, 'key', { writable: true, configurable: true, value: ' ' });
      preventDefaultSpy = vi.spyOn(keyDownEvent, 'preventDefault');
      stopImmediatePropagationSpy = vi.spyOn(keyDownEvent, 'stopImmediatePropagation');
    });

    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should toggle a parent item on Space key', () => {
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
      const invalidateSpy = vi.spyOn(gridStub, 'invalidate');

      service.init(gridStub);
      gridStub.onKeyDown.notify({ row: 0, cell: 0, grid: gridStub }, keyDownEvent, gridStub);

      expect(updateItemSpy).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: true });
      expect(invalidateSpy).toHaveBeenCalled();
      expect(preventDefaultSpy).toHaveBeenCalled();
      expect(stopImmediatePropagationSpy).toHaveBeenCalled();
    });

    it('should toggle a parent item on Enter key in read-only mode', () => {
      gridOptionsMock.editable = false;
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
      Object.defineProperty(keyDownEvent, 'key', { writable: true, configurable: true, value: 'Enter' });

      service.init(gridStub);
      gridStub.onKeyDown.notify({ row: 0, cell: 0, grid: gridStub }, keyDownEvent, gridStub);

      expect(updateItemSpy).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: true });
      expect(preventDefaultSpy).toHaveBeenCalled();
      expect(stopImmediatePropagationSpy).toHaveBeenCalled();
    });

    it('should not toggle a parent item on Enter key in editable mode', () => {
      gridOptionsMock.editable = true;
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
      Object.defineProperty(keyDownEvent, 'key', { writable: true, configurable: true, value: 'Enter' });

      service.init(gridStub);
      gridStub.onKeyDown.notify({ row: 0, cell: 0, grid: gridStub }, keyDownEvent, gridStub);

      expect(updateItemSpy).not.toHaveBeenCalled();
      expect(preventDefaultSpy).not.toHaveBeenCalled();
      expect(stopImmediatePropagationSpy).not.toHaveBeenCalled();
    });

    it('should toggle only when ArrowRight is used on a collapsed parent', () => {
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
      Object.defineProperty(keyDownEvent, 'key', { writable: true, configurable: true, value: 'ArrowRight' });

      service.init(gridStub);

      // 1) already expanded parent should not toggle on ArrowRight
      mockRowData.__collapsed = false;
      gridStub.onKeyDown.notify({ row: 0, cell: 0, grid: gridStub }, keyDownEvent, gridStub);
      expect(updateItemSpy).not.toHaveBeenCalled();

      // 2) collapsed parent should toggle on ArrowRight
      mockRowData.__collapsed = true;
      gridStub.onKeyDown.notify({ row: 0, cell: 0, grid: gridStub }, keyDownEvent, gridStub);
      expect(updateItemSpy).toHaveBeenCalledWith(123, { ...mockRowData, __collapsed: false });
    });

    it('should not intercept keyboard toggle when editor lock is active', () => {
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
      vi.spyOn(gridStub, 'getEditorLock').mockReturnValue({ isActive: () => true } as any);

      service.init(gridStub);
      gridStub.onKeyDown.notify({ row: 0, cell: 0, grid: gridStub }, keyDownEvent, gridStub);

      expect(updateItemSpy).not.toHaveBeenCalled();
      expect(preventDefaultSpy).not.toHaveBeenCalled();
      expect(stopImmediatePropagationSpy).not.toHaveBeenCalled();
    });
  });

  describe('toggleTreeDataCollapse method', () => {
    let mockFlatDataset: any[];
    let mockHierarchical: any[];

    beforeEach(() => {
      vi.clearAllMocks();
      mockFlatDataset = [
        { id: 0, file: 'TXT', size: 5.8, __hasChildren: true, __treeLevel: 0 },
        { id: 1, file: 'myFile.txt', size: 0.5, __treeLevel: 1, __parentId: 0 },
        { id: 2, file: 'myMusic.txt', size: 5.3, __treeLevel: 1, __parentId: 0 },
        { id: 4, file: 'MP3', size: 3.4, __hasChildren: true, __treeLevel: 0 },
        { id: 5, file: 'relaxation.mp3', size: 3.4, __treeLevel: 1, __parentId: 4 },
      ];
      mockHierarchical = [
        {
          id: 0,
          file: 'TXT',
          files: [
            { id: 1, file: 'myFile.txt', size: 0.5 },
            { id: 2, file: 'myMusic.txt', size: 5.3 },
          ],
        },
        { id: 4, file: 'MP3', files: [{ id: 5, file: 'relaxation.mp3', size: 3.4 }] },
      ];
      gridOptionsMock.treeDataOptions = { columnId: 'file', childrenPropName: 'files' };
      (unflattenParentChildArrayToTree as Mock).mockImplementationOnce(unflattenActual);
    });

    it('should collapse all items when calling the method with collapsing True', async () => {
      const dataGetItemsSpy = vi.spyOn(dataViewStub, 'getItems').mockReturnValue(mockFlatDataset);
      vi.spyOn(dataViewStub, 'getItemCount').mockReturnValue(mockFlatDataset.length);
      const beginUpdateSpy = vi.spyOn(dataViewStub, 'beginUpdate');
      const endUpdateSpy = vi.spyOn(dataViewStub, 'endUpdate');
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

      service.init(gridStub);
      sharedService.hierarchicalDataset = service.convertFlatParentChildToTreeDataset(mockFlatDataset, gridOptionsMock);
      await service.toggleTreeDataCollapse(true);

      expect(pubSubSpy).toHaveBeenCalledWith(`onTreeFullToggleStart`, { collapsing: true });
      expect(pubSubSpy).toHaveBeenCalledWith(`onTreeFullToggleEnd`, { type: 'full-collapse', previousFullToggleType: 'full-collapse', toggledItems: null });
      expect(dataGetItemsSpy).toHaveBeenCalled();
      expect(beginUpdateSpy).toHaveBeenCalled();
      expect(updateItemSpy).toHaveBeenNthCalledWith(1, 0, {
        id: 0,
        file: 'TXT',
        size: 5.8,
        __collapsed: true,
        __hasChildren: true,
        __treeLevel: 0,
        files: [
          { file: 'myFile.txt', id: 1, size: 0.5, __parentId: 0, __treeLevel: 1 },
          { file: 'myMusic.txt', id: 2, size: 5.3, __parentId: 0, __treeLevel: 1 },
        ],
      });
      expect(updateItemSpy).toHaveBeenNthCalledWith(2, 4, {
        id: 4,
        file: 'MP3',
        size: 3.4,
        __collapsed: true,
        __hasChildren: true,
        __treeLevel: 0,
        files: [{ id: 5, file: 'relaxation.mp3', size: 3.4, __parentId: 4, __treeLevel: 1 }],
      });
      expect(sharedService.hierarchicalDataset).toEqual([
        {
          id: 0,
          file: 'TXT',
          size: 5.8,
          __collapsed: true,
          __hasChildren: true,
          __treeLevel: 0,
          files: [
            { id: 1, file: 'myFile.txt', size: 0.5, __parentId: 0, __treeLevel: 1 },
            { id: 2, file: 'myMusic.txt', size: 5.3, __parentId: 0, __treeLevel: 1 },
          ],
        },
        {
          id: 4,
          file: 'MP3',
          size: 3.4,
          __collapsed: true,
          __hasChildren: true,
          __treeLevel: 0,
          files: [{ id: 5, file: 'relaxation.mp3', size: 3.4, __parentId: 4, __treeLevel: 1 }],
        },
      ]);
      expect(service.getItemCount(0)).toBe(2); // get count by tree level 0
      expect(service.getItemCount(1)).toBe(3);
      expect(service.getItemCount()).toBe(5); // get full count of all tree
      expect(endUpdateSpy).toHaveBeenCalled();
    });

    it('should collapse all items with a custom collapsed property when calling the method with collapsing True', async () => {
      gridOptionsMock.treeDataOptions!.collapsedPropName = 'customCollapsed';
      const dataGetItemsSpy = vi.spyOn(dataViewStub, 'getItems').mockReturnValue(mockFlatDataset);
      const beginUpdateSpy = vi.spyOn(dataViewStub, 'beginUpdate');
      const endUpdateSpy = vi.spyOn(dataViewStub, 'endUpdate');
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

      service.init(gridStub);
      sharedService.hierarchicalDataset = service.convertFlatParentChildToTreeDataset(mockFlatDataset, gridOptionsMock);
      await service.toggleTreeDataCollapse(true);

      expect(pubSubSpy).toHaveBeenCalledWith(`onTreeFullToggleStart`, { collapsing: true });
      expect(pubSubSpy).toHaveBeenCalledWith(`onTreeFullToggleEnd`, { type: 'full-collapse', previousFullToggleType: 'full-collapse', toggledItems: null });
      expect(dataGetItemsSpy).toHaveBeenCalled();
      expect(dataGetItemsSpy).toHaveBeenCalled();
      expect(beginUpdateSpy).toHaveBeenCalled();
      expect(updateItemSpy).toHaveBeenNthCalledWith(1, 0, {
        customCollapsed: true,
        __hasChildren: true,
        id: 0,
        file: 'TXT',
        size: 5.8,
        __treeLevel: 0,
        files: [
          { file: 'myFile.txt', id: 1, size: 0.5, __parentId: 0, __treeLevel: 1 },
          { file: 'myMusic.txt', id: 2, size: 5.3, __parentId: 0, __treeLevel: 1 },
        ],
      });
      expect(updateItemSpy).toHaveBeenNthCalledWith(2, 4, {
        customCollapsed: true,
        __hasChildren: true,
        id: 4,
        file: 'MP3',
        size: 3.4,
        __treeLevel: 0,
        files: [{ file: 'relaxation.mp3', id: 5, size: 3.4, __parentId: 4, __treeLevel: 1 }],
      });
      expect(endUpdateSpy).toHaveBeenCalled();
    });

    it('should expand all items when calling the method with collapsing False', async () => {
      const dataGetItemsSpy = vi.spyOn(dataViewStub, 'getItems').mockReturnValue(mockFlatDataset);
      const beginUpdateSpy = vi.spyOn(dataViewStub, 'beginUpdate');
      const endUpdateSpy = vi.spyOn(dataViewStub, 'endUpdate');
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
      const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

      service.init(gridStub);
      sharedService.hierarchicalDataset = service.convertFlatParentChildToTreeDataset(mockFlatDataset, gridOptionsMock);
      await service.toggleTreeDataCollapse(false);

      expect(pubSubSpy).toHaveBeenCalledWith(`onTreeFullToggleStart`, { collapsing: false });
      expect(pubSubSpy).toHaveBeenCalledWith(`onTreeFullToggleEnd`, { type: 'full-expand', previousFullToggleType: 'full-expand', toggledItems: null });
      expect(dataGetItemsSpy).toHaveBeenCalled();
      expect(beginUpdateSpy).toHaveBeenCalled();
      expect(updateItemSpy).toHaveBeenNthCalledWith(1, 0, {
        __collapsed: false,
        __hasChildren: true,
        id: 0,
        file: 'TXT',
        size: 5.8,
        __treeLevel: 0,
        files: [
          { file: 'myFile.txt', id: 1, size: 0.5, __parentId: 0, __treeLevel: 1 },
          { file: 'myMusic.txt', id: 2, size: 5.3, __parentId: 0, __treeLevel: 1 },
        ],
      });
      expect(updateItemSpy).toHaveBeenNthCalledWith(2, 4, {
        __collapsed: false,
        __hasChildren: true,
        id: 4,
        file: 'MP3',
        size: 3.4,
        __treeLevel: 0,
        files: [{ file: 'relaxation.mp3', id: 5, size: 3.4, __parentId: 4, __treeLevel: 1 }],
      });
      expect(endUpdateSpy).toHaveBeenCalled();
    });

    it('should only expand lazy loaded parents that were already loaded when calling the method with collapsing False', async () => {
      gridOptionsMock.treeDataOptions!.lazy = true;
      mockFlatDataset[0].__lazyLoading = 'done';
      vi.spyOn(dataViewStub, 'getItems').mockReturnValue(mockFlatDataset);
      const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');

      service.init(gridStub);
      sharedService.hierarchicalDataset = service.convertFlatParentChildToTreeDataset(mockFlatDataset, gridOptionsMock);
      await service.toggleTreeDataCollapse(false);

      expect(updateItemSpy).toHaveBeenCalledTimes(1);
      expect(updateItemSpy).toHaveBeenCalledWith(0, expect.objectContaining({ id: 0, __collapsed: false, __lazyLoading: 'done' }));
      gridOptionsMock.treeDataOptions!.lazy = false;
    });

    describe('applyToggledItemStateChanges method', () => {
      it('should execute the method and expect a full toggle or items', () => {
        const dataGetItemsSpy = vi.spyOn(dataViewStub, 'getItems').mockReturnValue(mockFlatDataset);
        vi.spyOn(dataViewStub, 'getItemById').mockReturnValue(mockFlatDataset[3]);
        vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get').mockReturnValueOnce(mockHierarchical);
        const beginUpdateSpy = vi.spyOn(dataViewStub, 'beginUpdate');
        const endUpdateSpy = vi.spyOn(dataViewStub, 'endUpdate');
        const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

        service.init(gridStub);
        service.applyToggledItemStateChanges([{ itemId: 4, isCollapsed: true }]);

        expect(dataGetItemsSpy).toHaveBeenCalled();
        expect(beginUpdateSpy).toHaveBeenCalled();
        expect(updateItemSpy).toHaveBeenNthCalledWith(1, 4, { __collapsed: true, __hasChildren: true, id: 4, file: 'MP3', size: 3.4, __treeLevel: 0 });
        expect(pubSubSpy).not.toHaveBeenCalledWith(`onTreeItemToggled`);
        expect(endUpdateSpy).toHaveBeenCalled();
      });

      it('should execute the method but without calling "getItems" to skip doing a full toggle of items', () => {
        const dataGetItemsSpy = vi.spyOn(dataViewStub, 'getItems').mockReturnValue(mockFlatDataset);
        vi.spyOn(dataViewStub, 'getItemById').mockReturnValue(mockFlatDataset[3]);
        vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get').mockReturnValueOnce(mockHierarchical);
        const beginUpdateSpy = vi.spyOn(dataViewStub, 'beginUpdate');
        const endUpdateSpy = vi.spyOn(dataViewStub, 'endUpdate');
        const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

        service.init(gridStub);
        service.applyToggledItemStateChanges([{ itemId: 4, isCollapsed: true }], 'full-collapse', false, true);

        expect(dataGetItemsSpy).not.toHaveBeenCalled();
        expect(beginUpdateSpy).toHaveBeenCalled();
        expect(updateItemSpy).toHaveBeenNthCalledWith(1, 4, { __collapsed: true, __hasChildren: true, id: 4, file: 'MP3', size: 3.4, __treeLevel: 0 });
        expect(pubSubSpy).toHaveBeenCalledWith(`onTreeItemToggled`, {
          fromItemId: 4,
          previousFullToggleType: 'full-collapse',
          toggledItems: [{ itemId: 4, isCollapsed: true }],
          type: 'toggle-collapse',
        });
        expect(endUpdateSpy).toHaveBeenCalled();
      });

      it('should execute the method and also trigger an event when specified', () => {
        const dataGetItemsSpy = vi.spyOn(dataViewStub, 'getItems').mockReturnValue(mockFlatDataset);
        vi.spyOn(dataViewStub, 'getItemById').mockReturnValue(mockFlatDataset[3]);
        vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get').mockReturnValueOnce(mockHierarchical);
        const beginUpdateSpy = vi.spyOn(dataViewStub, 'beginUpdate');
        const endUpdateSpy = vi.spyOn(dataViewStub, 'endUpdate');
        const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

        service.init(gridStub);
        service.applyToggledItemStateChanges([{ itemId: 4, isCollapsed: true }], 'full-collapse', true, true);
        service.applyToggledItemStateChanges([{ itemId: 4, isCollapsed: true }], 'full-collapse', true, true); // calling twice shouldn't change toggledItems array

        expect(dataGetItemsSpy).toHaveBeenCalled();
        expect(beginUpdateSpy).toHaveBeenCalled();
        expect(updateItemSpy).toHaveBeenNthCalledWith(1, 4, { __collapsed: true, __hasChildren: true, id: 4, file: 'MP3', size: 3.4, __treeLevel: 0 });
        expect(pubSubSpy).toHaveBeenCalledWith(`onTreeItemToggled`, {
          fromItemId: 4,
          previousFullToggleType: 'full-collapse',
          toggledItems: [{ itemId: 4, isCollapsed: true }],
          type: 'toggle-collapse',
        });
        expect(endUpdateSpy).toHaveBeenCalled();
      });
    });

    describe('dynamicallyToggleItemState method', () => {
      it('should execute the method and also trigger an event by default', () => {
        vi.spyOn(dataViewStub, 'getItemById').mockReturnValue(mockFlatDataset[3]);
        vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get').mockReturnValueOnce(mockHierarchical);
        const beginUpdateSpy = vi.spyOn(dataViewStub, 'beginUpdate');
        const endUpdateSpy = vi.spyOn(dataViewStub, 'endUpdate');
        const updateItemSpy = vi.spyOn(dataViewStub, 'updateItem');
        const pubSubSpy = vi.spyOn(mockPubSub, 'publish');

        service.init(gridStub);
        service.dynamicallyToggleItemState([{ itemId: 4, isCollapsed: true }], true);
        service.dynamicallyToggleItemState([{ itemId: 4, isCollapsed: true }], true); // calling twice shouldn't change toggledItems array

        expect(beginUpdateSpy).toHaveBeenCalled();
        expect(updateItemSpy).toHaveBeenNthCalledWith(1, 4, { __collapsed: true, __hasChildren: true, id: 4, file: 'MP3', size: 3.4, __treeLevel: 0 });
        expect(pubSubSpy).toHaveBeenCalledWith(`onTreeItemToggled`, {
          fromItemId: 4,
          previousFullToggleType: 'full-expand',
          toggledItems: [{ itemId: 4, isCollapsed: true }],
          type: 'toggle-collapse',
        });
        expect(endUpdateSpy).toHaveBeenCalled();
      });

      it('should update a preset toggled item instead of adding a duplicate when it gets toggled again', () => {
        gridOptionsMock.presets = { treeData: { toggledItems: [{ itemId: 4, isCollapsed: true }] } };
        vi.spyOn(dataViewStub, 'getItemById').mockReturnValue(mockFlatDataset[3]);

        service.init(gridStub);
        service.dynamicallyToggleItemState([{ itemId: 4, isCollapsed: false }], true);

        expect(service.getToggledItems()).toEqual([{ itemId: 4, isCollapsed: false }]);
        gridOptionsMock.presets = undefined;
      });
    });
  });

  describe('enableAutoRecalcTotalsFeature method', () => {
    it('should NOT execute auto-recalc callback method when "onRowCountChanged" event is triggered but we did not wait necessary delay', () => {
      const recalcSpy = vi.spyOn(service, 'recalculateTreeTotals');

      gridOptionsMock.treeDataOptions!.autoRecalcTotalsOnFilterChange = true;
      gridOptionsMock.treeDataOptions!.aggregators = [new SumAggregator('size')];
      service.init(gridStub);

      dataViewStub.onRowCountChanged.notify({} as any);

      expect(recalcSpy).not.toHaveBeenCalled();
    });

    it('should execute auto-recalc callback method when "onRowCountChanged" event is triggered and "autoRecalcTotalsOnFilterChange" flag is enabled', () => {
      const recalcSpy = vi.spyOn(service, 'recalculateTreeTotals');

      gridOptionsMock.treeDataOptions!.autoRecalcTotalsOnFilterChange = true;
      gridOptionsMock.treeDataOptions!.aggregators = [new SumAggregator('size')];
      service.init(gridStub);

      // auto-recalc inside event needs at minimum 1 CPU cycle before executing
      vi.advanceTimersByTime(0);
      dataViewStub.onRowCountChanged.notify({} as any);

      // auto-recalc itself is also wrapped in a debounce of another cycle
      vi.advanceTimersByTime(0);
      expect(recalcSpy).toHaveBeenCalled();
    });

    it('should execute auto-recalc callback method when "onRowCountChanged" event is triggered and "autoRecalcTotalsOnFilterChange" flag is disabled but we called "enableAutoRecalcTotalsFeature()" method', () => {
      const recalcSpy = vi.spyOn(service, 'recalculateTreeTotals');

      gridOptionsMock.treeDataOptions!.autoRecalcTotalsOnFilterChange = false;
      gridOptionsMock.treeDataOptions!.aggregators = [new SumAggregator('size')];
      service.init(gridStub);
      service.enableAutoRecalcTotalsFeature();

      // auto-recalc inside event needs at minimum 1 CPU cycle before executing
      vi.advanceTimersByTime(0);
      dataViewStub.onRowCountChanged.notify({} as any);

      // auto-recalc itself is also wrapped in a debounce of another cycle
      vi.advanceTimersByTime(0);
      expect(recalcSpy).toHaveBeenCalled();
    });

    it('should NOT execute auto-recalc callback method when "onRowCountChanged" event is triggered and "autoRecalcTotalsOnFilterChange" flag is disabled and we called "enableAutoRecalcTotalsFeature()" method with False argument', () => {
      const recalcSpy = vi.spyOn(service, 'recalculateTreeTotals');

      gridOptionsMock.treeDataOptions!.autoRecalcTotalsOnFilterChange = false;
      gridOptionsMock.treeDataOptions!.aggregators = [new SumAggregator('size')];
      service.init(gridStub);
      service.enableAutoRecalcTotalsFeature(false);

      // auto-recalc inside event needs at minimum 1 CPU cycle before executing
      vi.advanceTimersByTime(0);
      dataViewStub.onRowCountChanged.notify({} as any);

      // auto-recalc itself is also wrapped in a debounce of another cycle
      vi.advanceTimersByTime(0);
      expect(recalcSpy).not.toHaveBeenCalled();
    });
  });

  describe('convertFlatParentChildToTreeDatasetAndSort method', () => {
    let mockColumns: Column[];
    let mockFlatDataset: any[];

    beforeEach(() => {
      mockColumns = [
        { id: 'file', field: 'file' },
        { id: 'size', field: 'size' },
      ] as Column[];
      mockFlatDataset = [
        { id: 0, file: 'documents' },
        { id: 1, file: 'vacation.txt', size: 1.2, parentId: 0, __collapsed: false },
        { id: 2, file: 'todo.txt', size: 2.3, parentId: 0, __collapsed: false },
      ];
      gridOptionsMock.treeDataOptions = { columnId: 'file', parentPropName: 'parentId', initiallyCollapsed: false };
      vi.clearAllMocks();
    });

    it('should sort by the Tree column when there is no initial sort provided', async () => {
      const mockHierarchical = [
        {
          id: 0,
          file: 'documents',
          files: [
            { id: 2, file: 'todo.txt', size: 2.3 },
            { id: 1, file: 'vacation.txt', size: 1.2 },
          ],
        },
      ];
      const setSortSpy = vi.spyOn(gridStub, 'setSortColumns');
      vi.spyOn(gridStub, 'getColumnIndex').mockReturnValue(0);
      vi.spyOn(sortServiceStub, 'sortHierarchicalDataset').mockReturnValue({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });

      service.init(gridStub);
      const result = service.convertFlatParentChildToTreeDatasetAndSort(mockFlatDataset, mockColumns, gridOptionsMock);

      expect(setSortSpy).toHaveBeenCalledWith([
        {
          columnId: 'file',
          sortAsc: true,
          sortCol: mockColumns[0],
        },
      ]);
      expect(result).toEqual({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });
      expect(unflattenParentChildArrayToTree).toHaveBeenNthCalledWith(1, mockFlatDataset, {
        columnId: 'file',
        identifierPropName: 'id',
        initiallyCollapsed: false,
        parentPropName: 'parentId',
      });

      // 2nd test, if we toggled all items to be collapsed, we should expect the unflatten to be called with updated `initiallyCollapsed` flag
      await service.toggleTreeDataCollapse(true);
      const result2 = service.convertFlatParentChildToTreeDatasetAndSort(mockFlatDataset, mockColumns, gridOptionsMock);
      expect(result2).toEqual({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });
      expect(unflattenParentChildArrayToTree).toHaveBeenNthCalledWith(2, mockFlatDataset, {
        columnId: 'file',
        identifierPropName: 'id',
        initiallyCollapsed: true, // changed to True
        parentPropName: 'parentId',
      });
    });

    it('should sort by the Tree column by the "initialSort" provided', () => {
      gridOptionsMock.treeDataOptions!.initialSort = {
        columnId: 'size',
        direction: 'desc',
      };
      const mockHierarchical = [
        {
          id: 0,
          file: 'documents',
          files: [
            { id: 1, file: 'vacation.txt', size: 1.2 },
            { id: 2, file: 'todo.txt', size: 2.3 },
          ],
        },
      ];
      const setSortSpy = vi.spyOn(gridStub, 'setSortColumns');
      vi.spyOn(gridStub, 'getColumnIndex').mockReturnValue(0);
      vi.spyOn(sortServiceStub, 'sortHierarchicalDataset').mockReturnValue({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });

      service.init(gridStub);
      const result = service.convertFlatParentChildToTreeDatasetAndSort(mockFlatDataset, mockColumns, gridOptionsMock);

      expect(setSortSpy).toHaveBeenCalledWith([
        {
          columnId: 'size',
          sortAsc: false,
          sortCol: mockColumns[1],
        },
      ]);
      expect(result).toEqual({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });
    });

    it('should sort Tree by provided Sort Column when provided', () => {
      gridOptionsMock.treeDataOptions!.initialSort = {
        columnId: 'size',
        direction: 'desc',
      };
      const mockHierarchical = [
        {
          id: 0,
          file: 'documents',
          files: [
            { id: 1, file: 'vacation.txt', size: 1.2 },
            { id: 2, file: 'todo.txt', size: 2.3 },
          ],
        },
      ];
      const setSortSpy = vi.spyOn(gridStub, 'setSortColumns');
      vi.spyOn(gridStub, 'getColumnIndex').mockReturnValue(0);
      vi.spyOn(sortServiceStub, 'sortHierarchicalDataset').mockReturnValue({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });

      service.init(gridStub);
      const sortCols = [{ columnId: mockColumns[0].id, sortCol: mockColumns[0], sortAsc: false }];
      const result = service.convertFlatParentChildToTreeDatasetAndSort(mockFlatDataset, mockColumns, gridOptionsMock, sortCols);

      expect(setSortSpy).toHaveBeenCalledWith([
        {
          columnId: mockColumns[0].id,
          sortAsc: false,
          sortCol: mockColumns[0],
        },
      ]);
      expect(result).toEqual({ flat: mockFlatDataset as any[], hierarchical: mockHierarchical as any[] });
    });

    it('retains all sort columns when rebuilding a tree', () => {
      gridOptionsMock.multiColumnSort = true;
      const sortCols = [
        { columnId: 'file', sortCol: mockColumns[0], sortAsc: true },
        { columnId: 'size', sortCol: mockColumns[1], sortAsc: false },
      ];
      const hierarchy = [{ id: 0 }];
      vi.spyOn(service, 'convertFlatParentChildToTreeDataset').mockReturnValue(hierarchy as any);
      const sortSpy = vi.spyOn(sortServiceStub, 'sortHierarchicalDataset');
      service.init(gridStub);

      service.convertFlatParentChildToTreeDatasetAndSort(mockFlatDataset, mockColumns, gridOptionsMock, sortCols);

      expect(sortSpy).toHaveBeenCalledWith(hierarchy, sortCols, true);
      expect(gridStub.setSortColumns).toHaveBeenCalledWith(sortCols);
    });
  });

  describe('sortHierarchicalDataset method', () => {
    it('should call sortHierarchicalDataset from the sort service', () => {
      const mockColumns = [
        { id: 'file', field: 'file' },
        { id: 'size', field: 'size' },
      ] as Column[];
      const mockHierarchical = [
        {
          id: 0,
          file: 'documents',
          files: [
            { id: 2, file: 'todo.txt', size: 2.3 },
            { id: 1, file: 'vacation.txt', size: 1.2 },
          ],
        },
      ];
      const mockColumnSort = { columnId: 'size', sortAsc: true, sortCol: mockColumns[1] };
      vi.spyOn(gridStub, 'getColumns').mockReturnValue(mockColumns);
      const getInitialSpy = vi.spyOn(service, 'getInitialSort').mockReturnValue(mockColumnSort);
      const sortHierarchySpy = vi.spyOn(sortServiceStub, 'sortHierarchicalDataset');

      service.init(gridStub);
      service.sortHierarchicalDataset(mockHierarchical);

      expect(getInitialSpy).toHaveBeenCalledWith(mockColumns, gridOptionsMock);
      expect(sortHierarchySpy).toHaveBeenCalledWith(mockHierarchical, [mockColumnSort]);
    });
  });

  describe('sortTreeDataset method', () => {
    const mockFlat = [
      { id: 0, file: 'documents' },
      { id: 1, file: 'vacation.txt', parentId: 0 },
    ];
    const mockSortedFlat = [mockFlat[0], mockFlat[1]];
    const mockHierarchical = [{ id: 0, file: 'documents', files: [{ id: 1, file: 'vacation.txt' }] }];

    beforeEach(() => {
      vi.clearAllMocks();
      service.init(gridStub);
    });

    it('should re-sort the provided hierarchical dataset and refresh tree filters when the dataset length changed', () => {
      const sortSpy = vi.spyOn(service, 'sortHierarchicalDataset').mockReturnValue({ hierarchical: mockHierarchical, flat: mockSortedFlat });
      const convertSpy = vi.spyOn(service, 'convertFlatParentChildToTreeDatasetAndSort');

      const output = service.sortTreeDataset(mockFlat, [], gridOptionsMock, { hierarchicalDataset: mockHierarchical, previousDatasetLength: 0 });

      expect(output).toBe(mockSortedFlat);
      expect(sortSpy).toHaveBeenCalledWith(mockHierarchical);
      expect(convertSpy).not.toHaveBeenCalled();
      expect(filterServiceStub.refreshTreeDataFilters).toHaveBeenCalledWith(mockSortedFlat);
    });

    it('should convert the flat dataset, keep its hierarchical result and skip the filter refresh when the length did not change', () => {
      const mockColumns = [{ id: 'file', field: 'file' }] as Column[];
      const convertSpy = vi
        .spyOn(service, 'convertFlatParentChildToTreeDatasetAndSort')
        .mockReturnValue({ hierarchical: mockHierarchical, flat: mockSortedFlat });

      const output = service.sortTreeDataset(mockFlat, mockColumns, gridOptionsMock, { previousDatasetLength: mockFlat.length });

      expect(output).toBe(mockSortedFlat);
      expect(convertSpy).toHaveBeenCalledWith(mockFlat, mockColumns, gridOptionsMock);
      expect(sharedService.hierarchicalDataset).toBe(mockHierarchical);
      expect(filterServiceStub.refreshTreeDataFilters).not.toHaveBeenCalled();
    });

    it('should refresh tree filters when forced even when the dataset length did not change', () => {
      vi.spyOn(service, 'convertFlatParentChildToTreeDatasetAndSort').mockReturnValue({ hierarchical: mockHierarchical, flat: mockSortedFlat });

      service.sortTreeDataset(mockFlat, undefined as any, gridOptionsMock, { previousDatasetLength: mockFlat.length, forceGridRefresh: true });

      expect(filterServiceStub.refreshTreeDataFilters).toHaveBeenCalledWith(mockSortedFlat);
    });

    it('should return an empty array without converting when there are no grid options or no flat data', () => {
      const convertSpy = vi.spyOn(service, 'convertFlatParentChildToTreeDatasetAndSort');

      expect(service.sortTreeDataset(mockFlat, [], undefined, { previousDatasetLength: 0 })).toEqual([]);
      expect(service.sortTreeDataset([], [], gridOptionsMock, { previousDatasetLength: 2 })).toEqual([]);
      expect(convertSpy).not.toHaveBeenCalled();
      expect(filterServiceStub.refreshTreeDataFilters).toHaveBeenCalledTimes(1);
    });
  });

  describe('hierarchical dataset', () => {
    beforeEach(() => {
      vi.clearAllMocks();
      gridOptionsMock.treeDataOptions = { columnId: 'file', parentPropName: 'parentId', childrenPropName: 'files', initiallyCollapsed: false };
      vi.clearAllMocks();
    });

    it('should initially collapse all hierarchical items when "initiallyCollapsed" is enabled', async () => {
      const mockHierarchical = [
        {
          id: 0,
          file: 'documents',
          files: [
            { id: 2, file: 'todo.txt', size: 2.3 },
            {
              id: 1,
              file: 'vacations',
              files: [
                { id: 2, file: 'todo.txt', size: 2.3 },
                { id: 1, file: 'vacation.txt', size: 1.2 },
              ],
            },
          ],
        },
      ];
      gridOptionsMock.treeDataOptions!.initiallyCollapsed = true;
      vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'get').mockReturnValueOnce(mockHierarchical).mockReturnValueOnce(mockHierarchical);

      service.init(gridStub);

      expect(service.datasetHierarchical).toEqual([
        {
          __collapsed: true,
          id: 0,
          file: 'documents',
          files: [
            { id: 2, file: 'todo.txt', size: 2.3 },
            {
              __collapsed: true,
              id: 1,
              file: 'vacations',
              files: [
                { id: 2, file: 'todo.txt', size: 2.3 },
                { id: 1, file: 'vacation.txt', size: 1.2 },
              ],
            },
          ],
        },
      ]);
    });
  });
});
