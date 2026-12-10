import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SlickEvent, SlickEventData, type SlickDataView, type SlickEventHandler, type SlickGrid } from '../../core/index.js';
import type { ExtensionUtility } from '../../extensions/extensionUtility.js';
import type { Column, GridOption } from '../../interfaces/index.js';
import { HeaderGroupingService } from '../headerGrouping.service.js';

const gridId = 'grid1';
const gridUid = 'slickgrid_124343';
const containerId = 'demo-container';

const gridOptionMock = {
  createPreHeaderPanel: true,
  enablePagination: true,
  enableTranslate: false,
} as GridOption;

const dataViewStub = {
  refresh: vi.fn(),
  sort: vi.fn(),
  onRowCountChanged: new SlickEvent(),
  reSort: vi.fn(),
} as unknown as SlickDataView;

const resizerPluginStub = {
  pluginName: 'resizer',
  init: vi.fn(),
  destroy: vi.fn(),
  onGridAfterResize: new SlickEvent(),
};

const gridStub = {
  autosizeColumns: vi.fn(),
  getColumnIndex: vi.fn(),
  getData: () => dataViewStub,
  getOptions: () => gridOptionMock,
  getColumns: vi.fn(),
  getColumnsInRenderedOrder: vi.fn(),
  getHeaderColumn: vi.fn(),
  getPinnedColumns: vi.fn().mockReturnValue([]),
  getHeadersWidth: vi.fn(),
  getHeaderColumnWidthDiff: vi.fn(),
  getPluginByName: vi.fn(),
  getPreHeaderPanel: vi.fn(),
  getPreHeaderPanelLeft: vi.fn(),
  getPreHeaderPanelRight: vi.fn(),
  getSortColumns: vi.fn(),
  invalidate: vi.fn(),
  onAutosizeColumns: new SlickEvent(),
  onAfterUpdateColumns: new SlickEvent(),
  onColumnsDrag: new SlickEvent(),
  onColumnsReordered: new SlickEvent(),
  onColumnsResized: new SlickEvent(),
  onRendered: new SlickEvent(),
  onSetOptions: new SlickEvent(),
  onScroll: new SlickEvent(),
  onSort: new SlickEvent(),
  render: vi.fn(),
  setColumns: vi.fn(),
  setOptions: vi.fn(),
  setSortColumns: vi.fn(),
  updateColumns: vi.fn(),
} as unknown as SlickGrid;

const mockExtensionUtility = {
  translateItems: vi.fn(),
} as unknown as ExtensionUtility;

vi.useFakeTimers();

// define a <div> container to simulate the grid container
const template = `<div id="${containerId}" style="height: 800px; width: 600px; overflow: hidden; display: block;">
    <div id="slickGridContainer-${gridId}" class="grid-pane" style="width: 100%;">
      <div id="${gridId}" class="${gridUid}" style="width: 100%">
      <div class="slick-header-root" tabindex="0" style="width: 100%;">
        <div class="slick-preheader-panel slick-state-default slick-header" style="overflow:hidden;position:relative;">
          <div style="width: 2815px; left: -1000px;" class="slick-header-columns">All your colums div here</div>
        </div>
      </div>
    </div>
  </div>`;

describe('HeaderGroupingService', () => {
  let service: HeaderGroupingService;
  let slickgridEventHandler: SlickEventHandler;

  beforeEach(() => {
    const div = document.createElement('div');
    div.innerHTML = template;
    document.body.appendChild(div);

    service = new HeaderGroupingService(mockExtensionUtility);
    slickgridEventHandler = service['_eventHandler'];
  });

  afterEach(() => {
    vi.clearAllMocks();
    service.dispose();
    gridOptionMock.enableTranslate = false;
    gridStub.getOptions = () => gridOptionMock;
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should dispose of the event handler', () => {
    const spy = vi.spyOn(slickgridEventHandler, 'unsubscribeAll');
    service.dispose();
    expect(spy).toHaveBeenCalled();
  });

  it('should not call the "renderPreHeaderRowGroupingTitles" when there are no grid options', () => {
    gridStub.getOptions = () => undefined as any;
    const spy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');
    service.init(gridStub);
    expect(spy).not.toHaveBeenCalled();
  });

  describe('init method', () => {
    let mockColumns: Column[];
    let setTimeoutSpy: any;

    beforeEach(() => {
      const mockParentPreHeaderElm = document.createElement('div');
      const mockPreHeaderPanelElm = document.createElement('div');
      mockPreHeaderPanelElm.className = 'slick-header-columns';
      mockPreHeaderPanelElm.style.left = '-1000px';
      mockPreHeaderPanelElm.style.width = '2815px';
      mockParentPreHeaderElm.appendChild(mockPreHeaderPanelElm);
      mockColumns = [
        { id: 'title', name: 'Title', field: 'title', sortable: true, columnGroup: 'Common Factor' },
        { id: 'duration', name: 'Duration', field: 'duration', width: 100, columnGroup: 'Common Factor' },
        { id: 'category', name: 'Category', field: 'category', columnGroup: 'Common Factor' },
        { id: 'start', name: 'Start', field: 'start' },
      ];
      gridStub.getColumns = vi.fn();
      gridStub.getPinnedColumns = vi.fn().mockReturnValue([]);
      gridStub.getColumnsInRenderedOrder = vi.fn();
      vi.spyOn(gridStub, 'getPluginByName').mockReturnValue(resizerPluginStub);
      vi.spyOn(gridStub, 'getColumnsInRenderedOrder').mockReturnValue(mockColumns);
      vi.spyOn(gridStub, 'getPreHeaderPanel').mockReturnValue(mockPreHeaderPanelElm);
      vi.spyOn(gridStub, 'getPreHeaderPanelLeft').mockReturnValue(document.createElement('div'));
      vi.spyOn(gridStub, 'getPreHeaderPanelRight').mockReturnValue(document.createElement('div'));
      setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout');
    });

    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should call the "renderPreHeaderRowGroupingTitles" on initial load even when there are no column definitions', () => {
      const renderSpy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');
      gridStub.getColumns = () => undefined as any;

      service.init(gridStub);
      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 75);
    });

    it('should call the "renderPreHeaderRowGroupingTitles" after triggering a grid "onAutosizeColumns"', () => {
      const renderSpy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');

      service.init(gridStub);
      gridStub.onAutosizeColumns.notify({ columns: [], grid: gridStub }, new SlickEventData(), gridStub);
      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(2);
      expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 75);
    });

    it('should call the "renderPreHeaderRowGroupingTitles" after triggering a grid "onAfterUpdateColumns"', () => {
      const renderSpy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');

      service.init(gridStub);
      gridStub.onAfterUpdateColumns.notify({ columns: [], grid: gridStub }, new SlickEventData(), gridStub);
      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(2);
      expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 75);
    });

    it('should call the "renderPreHeaderRowGroupingTitles" after triggering a grid "onColumnsDrag"', () => {
      const renderSpy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');

      service.init(gridStub);
      gridStub.onColumnsDrag.notify({ triggeredByColumn: '', resizeHandle: document.createElement('div'), grid: gridStub }, new SlickEventData(), gridStub);
      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(2);
      expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 75);
    });

    it('should call the "renderPreHeaderRowGroupingTitles" after triggering a grid "onRendered"', () => {
      const renderSpy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');

      service.init(gridStub);
      gridStub.onRendered.notify({ startRow: 0, endRow: 10, grid: gridStub }, new SlickEventData(), gridStub);
      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(2);
      expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 75);
    });

    it('should call the "renderPreHeaderRowGroupingTitles" after calling the "translateHeaderGrouping" method', () => {
      gridOptionMock.enableTranslate = true;
      const renderSpy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');
      const translateSpy = vi.spyOn(mockExtensionUtility, 'translateItems');
      const getColSpy = vi.spyOn(gridStub, 'getColumns');
      const updateColumSpy = vi.spyOn(gridStub, 'updateColumns');

      service.init(gridStub);
      service.translateHeaderGrouping();

      expect(getColSpy).toHaveBeenCalled();
      expect(updateColumSpy).toHaveBeenCalled();
      expect(translateSpy).toHaveBeenCalled();
      expect(renderSpy).toHaveBeenCalledTimes(2); // 1x by the init, 1x by translateHeaderGrouping
    });

    it('should render the pre-header row grouping title DOM element', () => {
      const renderSpy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');
      const divHeaderColumns = document.getElementsByClassName('slick-header-columns');

      service.init(gridStub);
      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 75);
      expect(divHeaderColumns.length).toBeGreaterThan(2);
      expect(divHeaderColumns[0].outerHTML).toEqual(`<div style="width: 2815px; left: -1000px;" class="slick-header-columns">All your colums div here</div>`);
    });

    it('should split and align a column group across docking bands', () => {
      const columnsWithSplitGroup: Column[] = [
        { id: 'select', name: '', field: 'select', width: 40 },
        { id: 'start', name: 'Start', field: 'start', width: 100, columnGroup: 'Period' },
        { id: 'duration', name: 'Duration', field: 'duration', width: 80, columnGroup: 'Common Factor' },
        { id: 'finish', name: 'Finish', field: 'finish', width: 100, columnGroup: 'Period' },
        { id: 'action', name: 'Action', field: 'action', width: 60 },
      ];
      vi.spyOn(gridStub, 'getColumnsInRenderedOrder').mockReturnValue([columnsWithSplitGroup[1], columnsWithSplitGroup[0], ...columnsWithSplitGroup.slice(2)]);
      vi.spyOn(gridStub, 'getPinnedColumns').mockImplementation((side) => (side === 'left' ? [columnsWithSplitGroup[1]] : [columnsWithSplitGroup[4]]));
      vi.spyOn(gridStub, 'getHeaderColumnWidthDiff').mockReturnValue(0);

      service.init(gridStub);
      vi.runAllTimers();

      const groupHeaders = Array.from(gridStub.getPreHeaderPanel().children) as HTMLElement[];
      expect(groupHeaders.map((header) => header.textContent)).toEqual(['Period', '', 'Common Factor', 'Period', '']);
      expect(groupHeaders[0].classList.contains('slick-column-pinned-left')).toBe(true);
      expect(groupHeaders[4].classList.contains('slick-column-pinned-right')).toBe(true);
      expect(groupHeaders.slice(1, 4).every((header) => !header.className.includes('slick-column-pinned-'))).toBe(true);
      expect(groupHeaders.map((header) => header.style.width)).toEqual(['100px', '40px', '80px', '100px', '60px']);
    });

    it('should keep pinned group headers aligned during horizontal scrolling', () => {
      vi.spyOn(gridStub, 'getPinnedColumns').mockImplementation((side) => (side === 'left' ? [mockColumns[3]] : []));
      vi.spyOn(gridStub, 'getHeaderColumn').mockImplementation(() => {
        const header = document.createElement('div');
        Object.defineProperty(header, 'offsetWidth', { value: 120 });
        return header;
      });
      vi.spyOn(gridStub, 'getColumnsInRenderedOrder').mockReturnValue([mockColumns[3], mockColumns[0], mockColumns[1], mockColumns[2]]);

      service.init(gridStub);
      vi.runAllTimers();

      const preHeaderPanel = gridStub.getPreHeaderPanel();
      const pinnedGroupHeader = preHeaderPanel.querySelector<HTMLElement>('.slick-column-pinned-left');
      const pinnedMask = preHeaderPanel.querySelector<HTMLElement>('.slick-pinned-group-mask');
      expect(pinnedGroupHeader).toBeTruthy();
      expect(pinnedGroupHeader?.style.getPropertyValue('--slick-docking-scroll-left')).toBe('0px');
      expect(pinnedMask?.style.width).toBe('120px');

      gridStub.onScroll.notify({ scrollLeft: 114.667, scrollTop: 0, scrollHeight: 0, grid: gridStub }, new SlickEventData(), gridStub);

      expect(pinnedGroupHeader?.style.getPropertyValue('--slick-docking-scroll-left')).toBe('114.667px');
      expect(pinnedMask?.style.transform).toBe('translateX(114.667px)');
      const headerMeasureCount = (gridStub.getHeaderColumn as any).mock.calls.length;

      gridStub.onScroll.notify({ scrollLeft: 114.667, scrollTop: 50, scrollHeight: 0, grid: gridStub }, new SlickEventData(), gridStub);

      expect(gridStub.getHeaderColumn).toHaveBeenCalledTimes(headerMeasureCount);
      expect(pinnedMask?.style.transform).toBe('translateX(114.667px)');
    });

    it('should refresh the cached pinned width after columns are resized', () => {
      let headerWidth = 120;
      vi.spyOn(gridStub, 'getPinnedColumns').mockImplementation((side) => (side === 'left' ? [mockColumns[3]] : []));
      vi.spyOn(gridStub, 'getHeaderColumn').mockImplementation(() => {
        const header = document.createElement('div');
        Object.defineProperty(header, 'offsetWidth', { value: headerWidth });
        return header;
      });
      vi.spyOn(gridStub, 'getColumnsInRenderedOrder').mockReturnValue([mockColumns[3], mockColumns[0], mockColumns[1], mockColumns[2]]);

      service.init(gridStub);
      vi.runAllTimers();

      const preHeaderPanel = gridStub.getPreHeaderPanel();
      const pinnedMask = preHeaderPanel.querySelector<HTMLElement>('.slick-pinned-group-mask');
      expect(pinnedMask?.style.width).toBe('120px');
      const headerMeasureCount = (gridStub.getHeaderColumn as any).mock.calls.length;

      headerWidth = 140;
      mockColumns[3].width = (mockColumns[3].width || 0) + 1;
      gridStub.onColumnsResized.notify({ triggeredByColumn: 'start', grid: gridStub }, new SlickEventData(), gridStub);

      expect(gridStub.getHeaderColumn).toHaveBeenCalledTimes(headerMeasureCount + 1);
      const resizedPinnedMask = preHeaderPanel.querySelector<HTMLElement>('.slick-pinned-group-mask');
      expect(resizedPinnedMask?.style.width).toBe('140px');
    });

    it('should exit early from "syncPinnedGroupHeaders" when there is no pre-header panel', () => {
      vi.spyOn(gridStub, 'getPreHeaderPanel').mockReturnValue(undefined as unknown as HTMLDivElement);

      expect(() => service.syncPinnedGroupHeaders()).not.toThrow();
    });

    it('should preserve pre-header elements when the rendered layout is unchanged', () => {
      service.init(gridStub);
      vi.runAllTimers();
      const firstGroupHeader = gridStub.getPreHeaderPanel().firstElementChild;

      gridStub.onRendered.notify({ startRow: 0, endRow: 10, grid: gridStub }, new SlickEventData(), gridStub);

      expect(gridStub.getPreHeaderPanel().firstElementChild).toBe(firstGroupHeader);
    });

    it('should render the pre-header row grouping title after changing pinning with DataView "onRowCountChanged"', () => {
      const divHeaderColumns = document.getElementsByClassName('slick-header-columns');
      vi.spyOn(gridStub, 'getColumns').mockReturnValue(mockColumns);
      const renderSpy = vi.spyOn(service, 'renderPreHeaderRowGroupingTitles');

      service.init(gridStub);
      dataViewStub.onRowCountChanged.notify(
        { current: 0, callingOnRowsChanged: false, previous: 0, dataView: dataViewStub, itemCount: 0, changedRows: [] },
        new SlickEventData(),
        gridStub
      );
      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(1);
      expect(setTimeoutSpy).toHaveBeenCalledTimes(2);
      expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 0);
      expect(divHeaderColumns.length).toBeGreaterThan(2);
      expect(divHeaderColumns[0].outerHTML).toEqual(`<div style="width: 2815px; left: -1000px;" class="slick-header-columns">All your colums div here</div>`);
    });
  });
});
