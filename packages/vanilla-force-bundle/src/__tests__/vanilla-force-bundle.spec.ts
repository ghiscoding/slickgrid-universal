import {
  SharedService,
  type BackendUtilityService,
  type CollectionService,
  type Column,
  type ExtensionService,
  type ExtensionUtility,
  type FilterService,
  type GridEventService,
  type GridOption,
  type GridService,
  type GridStateService,
  type HeaderGroupingService,
  type OnRowCountChangedEventArgs,
  type OnRowsChangedEventArgs,
  type OnSetItemsCalledEventArgs,
  type PaginationService,
  type ResizerService,
  type SlickDataView,
  type SlickEditorLock,
  type SlickEventHandler,
  type SlickGrid,
  type SortService,
  type TranslaterService,
  type TreeDataService,
} from '@slickgrid-universal/common';
import { SlickCompositeEditorComponent } from '@slickgrid-universal/composite-editor-component';
import { SlickCustomTooltip } from '@slickgrid-universal/custom-tooltip-plugin';
import { EventPubSubService } from '@slickgrid-universal/event-pub-sub';
import { ExcelExportService } from '@slickgrid-universal/excel-export';
import { TextExportService } from '@slickgrid-universal/text-export';
import { UniversalContainerService } from '@slickgrid-universal/vanilla-bundle';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { MockSlickEvent, MockSlickEventHandler } from '../../../../test/mockSlickEvent.js';
import { RxJsResourceStub } from '../../../../test/rxjsResourceStub.js';
import { TranslateServiceStub } from '../../../../test/translateServiceStub.js';
import { TreeDataService as TreeDataServiceSource } from '../../../common/src/services/treeData.service.js';
import { SalesforceResizerService } from '../salesforce-resizer.service.js';
import { VanillaForceGridBundle } from '../vanilla-force-bundle.js';

vi.mock('@slickgrid-universal/vanilla-bundle', () => import('../../../vanilla-bundle/src/index.js'));

vi.useFakeTimers();

const extensionServiceStub = {
  addRxJsResource: vi.fn(),
  bindDifferentExtensions: vi.fn(),
  createExtensionsBeforeGridCreation: vi.fn(),
  dispose: vi.fn(),
  renderColumnHeaders: vi.fn(),
  translateAllExtensions: vi.fn(),
  translateCellMenu: vi.fn(),
  translateColumnHeaders: vi.fn(),
  translateColumnPicker: vi.fn(),
  translateContextMenu: vi.fn(),
  translateGridMenu: vi.fn(),
  translateHeaderMenu: vi.fn(),
} as unknown as ExtensionService;
Object.defineProperty(extensionServiceStub, 'extensionList', { get: vi.fn(() => {}), set: vi.fn(), configurable: true });

const mockExtensionUtility = {
  translateItems: vi.fn(),
} as unknown as ExtensionUtility;

const headerGroupingServiceStub = {
  init: vi.fn(),
  dispose: vi.fn(),
  translateHeaderGrouping: vi.fn(),
} as unknown as HeaderGroupingService;

const backendUtilityServiceStub = {
  addRxJsResource: vi.fn(),
  executeBackendProcessesCallback: vi.fn(),
  executeBackendCallback: vi.fn(),
  onBackendError: vi.fn(),
  refreshBackendDataset: vi.fn(),
} as unknown as BackendUtilityService;

const collectionServiceStub = {
  filterCollection: vi.fn(),
  singleFilterCollection: vi.fn(),
  sortCollection: vi.fn(),
} as unknown as CollectionService;

const filterServiceStub = {
  addRxJsResource: vi.fn(),
  clearFilters: vi.fn(),
  dispose: vi.fn(),
  init: vi.fn(),
  bindBackendOnFilter: vi.fn(),
  bindLocalOnFilter: vi.fn(),
  bindLocalOnSort: vi.fn(),
  bindBackendOnSort: vi.fn(),
  populateColumnFilterSearchTermPresets: vi.fn(),
  refreshTreeDataFilters: vi.fn(),
  getColumnFilters: vi.fn(),
} as unknown as FilterService;

const gridEventServiceStub = {
  init: vi.fn(),
  dispose: vi.fn(),
  bindOnBeforeEditCell: vi.fn(),
  bindOnCellChange: vi.fn(),
  bindOnClick: vi.fn(),
} as unknown as GridEventService;

const gridServiceStub = {
  init: vi.fn(),
  dispose: vi.fn(),
} as unknown as GridService;

const gridStateServiceStub = {
  init: vi.fn(),
  dispose: vi.fn(),
  addRxJsResource: vi.fn(),
  loadSlickGridEditors: vi.fn(),
  syncPluginColumns: vi.fn(),
  getAssociatedGridColumns: vi.fn(),
  getCurrentGridState: vi.fn(),
  needToPreserveRowSelection: vi.fn(),
} as unknown as GridStateService;

const paginationServiceStub = {
  totalItems: 0,
  addRxJsResource: vi.fn(),
  init: vi.fn(),
  dispose: vi.fn(),
  getFullPagination: vi.fn(),
  updateTotalItems: vi.fn(),
} as unknown as PaginationService;

const resizerServiceStub = {
  dispose: vi.fn(),
  init: vi.fn(),
  resizeGrid: vi.fn(),
  resizeColumnsByCellContent: vi.fn(),
} as unknown as ResizerService;

Object.defineProperty(paginationServiceStub, 'totalItems', {
  get: vi.fn(() => 0),
  set: vi.fn(),
});

const sortServiceStub = {
  addRxJsResource: vi.fn(),
  bindBackendOnSort: vi.fn(),
  bindLocalOnSort: vi.fn(),
  dispose: vi.fn(),
  loadGridSorters: vi.fn(),
  processTreeDataInitialSort: vi.fn(),
  sortHierarchicalDataset: vi.fn(),
} as unknown as SortService;

const treeDataServiceStub = {
  init: vi.fn(),
  convertFlatParentChildToTreeDataset: vi.fn(),
  convertFlatParentChildToTreeDatasetAndSort: vi.fn(),
  dispose: vi.fn(),
  handleOnCellClick: vi.fn(),
  sortHierarchicalDataset: vi.fn(),
  toggleTreeDataCollapse: vi.fn(),
  // run the real shared sorting logic against the stubbed collaborators
  filterService: filterServiceStub,
  sharedService: new SharedService(),
  sortTreeDataset: TreeDataServiceSource.prototype.sortTreeDataset,
} as unknown as TreeDataService;

const mockDataView = {
  constructor: vi.fn(),
  init: vi.fn(),
  destroy: vi.fn(),
  beginUpdate: vi.fn(),
  endUpdate: vi.fn(),
  getFilteredItemCount: vi.fn(),
  getItem: vi.fn(),
  getItemCount: vi.fn(),
  getItems: vi.fn(),
  getItemMetadata: vi.fn(),
  getLength: vi.fn(),
  getPagingInfo: vi.fn(),
  mapIdsToRows: vi.fn(),
  mapRowsToIds: vi.fn(),
  onRowsChanged: new MockSlickEvent<OnRowsChangedEventArgs>(),
  onRowCountChanged: new MockSlickEvent<OnRowCountChangedEventArgs>(),
  onSetItemsCalled: new MockSlickEvent<OnSetItemsCalledEventArgs>(),
  reSort: vi.fn(),
  setGrid: vi.fn(),
  setItems: vi.fn(),
  syncGridSelection: vi.fn(),
} as unknown as SlickDataView;

const mockSlickEventHandler = {
  handlers: [],
  notify: vi.fn(),
  subscribe: vi.fn(),
  unsubscribe: vi.fn(),
  unsubscribeAll: vi.fn(),
} as unknown as SlickEventHandler;

const mockGetEditorLock = {
  isActive: () => true,
  commitCurrentEdit: vi.fn(),
} as unknown as SlickEditorLock;

const mockGrid = {
  autosizeColumns: vi.fn(),
  destroy: vi.fn(),
  init: vi.fn(),
  invalidate: vi.fn(),
  getActiveCellNode: vi.fn(),
  getColumns: vi.fn(),
  getCellEditor: vi.fn(),
  getEditorLock: () => mockGetEditorLock,
  getUID: () => 'slickgrid_12345',
  getContainerNode: vi.fn(),
  getData: vi.fn(),
  getFrozenColumnId: vi.fn(),
  getGridPosition: vi.fn(),
  getOptions: vi.fn(),
  getSelectionModel: vi.fn(),
  getScrollbarDimensions: vi.fn(),
  updateRow: vi.fn(),
  render: vi.fn(),
  registerPlugin: vi.fn(),
  reRenderColumns: vi.fn(),
  resizeCanvas: vi.fn(),
  setColumns: vi.fn(),
  setHeaderRowVisibility: vi.fn(),
  setOptions: vi.fn(),
  setSelectedRows: vi.fn(),
  onClick: new MockSlickEvent(),
  onClicked: new MockSlickEvent(),
  onColumnsReordered: new MockSlickEvent(),
  onSetOptions: new MockSlickEvent(),
  onRendered: vi.fn(),
  onScroll: vi.fn(),
  onDataviewCreated: new MockSlickEvent(),
} as unknown as SlickGrid;

const mockSlickCustomTooltip = {
  init: vi.fn(),
} as unknown as SlickCustomTooltip;

vi.mock('@slickgrid-universal/custom-tooltip-plugin', () => ({
  SlickCustomTooltip: vi.fn().mockImplementation(function () {
    return mockSlickCustomTooltip;
  }),
}));

const mockExcelExportService = {
  init: vi.fn(),
} as unknown as TextExportService;

const mockTextExportService = {
  init: vi.fn(),
} as unknown as TextExportService;

vi.mock('@slickgrid-universal/excel-export', () => ({
  ExcelExportService: vi.fn().mockImplementation(function () {
    return mockExcelExportService;
  }),
}));

vi.mock('@slickgrid-universal/text-export', () => ({
  TextExportService: vi.fn().mockImplementation(function () {
    return mockTextExportService;
  }),
}));

const template = `<div class="demo-container"><div class="grid1"></div></div>`;
const slickEventHandler = new MockSlickEventHandler() as unknown as SlickEventHandler;

vi.mock('@slickgrid-universal/common', async (importOriginal) => {
  const actual = (await importOriginal()) as any;
  return {
    ...actual,
    GlobalGridOptions: (await import('../../../common/src/global-grid-options.js')).GlobalGridOptions,
    applyHtmlToElement: (elm: HTMLElement, val: any) => {
      elm.innerHTML = `${val || ''}`;
    },
    autoAddEditorFormatterToColumnsWithEditor: vi.fn(),
    SlickGrid: vi.fn().mockImplementation(function () {
      return mockGrid;
    }),
    SlickEventHandler: vi.fn().mockImplementation(function () {
      return mockSlickEventHandler;
    }),
    SlickDataView: vi.fn().mockImplementation(function () {
      return mockDataView;
    }),
  };
});

describe('Vanilla-Force-Grid-Bundle Component instantiated via Constructor', () => {
  let component: VanillaForceGridBundle;
  let divContainer: HTMLDivElement;
  let cellDiv: HTMLDivElement;
  let columnDefinitions: Column[];
  let gridOptions: GridOption;
  let sharedService: SharedService;
  let eventPubSubService: EventPubSubService;
  let translateService: TranslateServiceStub;
  const container = new UniversalContainerService();
  let dataset: any[] = [];

  beforeEach(() => {
    dataset = [];
    divContainer = document.createElement('div');
    cellDiv = document.createElement('div');
    divContainer.innerHTML = template;
    divContainer.appendChild(cellDiv);
    document.body.appendChild(divContainer);
    columnDefinitions = [{ id: 'name', field: 'name' }];
    gridOptions = {
      enableExcelExport: false,
      dataView: null,
      autoResize: {
        bottomPadding: 45,
        calculateAvailableSizeBy: 'window',
        minHeight: 180,
        minWidth: 300,
        rightPadding: 0,
      },
    } as unknown as GridOption;
    sharedService = new SharedService();
    translateService = new TranslateServiceStub();
    eventPubSubService = new EventPubSubService(divContainer);
    vi.spyOn(mockGrid, 'getOptions').mockReturnValue(gridOptions);
    vi.spyOn(mockGrid, 'getData').mockReturnValue(mockDataView as unknown as SlickDataView);
    dataset = [];

    component = new VanillaForceGridBundle(divContainer, columnDefinitions, gridOptions, dataset, undefined, {
      backendUtilityService: backendUtilityServiceStub,
      collectionService: collectionServiceStub,
      eventPubSubService,
      extensionService: extensionServiceStub,
      extensionUtility: mockExtensionUtility,
      filterService: filterServiceStub,
      gridEventService: gridEventServiceStub,
      gridService: gridServiceStub,
      gridStateService: gridStateServiceStub,
      headerGroupingService: headerGroupingServiceStub,
      paginationService: paginationServiceStub,
      resizerService: resizerServiceStub,
      sharedService,
      sortService: sortServiceStub,
      treeDataService: treeDataServiceStub,
      translaterService: translateService as unknown as TranslaterService,
      universalContainerService: container,
    });
  });

  afterEach(() => {
    component?.dispose();
  });

  it('should make sure SlickVanillaGridBundle is defined', () => {
    expect(component).toBeTruthy();
    expect(component.isGridInitialized).toBeTruthy();
  });

  it('should use the Salesforce resizer by default and preserve an injected resizer', () => {
    expect(component.resizerService).toBe(resizerServiceStub);
    const initSpy = vi.spyOn(VanillaForceGridBundle.prototype, 'initialization').mockImplementation(() => {});
    const defaultComponent = new VanillaForceGridBundle(document.createElement('div'));
    initSpy.mockRestore();
    expect(defaultComponent.resizerService).toBeInstanceOf(SalesforceResizerService);
    defaultComponent.dispose();
  });

  it('should create a grid and expect multiple event published', () => {
    const pubSubSpy = vi.spyOn(eventPubSubService, 'publish');

    component.initialization(divContainer, slickEventHandler);
    const instances = component.instances;

    expect(pubSubSpy).toHaveBeenCalled();
    expect(pubSubSpy).toHaveBeenNthCalledWith(1, 'onBeforeGridCreate', true);
    expect(pubSubSpy).toHaveBeenNthCalledWith(2, 'onDataviewCreated', expect.any(Object));
    expect(pubSubSpy).toHaveBeenNthCalledWith(3, 'onGridCreated', expect.any(Object));
    expect(pubSubSpy).toHaveBeenNthCalledWith(4, 'onSlickerGridCreated', instances);

    component.dispose();
    expect(pubSubSpy).toHaveBeenNthCalledWith(5, 'onBeforeGridDestroy', expect.any(Object));
  });

  describe('initialization method', () => {
    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should initialize the grid with a fixed height when provided in the grid options', () => {
      const fixedHeight = 100;
      const resizerSpy = vi.spyOn(resizerServiceStub, 'resizeGrid');

      component.options = { gridHeight: fixedHeight };
      component.initialization(divContainer, slickEventHandler);

      expect(resizerSpy).toHaveBeenCalledWith(0, { height: fixedHeight, width: undefined });
    });

    it('should initialize the grid with a fixed height when provided in the grid options', () => {
      const fixedHeight = 100;
      const resizerSpy = vi.spyOn(resizerServiceStub, 'resizeGrid');

      component.options = { gridHeight: fixedHeight };
      component.initialization(divContainer, slickEventHandler);

      expect(resizerSpy).toHaveBeenCalledWith(0, { height: fixedHeight, width: undefined });
    });

    it('should initialize the grid with a fixed width when provided in the grid options', () => {
      const fixedWidth = 255;
      const resizerSpy = vi.spyOn(resizerServiceStub, 'resizeGrid');

      component.options = { gridWidth: fixedWidth };
      component.initialization(divContainer, slickEventHandler);

      expect(resizerSpy).toHaveBeenCalledWith(0, { height: undefined, width: fixedWidth });
    });

    it('should initialize the grid with autoResize enabled and without height/width then expect a "gridResize" to be called for auto-resizing', () => {
      const resizerSpy = vi.spyOn(resizerServiceStub, 'resizeGrid');

      component.options = { enableAutoResize: true };
      component.initialization(divContainer, slickEventHandler);

      expect(resizerSpy).toHaveBeenCalledWith();
    });

    describe('options changed', () => {
      beforeEach(() => {
        vi.clearAllMocks();
        sharedService.slickGrid = mockGrid as unknown as SlickGrid;
        sharedService.gridOptions = gridOptions;
      });

      afterEach(() => {
        mockGrid.getOptions = vi.fn();
        vi.spyOn(mockGrid, 'getOptions').mockReturnValue(gridOptions);
      });

      it('accepts and exposes Salesforce options through the options accessor', () => {
        component.options = { enableDeepCopyDatasetOnPageLoad: true };

        expect(component.options.enableDeepCopyDatasetOnPageLoad).toBe(true);
        expect(mockGrid.setOptions).toHaveBeenCalledWith(expect.objectContaining({ enableDeepCopyDatasetOnPageLoad: true }), false, true);
        component.options.enableDeepCopyDatasetOnPageLoad = false;
        expect(component.options.enableDeepCopyDatasetOnPageLoad).toBe(false);
      });

      it('should merge grid options with global options when slickgrid "getOptions" does not exist yet', () => {
        mockGrid.getOptions = () => null as any;
        const setOptionSpy = vi.spyOn(mockGrid, 'setOptions');
        const sharedOptionSpy = vi.spyOn(SharedService.prototype, 'gridOptions', 'set');
        const mockData = [
          { firstName: 'John', lastName: 'Doe' },
          { firstName: 'Jane', lastName: 'Smith' },
        ];
        const mockGridOptions = { autoCommitEdit: false, autoResize: null as any };

        component.options = mockGridOptions;
        component.initialization(divContainer, slickEventHandler);
        component.dataset = mockData;

        expect(component.options.autoCommitEdit).toEqual(false);
        expect(setOptionSpy).toHaveBeenCalledWith(mockGridOptions, false, true);
        expect(sharedOptionSpy).toHaveBeenCalledWith(mockGridOptions);
      });

      it('should merge grid options with global options and expect bottom padding to be calculated', () => {
        mockGrid.getOptions = () => null as any;
        const setOptionSpy = vi.spyOn(mockGrid, 'setOptions');
        const sharedOptionSpy = vi.spyOn(SharedService.prototype, 'gridOptions', 'set');
        const mockData = [
          { firstName: 'John', lastName: 'Doe' },
          { firstName: 'Jane', lastName: 'Smith' },
        ];
        const mockGridOptions = { autoCommitEdit: false, autoResize: null as any };

        component.options = mockGridOptions;
        component.initialization(divContainer, slickEventHandler);
        component.dataset = mockData;

        expect(component.options.autoCommitEdit).toEqual(false);
        expect(setOptionSpy).toHaveBeenCalledWith(mockGridOptions, false, true);
        expect(sharedOptionSpy).toHaveBeenCalledWith(mockGridOptions);
      });

      it.each([false, true])('should replace hidden commands with Salesforce defaults enabled: %s', (useSalesforceDefaultGridOptions) => {
        const hideCommands = ['export-text-delimited'] as const;
        const input: GridOption = {
          useSalesforceDefaultGridOptions,
          gridMenu: { hideCommands: [...hideCommands] },
          contextMenu: { hideCommands: [] },
          headerMenu: { hideCommands: ['sort-asc'] },
          textExportOptions: { menuFormats: ['txt'] },
        };
        const options = component.mergeGridOptions(input);

        expect(options.gridMenu!.hideCommands).toEqual(hideCommands);
        expect(options.gridMenu!.hideCommands).not.toBe(input.gridMenu!.hideCommands);
        expect(input.gridMenu!.hideCommands).toEqual(hideCommands);
        expect(options.textExportOptions!.menuFormats).toEqual(['txt']);
        expect(options.textExportOptions!.menuFormats).not.toBe(input.textExportOptions!.menuFormats);
        expect(options.contextMenu!.hideCommands).toEqual([]);
        expect(options.headerMenu!.hideCommands).toEqual(['sort-asc']);

        const defaults = component.mergeGridOptions({ useSalesforceDefaultGridOptions });
        expect(defaults.gridMenu!.hideCommands).toBeUndefined();
        expect(defaults.contextMenu!.hideCommands).toBeUndefined();
        expect(defaults.textExportOptions!.menuFormats).toEqual(useSalesforceDefaultGridOptions ? ['csv'] : undefined);
      });

      it('should merge paginationOptions when some already exist', () => {
        const mockPagination = { pageSize: 2, pageSizes: [] };
        const paginationSrvSpy = vi.spyOn(paginationServiceStub, 'updateTotalItems');

        component.paginationOptions = mockPagination;

        expect(component.paginationOptions).toEqual({ ...mockPagination, totalItems: 0 });
        expect(paginationSrvSpy).toHaveBeenCalledWith(0, true);
      });

      it('should set brand new paginationOptions when none previously exist', () => {
        const mockPagination = { pageSize: 2, pageSizes: [], totalItems: 1 };
        const paginationSrvSpy = vi.spyOn(paginationServiceStub, 'updateTotalItems');

        component.paginationOptions = undefined;
        component.paginationOptions = mockPagination;

        expect(component.paginationOptions).toEqual(mockPagination);
        expect(paginationSrvSpy).toHaveBeenNthCalledWith(2, 1, true);
      });
    });

    describe('flag checks', () => {
      afterEach(() => {
        vi.clearAllMocks();
        // component.dispose();
        sharedService.slickGrid = mockGrid as unknown as SlickGrid;
      });

      it('should initialize HeaderGroupingService when "createPreHeaderPanel" grid option is enabled and "enableDraggableGrouping" is disabled', () => {
        const spy = vi.spyOn(headerGroupingServiceStub, 'init');

        component.options = { createPreHeaderPanel: true, enableDraggableGrouping: false } as unknown as GridOption;
        component.initialization(divContainer, slickEventHandler);

        // @ts-ignore
        expect(spy).toHaveBeenCalledWith(mockGrid, container);
      });

      it('should call "translateColumnHeaders" from ExtensionService when "enableTranslate" is set', () => {
        const spy = vi.spyOn(extensionServiceStub, 'translateColumnHeaders');

        component.options = { enableTranslate: true } as unknown as GridOption;
        component.initialization(divContainer, slickEventHandler);

        expect(spy).toHaveBeenCalled();
      });

      it('should initialize SlickCompositeEditorComponent when "enableCompositeEditor" is set', () => {
        component.options = { enableCompositeEditor: true, useSalesforceDefaultGridOptions: true } as unknown as GridOption;
        component.initialization(divContainer, slickEventHandler);

        expect(component.slickCompositeEditor instanceof SlickCompositeEditorComponent).toBe(true);
      });

      it('should initialize ExportService when "enableTextExport" is set when using Salesforce', () => {
        component.options = { enableExcelExport: true, enableTextExport: false, useSalesforceDefaultGridOptions: true } as unknown as GridOption;
        component.resetExternalResources();
        component.initialization(divContainer, slickEventHandler);

        expect(ExcelExportService).toHaveBeenCalled();
        expect(SlickCustomTooltip).toHaveBeenCalled();
        expect(component.registeredResources.length).toBe(5); // ExcelExportService, TextExportService, SlickCustomTooltip, GridService, GridStateService, SlickEmptyCompositeEditorComponent
      });

      it('should initialize ExportService when "enableTextExport" is set when using Salesforce', () => {
        component.options = { enableTextExport: true, useSalesforceDefaultGridOptions: true } as unknown as GridOption;
        component.resetExternalResources();
        component.initialization(divContainer, slickEventHandler);

        expect(TextExportService).toHaveBeenCalled();
        expect(SlickCustomTooltip).toHaveBeenCalled();
        expect(component.registeredResources.length).toBe(5); // ExcelExportService, TextExportService, SlickCustomTooltip, GridService, GridStateService, SlickEmptyCompositeEditorComponent
      });

      it('should add RxJS resource to all necessary Services when RxJS external resource is registered', () => {
        const rxjsMock = new RxJsResourceStub();
        const backendUtilitySpy = vi.spyOn(backendUtilityServiceStub, 'addRxJsResource');
        const filterServiceSpy = vi.spyOn(filterServiceStub, 'addRxJsResource');
        const sortServiceSpy = vi.spyOn(sortServiceStub, 'addRxJsResource');
        const paginationServiceSpy = vi.spyOn(paginationServiceStub, 'addRxJsResource');

        component.options = { externalResources: [rxjsMock] } as unknown as GridOption;
        component.registerExternalResources([rxjsMock], true);
        component.initialization(divContainer, slickEventHandler);

        expect(backendUtilitySpy).toHaveBeenCalled();
        expect(filterServiceSpy).toHaveBeenCalled();
        expect(sortServiceSpy).toHaveBeenCalled();
        expect(paginationServiceSpy).toHaveBeenCalled();
        expect(component.registeredResources.length).toBe(5); // RxJsResourceStub, GridService, GridStateService, CustomTooltip, SlickEmptyCompositeEditorComponent
        expect(component.registeredResources[0] instanceof RxJsResourceStub).toBe(true);
      });

      it('should destroy customElement and its DOM element when requested', () => {
        const spy = vi.spyOn(component, 'emptyGridContainerElm');

        component.initialization(divContainer, slickEventHandler);
        component.dispose(true);

        expect(spy).toHaveBeenCalledWith();
      });

      it('should bind local filter when "enableFiltering" is set', () => {
        const bindLocalSpy = vi.spyOn(filterServiceStub, 'bindLocalOnFilter');

        component.options = { enableFiltering: true } as unknown as GridOption;
        component.initialization(divContainer, slickEventHandler);

        expect(bindLocalSpy).toHaveBeenCalledWith(mockGrid);
      });

      it('should bind local sort when "enableSorting" is set', () => {
        const bindLocalSpy = vi.spyOn(sortServiceStub, 'bindLocalOnSort');

        component.options = { enableSorting: true } as unknown as GridOption;
        component.initialization(divContainer, slickEventHandler);

        expect(bindLocalSpy).toHaveBeenCalledWith(mockGrid);
      });

      it('should refresh a local grid and change pagination options pagination when a preset for it is defined in grid options', () => {
        const expectedPageNumber = 2;
        const expectedTotalItems = 2;
        const refreshSpy = vi.spyOn(component, 'refreshGridData');

        const mockData = [
          { firstName: 'John', lastName: 'Doe' },
          { firstName: 'Jane', lastName: 'Smith' },
        ];
        vi.spyOn(mockDataView, 'getItems').mockReturnValueOnce(mockData);
        component.options = {
          enablePagination: true,
          presets: { pagination: { pageSize: 2, pageNumber: expectedPageNumber } },
        };
        component.paginationOptions = undefined;
        component.paginationOptions = { pageSize: 2, pageNumber: 2, pageSizes: [2, 10, 25, 50], totalItems: 100 };

        component.initialization(divContainer, slickEventHandler);
        component.dataset = mockData;

        vi.runAllTimers();

        expect(component.paginationOptions!.pageSize).toBe(2);
        expect(component.paginationOptions!.pageNumber).toBe(expectedPageNumber);
        expect(component.paginationOptions!.totalItems).toBe(expectedTotalItems);
        expect(refreshSpy).toHaveBeenCalledWith(mockData);
      });

      it('should refresh a local grid defined and change pagination options pagination when a preset is defined in grid options and total rows is different when Filters are applied', () => {
        const expectedPageNumber = 3;
        const expectedTotalItems = 2;
        const refreshSpy = vi.spyOn(component, 'refreshGridData');
        const getPagingSpy = vi
          .spyOn(mockDataView, 'getPagingInfo')
          .mockReturnValue({ pageNum: 1, totalRows: expectedTotalItems, pageSize: 10, totalPages: 15, dataView: mockDataView });

        const mockData = [
          { firstName: 'John', lastName: 'Doe' },
          { firstName: 'Jane', lastName: 'Smith' },
        ];
        component.options = {
          enableFiltering: true,
          enablePagination: true,
          presets: { pagination: { pageSize: 10, pageNumber: expectedPageNumber } },
        };
        component.paginationOptions = { pageSize: 10, pageNumber: 2, pageSizes: [10, 25, 50], totalItems: 100 };

        component.initialization(divContainer, slickEventHandler);
        component.dataset = mockData;

        vi.runAllTimers();

        expect(getPagingSpy).toHaveBeenCalled();
        expect(component.paginationOptions!.pageSize).toBe(10);
        expect(component.paginationOptions!.pageNumber).toBe(expectedPageNumber);
        expect(component.paginationOptions!.totalItems).toBe(expectedTotalItems);
        expect(refreshSpy).toHaveBeenCalledWith(mockData);
      });
    });

    describe('setHeaderRowVisibility grid method', () => {
      beforeEach(() => {
        vi.clearAllMocks();
      });

      it('should show the header row when "showHeaderRow" is called with argument True', () => {
        const setHeaderRowSpy = vi.spyOn(mockGrid, 'setHeaderRowVisibility');
        const setColumnSpy = vi.spyOn(mockGrid, 'setColumns');

        component.initialization(divContainer, slickEventHandler);
        component.showHeaderRow(true);

        expect(setHeaderRowSpy).toHaveBeenCalledWith(true);
        expect(setColumnSpy).toHaveBeenCalledTimes(1);
      });

      it('should show the header row when "showHeaderRow" is called with argument False', () => {
        const setHeaderRowSpy = vi.spyOn(mockGrid, 'setHeaderRowVisibility');
        const setColumnSpy = vi.spyOn(mockGrid, 'setColumns');

        component.initialization(divContainer, slickEventHandler);
        component.showHeaderRow(false);

        expect(setHeaderRowSpy).toHaveBeenCalledWith(false);
        expect(setColumnSpy).not.toHaveBeenCalled();
      });
    });

    describe('Tree Data View', () => {
      afterEach(() => {
        component?.dispose();
        vi.clearAllMocks();
      });

      it('should change flat dataset and expect "convertFlatParentChildToTreeDatasetAndSort" being called with other methods', () => {
        const mockFlatDataset = [
          { id: 0, file: 'documents' },
          { id: 1, file: 'vacation.txt', parentId: 0 },
        ];
        const mockHierarchical = [{ id: 0, file: 'documents', files: [{ id: 1, file: 'vacation.txt' }] }];
        const hierarchicalSpy = vi.spyOn(SharedService.prototype, 'hierarchicalDataset', 'set');
        const treeConvertAndSortSpy = vi
          .spyOn(treeDataServiceStub, 'convertFlatParentChildToTreeDatasetAndSort')
          .mockReturnValue({ hierarchical: mockHierarchical as any[], flat: mockFlatDataset as any[] });
        const refreshTreeSpy = vi.spyOn(filterServiceStub, 'refreshTreeDataFilters');

        component.options = {
          enableTreeData: true,
          treeDataOptions: {
            columnId: 'file',
            parentPropName: 'parentId',
            childrenPropName: 'files',
            initialSort: { columndId: 'file', direction: 'ASC' },
          },
        } as unknown as GridOption;
        component.initialization(divContainer, slickEventHandler);
        component.dataset = mockFlatDataset;

        expect(hierarchicalSpy).toHaveBeenCalledWith(mockHierarchical);
        expect(refreshTreeSpy).toHaveBeenCalled();
        expect(treeConvertAndSortSpy).toHaveBeenCalled();
      });
    });
  });
});

describe('Salesforce dataset preparation', () => {
  it('passes copied flat and hierarchical datasets to tree processing', () => {
    const grid = Object.create(VanillaForceGridBundle.prototype) as any;
    const dataset = [{ id: 1, nested: { value: 'original' } }];
    grid._gridOptions = { enableDeepCopyDatasetOnPageLoad: true, enableTreeData: true };
    grid._currentDatasetLength = 0;
    grid.sharedService = { hierarchicalDataset: [] };
    grid.slickGrid = {};
    grid.dataView = { getItems: () => [] };
    grid.sortTreeDataset = vi.fn((items) => {
      items[0].nested.value = 'changed';
      return items;
    });
    grid.refreshGridData = vi.fn();
    grid.suggestDateParsingWhenHelpful = vi.fn();
    grid.dataset = dataset;
    expect(dataset[0].nested.value).toBe('original');
    grid.dataView = undefined;
    grid.datasetHierarchical = dataset;
    grid.sharedService.hierarchicalDataset[0].nested.value = 'changed';
    expect(dataset[0].nested.value).toBe('original');
  });

  it('copies nested data only when enabled', () => {
    const grid = Object.create(VanillaForceGridBundle.prototype) as any;
    const dataset = [{ id: 1, nested: { value: 'original' } }];
    grid._gridOptions = { enableDeepCopyDatasetOnPageLoad: true };
    const copy = grid.prepareDataset(dataset);
    copy[0].nested.value = 'changed';
    expect(dataset[0].nested.value).toBe('original');
    grid._gridOptions.enableDeepCopyDatasetOnPageLoad = false;
    expect(grid.prepareDataset(dataset)).toBe(dataset);
  });
});
