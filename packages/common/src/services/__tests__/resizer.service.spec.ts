/// <reference types="node" />

import { EventPubSubService } from '@slickgrid-universal/event-pub-sub';
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from 'vitest';

import { SlickEvent, type SlickDataView, type SlickGrid } from '../../core/index.js';
import { Editors } from '../../editors/index.js';
import type { Column, GridOption } from '../../interfaces/index.js';
import { ResizerService } from '../resizer.service.js';

const DATAGRID_MIN_HEIGHT = 180;
const DATAGRID_MIN_WIDTH = 300;
const DATAGRID_BOTTOM_PADDING = 20;
const DATAGRID_FOOTER_HEIGHT = 25;
const DATAGRID_PAGINATION_HEIGHT = 35;
const GRID_UID = 'slickgrid_12345';
const GRID_ID = 'grid1';
const CONTAINER_ID = 'demo-container';

const template = `<div id="${CONTAINER_ID}" style="height: 800px; width: 600px; overflow: hidden; display: block;">
    <div id="slickGridContainer-${GRID_ID}" class="gridPane" style="width: 100%;">
      <div id="${GRID_ID}" class="${GRID_UID}" style="width: 100%">
       <div class="slickgrid-container">
          <div class="slick-viewport">
            <div class="slick-header"></div>
            <div class="grid-canvas"></div>
          </div>
        </div>
      </div>
    </div>
  </div>`;

const mockDataView = {
  constructor: vi.fn(),
  init: vi.fn(),
  destroy: vi.fn(),
  getItemMetadata: vi.fn(),
  getItem: vi.fn(),
  getGrouping: vi.fn(),
  getItemCount: vi.fn(),
  getItems: vi.fn(),
  getLength: vi.fn(),
  onRowsChanged: new SlickEvent(),
} as unknown as SlickDataView;

const gridStub = {
  autosizeColumns: vi.fn(),
  getContainerNode: vi.fn(),
  getCanvasNode: vi.fn(),
  getHeaderColumn: vi.fn(),
  getColumnIndex: vi.fn(),
  getColumns: vi.fn(),
  getOptions: vi.fn(),
  getRenderedRange: vi.fn(),
  getViewports: vi.fn(),
  getData: () => mockDataView,
  getUID: () => GRID_UID,
  reRenderColumns: vi.fn(),
  registerPlugin: vi.fn(),
  resizeCanvas: vi.fn(),
  setColumns: vi.fn(),
  setHeaderRowVisibility: vi.fn(),
  setTopPanelVisibility: vi.fn(),
  setPreHeaderPanelVisibility: vi.fn(),
  setOptions: vi.fn(),
  setSortColumns: vi.fn(),
  updateColumns: vi.fn(),
  onAutosizeColumns: new SlickEvent(),
  onColumnsResizeDblClick: new SlickEvent(),
  onSort: new SlickEvent(),
} as unknown as SlickGrid;

describe('Resizer Service', () => {
  let eventPubSubService: EventPubSubService;
  let service: ResizerService;
  let divContainer: HTMLDivElement;
  let mockGridOptions: GridOption;
  let resizeObserverMock: Mock<(callback: ResizeObserverCallback) => ResizeObserver>;

  beforeEach(() => {
    divContainer = document.createElement('div');
    divContainer.innerHTML = template;
    document.body.appendChild(divContainer);

    resizeObserverMock = vi.fn(function (this: ResizeObserver, callback: ResizeObserverCallback): ResizeObserver {
      this.observe = vi.fn().mockImplementation(() => {
        callback([], this); // Execute the callback on observe, similar to the window.ResizeObserver.
      });
      this.unobserve = vi.fn();
      this.disconnect = vi.fn();
      return this;
    });

    global.ResizeObserver = resizeObserverMock;

    eventPubSubService = new EventPubSubService();
    service = new ResizerService(eventPubSubService);
    mockGridOptions = {
      enableAutoResize: true,
      autoResize: {
        container: '.grid1',
        maxHeight: 800,
        maxWidth: 1200,
        rightPadding: 10,
      },
      enableFiltering: true,
      headerRowHeight: 30,
      createPreHeaderPanel: true,
      showPreHeaderPanel: true,
      preHeaderPanelHeight: 20,
      resizeByContentOptions: {},
    } as GridOption;
    vi.spyOn(gridStub, 'getCanvasNode').mockImplementation(() => divContainer.querySelector('.grid-canvas') as HTMLDivElement);
    vi.spyOn(gridStub, 'getOptions').mockReturnValue(mockGridOptions);
    vi.spyOn(gridStub, 'getContainerNode').mockReturnValue(divContainer.querySelector(`.${GRID_UID}`) as HTMLDivElement);
  });

  afterEach(() => {
    vi.clearAllMocks();
    service.dispose();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  describe('init method', () => {
    it('should report an initial resize rejection and still schedule the delayed resize', async () => {
      const error = new Error('Initial resize failed');
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
      const resizeSpy = vi.spyOn(service, 'resizeGrid').mockResolvedValue(undefined).mockRejectedValueOnce(error);

      try {
        service.init(gridStub, divContainer);
        await Promise.resolve();

        expect(consoleSpy).toHaveBeenCalledWith('Error:', error);
        expect(resizeSpy).toHaveBeenNthCalledWith(1);
        expect(resizeSpy).toHaveBeenNthCalledWith(2, 10, undefined);
      } finally {
        consoleSpy.mockRestore();
        resizeSpy.mockRestore();
      }
    });

    it('should throw an error when there is no grid object defined', () => {
      expect(() => service.init(null as any, divContainer)).toThrow(
        '[Slickgrid-Universal] Resizer Service requires a valid Grid object and DOM Element Container to be provided.'
      );
    });

    it('should call "bindAutoResizeDataGrid" when autoResize is enabled', () => {
      mockGridOptions.enableAutoResize = true;
      vi.spyOn(gridStub, 'getContainerNode').mockReturnValueOnce(null as any);
      const bindAutoResizeDataGridSpy = vi.spyOn(service, 'bindAutoResizeDataGrid').mockImplementation(function () {
        return null;
      });

      service.init(gridStub, divContainer);

      expect(bindAutoResizeDataGridSpy).toHaveBeenCalled();
      expect(service.getBrowserCanvas()).toBeDefined();
    });

    it('should not call "bindAutoResizeDataGrid" when autoResize is not enabled', () => {
      mockGridOptions.enableAutoResize = false;
      vi.spyOn(gridStub, 'getContainerNode').mockReturnValueOnce(null as any);
      const bindAutoResizeDataGridSpy = vi.spyOn(service, 'bindAutoResizeDataGrid').mockImplementation(function () {
        return null;
      });

      service.init(gridStub, divContainer);

      expect(bindAutoResizeDataGridSpy).not.toHaveBeenCalled();
    });

    it('should observe resize events on the container element when "resizeDetection" is "container"', () => {
      mockGridOptions.enableAutoResize = true;
      mockGridOptions.autoResize!.resizeDetection = 'container';
      const resizeContainer = document.createElement('div');
      mockGridOptions.autoResize!.container = resizeContainer;

      service.init(gridStub, divContainer);

      expect(resizeObserverMock.mock.instances.length).toBe(1);
      const observerInstance = resizeObserverMock.mock.instances[0] as ResizeObserver;

      expect(observerInstance.observe).toHaveBeenCalledTimes(1);
      expect(observerInstance.observe).toHaveBeenCalledWith(resizeContainer);
    });

    it('should throw an error when container element is not valid and "resizeDetection" is "container"', () => {
      mockGridOptions.enableAutoResize = true;
      mockGridOptions.autoResize!.resizeDetection = 'container';
      mockGridOptions.autoResize!.container = '#doesnotexist';

      expect(() => service.init(gridStub, divContainer)).toThrow(
        '[Slickgrid-Universal] Resizer Service requires a container when gridOption.autoResize.resizeDetection="container"'
      );
    });

    it('should execute "resizeGrid" when "resizeDetection" is "container"', () => {
      mockGridOptions.enableAutoResize = true;
      mockGridOptions.autoResize!.resizeDetection = 'container';
      const resizeContainer = document.createElement('div');
      mockGridOptions.autoResize!.container = resizeContainer;

      const resizeGridSpy = vi.spyOn(service, 'resizeGrid');

      service.init(gridStub, divContainer);

      expect(resizeGridSpy).toHaveBeenCalledWith();
    });

    it('should not execute "resizeGrid" when "resizeDetection" is "container" and the resizer is paused', () => {
      mockGridOptions.enableAutoResize = true;
      mockGridOptions.autoResize!.resizeDetection = 'container';
      const resizeContainer = document.createElement('div');
      mockGridOptions.autoResize!.container = resizeContainer;

      const resizeGridSpy = vi.spyOn(service, 'resizeGrid');

      service.pauseResizer(true);

      service.init(gridStub, divContainer);

      expect(resizeGridSpy).not.toHaveBeenCalled();
    });
  });

  describe('dispose method', () => {
    it('should clear resizeGrid timeout', () =>
      new Promise((done: any) => {
        service.init(gridStub, divContainer);

        const resizeGridWithDimensionsSpy = vi.spyOn(service, 'resizeGridWithDimensions');
        service.resizeGrid(1);
        service.dispose();

        setTimeout(() => {
          expect(resizeGridWithDimensionsSpy).not.toHaveBeenCalled();
          done();
        }, 2);
      }));

    it('should disconnect from resize events on the container element when "resizeDetection" is "container"', () => {
      mockGridOptions.enableAutoResize = true;
      mockGridOptions.autoResize!.resizeDetection = 'container';
      const resizeContainer = document.createElement('div');
      mockGridOptions.autoResize!.container = resizeContainer;

      service.init(gridStub, divContainer);

      service.dispose();

      expect(resizeObserverMock.mock.instances.length).toBe(1);
      const observerInstance = resizeObserverMock.mock.instances[0] as ResizeObserver;

      expect(observerInstance.disconnect).toHaveBeenCalledTimes(1);
    });
  });

  describe('resizeGrid method', () => {
    beforeEach(() => {
      // @ts-ignore
      navigator.__defineGetter__('userAgent', () => 'Netscape');
      mockGridOptions.gridId = 'grid1';
      vi.spyOn(mockDataView, 'getLength').mockReturnValue(10);
    });

    afterEach(() => {
      vi.clearAllMocks();
    });

    it('should return null when calling "bindAutoResizeDataGrid" method with a gridId that is not found in the DOM', () => {
      vi.spyOn(gridStub, 'getContainerNode').mockReturnValueOnce(null as any);
      service.init(gridStub, divContainer);
      const output = service.bindAutoResizeDataGrid();

      expect(output).toBeFalsy();
      expect(service['_eventHandler']).toBeTruthy();
    });

    it('should return null when calling "calculateGridNewDimensions" method with a gridId that is not found in the DOM', () => {
      vi.spyOn(gridStub, 'getContainerNode').mockReturnValueOnce(null as any);
      service.init(gridStub, divContainer);
      const output = service.calculateGridNewDimensions(mockGridOptions);
      expect(output).toBeFalsy();
    });

    it('should trigger a grid resize when a window resize event occurs', () => {
      // arrange
      const newHeight = 500;
      const fixedWidth = 800;
      mockGridOptions.gridWidth = fixedWidth;
      service.init(gridStub, divContainer);
      const previousHeight = window.innerHeight;
      const pubSubSpy = vi.spyOn(eventPubSubService, 'publish');
      const gridSpy = vi.spyOn(gridStub, 'getOptions');
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');
      const serviceResizeSpy = vi.spyOn(service, 'resizeGrid');

      // act
      // bind window resize & call a viewport resize
      service.bindAutoResizeDataGrid();
      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      const lastDimensions = service.getLastResizeDimensions();

      // so the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight" while the width it uses the container width
      // for that reason, we can only verify the height, while the width should be set as the minimum width from the constant because 0 is override by the constant
      const dimensionResult = { height: newHeight - DATAGRID_BOTTOM_PADDING, width: fixedWidth };

      // assert
      expect(gridSpy).toHaveBeenCalled();
      expect(serviceResizeSpy).toHaveBeenCalled();
      expect(window.innerHeight).not.toEqual(previousHeight);
      expect(serviceCalculateSpy).toHaveReturnedWith(dimensionResult);
      expect(lastDimensions).toEqual(dimensionResult);
      expect(pubSubSpy).toHaveBeenCalledWith(`onGridBeforeResize`);
      expect(pubSubSpy).toHaveBeenCalledWith(`onGridAfterResize`, dimensionResult);
    });

    it('should resize grid to a defined height and width when fixed dimensions are provided to the init method', () => {
      const fixedHeight = 330;
      const fixedWidth = 412;
      const windowHeight = 840;
      mockGridOptions.gridHeight = fixedHeight;
      mockGridOptions.gridWidth = fixedWidth;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: windowHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(mockGridOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: fixedHeight, width: fixedWidth });
    });

    it('should calculate new dimensions even when no container element is defined', () => {
      const newHeight = 440;
      const fixedWidth = 800;
      mockGridOptions.gridWidth = fixedWidth;
      mockGridOptions.autoResize!.container = undefined;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(mockGridOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: newHeight - DATAGRID_BOTTOM_PADDING, width: fixedWidth });
    });

    it('should calculate new dimensions when calculateGridNewDimensions is called', () => {
      const newHeight = 440;
      const fixedWidth = 800;
      mockGridOptions.gridWidth = fixedWidth;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(mockGridOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: newHeight - DATAGRID_BOTTOM_PADDING, width: fixedWidth });
    });

    it('should calculate new dimensions from dataset length when calculateGridNewDimensions is called and autoResize.autoHeight is enabled', () => {
      const newHeight = 440;
      const fixedWidth = 800;
      mockGridOptions.gridWidth = fixedWidth;
      mockGridOptions.autoResize!.autoHeight = true;
      mockGridOptions.rowHeight = 33;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(mockGridOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: mockGridOptions.rowHeight * 10, width: fixedWidth });
    });

    it('should calculate new dimensions, minus the custom footer height, when calculateGridNewDimensions is called', () => {
      const newHeight = 440;
      const fixedWidth = 800;
      const newOptions = { ...mockGridOptions, enablePagination: false, showCustomFooter: true } as GridOption;
      mockGridOptions.gridWidth = fixedWidth;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(newOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: newHeight - DATAGRID_BOTTOM_PADDING - DATAGRID_FOOTER_HEIGHT, width: fixedWidth });
    });

    it('should calculate new dimensions, minus the custom footer height passed in grid options, when calculateGridNewDimensions is called', () => {
      const newHeight = 440;
      const fixedWidth = 800;
      const footerHeight = 25;
      const newOptions = { ...mockGridOptions, enablePagination: false, showCustomFooter: true, customFooterOptions: { footerHeight } } as GridOption;
      mockGridOptions.gridWidth = fixedWidth;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(newOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: newHeight - DATAGRID_BOTTOM_PADDING - footerHeight, width: fixedWidth });
    });

    it('should use maxHeight when new dimensions are higher than maximum defined', () => {
      const newHeight = 1000;
      const fixedWidth = 800;
      mockGridOptions.gridWidth = fixedWidth;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(mockGridOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: mockGridOptions.autoResize!.maxHeight, width: fixedWidth });
    });

    it('should use maxWidth when new dimensions are higher than maximum defined', () => {
      const newWidth = 2000;
      const fixedHeight = 500;
      mockGridOptions.gridHeight = fixedHeight;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: newWidth });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(mockGridOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: fixedHeight, width: mockGridOptions.autoResize!.maxWidth });
    });

    it('should use minWidth constant when new dimensions are lower than minimum defined', () => {
      const newWidth = 20;
      const fixedHeight = 500;
      mockGridOptions.gridHeight = fixedHeight;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: newWidth });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(mockGridOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: fixedHeight, width: DATAGRID_MIN_WIDTH });
    });

    it('should calculate new width dimensions minus a padding when "rightPadding" is defined', () => {
      const newWidth = 800;
      const fixedHeight = 500;
      mockGridOptions.gridHeight = fixedHeight;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: newWidth });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions(mockGridOptions);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: fixedHeight, width: newWidth - mockGridOptions.autoResize!.rightPadding! });
    });

    it('should calculate new dimensions minus a padding when "bottomPadding" is defined in "autoResize" and calculateGridNewDimensions is called', () => {
      const newHeight = 422;
      const fixedWidth = 800;
      const inputBottomPadding = 13;
      mockGridOptions.gridWidth = fixedWidth;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions({ ...mockGridOptions, autoResize: { bottomPadding: inputBottomPadding } });

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      expect(serviceCalculateSpy).toHaveReturnedWith({ height: newHeight - inputBottomPadding, width: fixedWidth });
    });

    it.each([
      { boxSizing: 'content-box', border: '0px', padding: '0px', expectedHeight: 480 },
      { boxSizing: 'content-box', border: '3px', padding: '4px', expectedHeight: 466 },
      { boxSizing: 'border-box', border: '3px', padding: '4px', expectedHeight: 480 },
    ])('accounts for the computed grid box with $boxSizing and border $border', ({ boxSizing, border, padding, expectedHeight }) => {
      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 500 });
      service.init(gridStub, divContainer);
      const gridElm = gridStub.getContainerNode();
      Object.assign(gridElm.style, { boxSizing, border: `${border} solid black`, padding });

      expect(service.calculateGridNewDimensions({ ...mockGridOptions, autoResize: { bottomPadding: 20 } })?.height).toBe(expectedHeight);
    });

    it('keeps the fixed height with content-box borders', () => {
      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 300 });
      mockGridOptions.gridHeight = 230;
      service.init(gridStub, divContainer);
      const gridElm = gridStub.getContainerNode();
      Object.assign(gridElm.style, { boxSizing: 'content-box', border: '10px solid black' });
      expect(service.calculateGridNewDimensions({ ...mockGridOptions, autoResize: { minHeight: 280 } })?.height).toBe(230);
    });

    it('keeps the configured minimum height with content-box borders', () => {
      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 300 });
      service.init(gridStub, divContainer);
      const gridElm = gridStub.getContainerNode();
      Object.assign(gridElm.style, { boxSizing: 'content-box', border: '10px solid black' });
      expect(service.calculateGridNewDimensions({ ...mockGridOptions, autoResize: { minHeight: 280 } })?.height).toBe(280);
    });

    it('should use new dimensions when passed as argument to the "resizeGrid" method', () =>
      new Promise((done: any) => {
        const newHeight = 422;
        const newWidth = 804;
        service.init(gridStub, divContainer);

        service.resizeGrid(0, { height: newHeight, width: newWidth }).then((newDimensions) => {
          expect(newDimensions).toEqual({ height: newHeight, width: newWidth });
          done();
        });
      }));

    it('should calculate new dimensions minus the pagination height when pagination is enabled and resizeGrid is called with a delay', async () => {
      const pubSubSpy = vi.spyOn(eventPubSubService, 'publish');

      const newHeight = 440;
      const fixedWidth = 800;
      mockGridOptions.gridWidth = fixedWidth;
      mockGridOptions.enablePagination = true;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      const newGridDimensions = await service.resizeGrid(2);

      // same comment as previous test, the height dimension will work because calculateGridNewDimensions() uses "window.innerHeight"
      const calculatedDimensions = { height: newHeight - DATAGRID_BOTTOM_PADDING - DATAGRID_PAGINATION_HEIGHT, width: fixedWidth };
      expect(serviceCalculateSpy).toHaveReturnedWith(calculatedDimensions);
      expect(newGridDimensions).toEqual(calculatedDimensions);
      expect(pubSubSpy).toHaveBeenCalledWith('onGridBeforeResize');
      expect(pubSubSpy).toHaveBeenCalledWith('onGridAfterResize', newGridDimensions);
    });

    it('should calculate new dimensions by using the container dimensions (instead of the window dimensions) when calculateAvailableSizeBy is set to container', () => {
      const newHeight = 500;
      const fixedWidth = 800;
      const calculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');
      mockGridOptions.gridWidth = fixedWidth;
      service.init(gridStub, divContainer);
      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));
      service.calculateGridNewDimensions({ ...mockGridOptions, autoResize: { calculateAvailableSizeBy: 'container' } });

      // with JSDOM the height is always 0 so we can assume that the height will be the minimum height (without the padding)
      expect(calculateSpy).toHaveReturnedWith({ height: DATAGRID_MIN_HEIGHT, width: fixedWidth });
    });

    it('should call the autosizeColumns from the core lib when "enableAutoSizeColumns" is set and the new width is wider than prior width', () => {
      const newHeight = 520;
      mockGridOptions.enableAutoSizeColumns = true;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');
      const gridAutosizeSpy = vi.spyOn(gridStub, 'autosizeColumns');

      service.bindAutoResizeDataGrid();
      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));

      // with JSDOM the height is always 0 so we can assume that the height will be the minimum height (without the padding)
      expect(serviceCalculateSpy).toHaveBeenCalled();
      expect(gridAutosizeSpy).toHaveBeenCalled();
    });

    it('preserves preset widths on initial and height-only resizes, but autosizes when the width changes', () => {
      mockGridOptions.enableAutoSizeColumns = true;
      mockGridOptions.presets = { columns: [{ columnId: 'description', width: 211 }] };
      service.init(gridStub, divContainer);
      const autosizeSpy = vi.spyOn(gridStub, 'autosizeColumns');
      autosizeSpy.mockClear();
      (service as any)._lastGridSizes = undefined;

      service.resizeGridWithDimensions({ height: 200, width: 800 });
      expect(autosizeSpy).not.toHaveBeenCalled();
      service.resizeGridWithDimensions({ height: 300, width: 800 });
      expect(autosizeSpy).not.toHaveBeenCalled();
      service.resizeGridWithDimensions({ height: 300, width: 900 });
      expect(autosizeSpy).toHaveBeenCalledOnce();
    });

    it('should call "resizeGridWithDimensions" method and expect "resizeColumnsByCellContent" to be called when "enableAutoResizeColumnsByCellContent" is set', () => {
      const resizeContentSpy = vi.spyOn(service, 'resizeColumnsByCellContent');

      mockGridOptions.enableAutoResizeColumnsByCellContent = true;
      service.init(gridStub, divContainer);

      service.resizeGridWithDimensions({ height: 200, width: 800 });

      expect(resizeContentSpy).toHaveBeenCalledWith(false);
    });

    it('should expect "resizeColumnsByCellContent" to be called when "enableAutoResizeColumnsByCellContent" is set and "onGridAfterResize" event is called after "resizeGrid"', () =>
      new Promise((done: any) => {
        vi.spyOn(service, 'resizeGridWithDimensions').mockReturnValue({ height: 200, width: 800 });
        const resizeContentSpy = vi.spyOn(service, 'resizeColumnsByCellContent');

        mockGridOptions.enableAutoResizeColumnsByCellContent = true;
        service.init(gridStub, divContainer);

        service.resizeGrid(0);

        setTimeout(() => {
          expect(resizeContentSpy).toHaveBeenCalledWith(false);
          done();
        });
      }));

    it('should stop resizing when user called "pauseResizer" with true', () => {
      service.bindAutoResizeDataGrid();
      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 450 });
      window.dispatchEvent(new Event('resize'));

      service.pauseResizer(true);
      const spy = vi.spyOn(service, 'resizeGrid');

      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 550 });
      window.dispatchEvent(new Event('resize'));

      expect(spy).not.toHaveBeenCalled();
    });

    it('should call a grid "resizeCanvas" when size changes', () => {
      const newHeight = 500;
      service.init(gridStub, divContainer);
      const serviceCalculateSpy = vi.spyOn(service, 'calculateGridNewDimensions');
      const resizeCanvasSpy = vi.spyOn(gridStub, 'resizeCanvas');

      service.bindAutoResizeDataGrid();
      Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: newHeight });
      window.dispatchEvent(new Event('resize'));

      // with JSDOM the height is always 0 so we can assume that the height will be the minimum height (without the padding)
      expect(serviceCalculateSpy).toHaveBeenCalled();
      expect(resizeCanvasSpy).toHaveBeenCalled();
    });

    describe('resizeColumnsByCellContent method', () => {
      let mockColDefs: Column[];
      let mockData: any[];

      afterEach(() => {
        service.dispose();
        vi.clearAllMocks();
      });

      beforeEach(() => {
        mockGridOptions.resizeByContentOptions!.cellPaddingWidthInPx = 6;
        mockGridOptions.resizeByContentOptions!.formatterPaddingWidthInPx = 5;
        mockGridOptions.resizeByContentOptions!.alwaysRecalculateColumnWidth = false;
        mockGridOptions.resizeByContentOptions!.sampleSize = 10;
        mockGridOptions.resizeByContentOptions!.includeHeaderWidth = false;
        mockColDefs = [
          // typically the `originalWidth` is set by the columnDefinitiosn setter in vanilla grid bundle but we can mock it for our test
          { id: 'userId', field: 'userId', width: 30, originalWidth: 30 },
          { id: 'firstName', field: 'firstName', editor: { model: Editors.text }, minWidth: 50 },
          { id: 'lastName', field: 'lastName', editor: { model: Editors.text }, minWidth: 50 },
          { id: 'gender', field: 'gender' },
          { id: 'age', field: 'age', type: 'number', resizeExtraWidthPadding: 2 },
          { id: 'street', field: 'street', maxWidth: 15 },
          { id: 'country', field: 'country', maxWidth: 15, resizeMaxWidthThreshold: 14, rerenderOnResize: true },
          { id: 'zip', field: 'zip', minWidth: 44, width: 30, type: 'number' },
        ] as Column[];
        mockData = [
          {
            userId: 1,
            firstName: 'John',
            lastName: 'Doe',
            gender: 'male',
            age: 20,
            street: '478 Kunze Land',
            country: 'United States of America',
            zip: 123456,
          },
          {
            userId: 2,
            firstName: 'Destinee',
            lastName: 'Shanahan',
            gender: 'female',
            age: 25,
            street: '20519 Watson Lodge',
            country: 'Australia',
            zip: 223344,
          },
          {
            userId: 3,
            firstName: 'Sarai',
            lastName: 'Altenwerth',
            gender: 'female',
            age: 30,
            street: '184 Preston Pine',
            country: 'United States of America',
            zip: 334433,
          },
          { userId: 4, firstName: 'Tyshawn', lastName: 'Hyatt', gender: 'male', age: 35, street: '541 Senger Drives', country: 'Canada', zip: 444455 },
          {
            userId: 5,
            firstName: 'Alvina',
            lastName: 'Franecki',
            gender: 'female',
            age: 100,
            street: '20229 Tia Turnpike',
            country: 'United States of America',
            zip: 777555,
          },
          { userId: 6, firstName: 'Therese', lastName: 'Brakus', gender: 'female', age: 99, street: '34767 Lindgren Dam', country: 'Bosnia', zip: 654321 },
        ];

        vi.spyOn(gridStub, 'getColumns').mockReturnValue(mockColDefs);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue(mockData);
        vi.spyOn(service, 'getBrowserCanvas').mockReturnValue({
          measureText: vi.fn().mockImplementation((text: string) => ({ width: text.length * 7 })), // mock canvas measureText with 7px per char
        } as unknown as CanvasRenderingContext2D);
      });

      it('should call handleSingleColumnResizeByContent when "onHeaderMenuColumnResizeByContent" gets triggered', () => {
        const reRenderSpy = vi.spyOn(gridStub, 'reRenderColumns');

        mockGridOptions.enableColumnResizeOnDoubleClick = true;
        service.init(gridStub, divContainer);
        eventPubSubService.publish('onHeaderMenuColumnResizeByContent', { columnId: 'firstName' });

        expect(reRenderSpy).toHaveBeenCalledWith(false);
        expect(mockColDefs[1].width).toBe(62); // longest word "Destinee" (length 8 * charWidth(7)) + cellPadding(6) = 62
      });

      it('should leave the column unchanged when the DataView has no accessible items', () => {
        const reRenderSpy = vi.spyOn(gridStub, 'reRenderColumns');
        const initialWidth = 120;
        mockColDefs[1].width = initialWidth;
        vi.spyOn(mockDataView, 'getItems').mockReturnValue([]);

        mockGridOptions.enableColumnResizeOnDoubleClick = true;
        service.init(gridStub, divContainer);
        gridStub.onColumnsResizeDblClick.notify({ triggeredByColumn: 'firstName', grid: gridStub });

        expect(reRenderSpy).not.toHaveBeenCalled();
        expect(mockColDefs[1].width).toBe(initialWidth);
      });

      it('should call handleSingleColumnResizeByContent when "onHeaderMenuColumnResizeByContent" gets triggered but expect a resized column width when left section width becomes greater than full viewport width', () => {
        const viewportLeft = document.createElement('div');
        viewportLeft.className = 'slick-viewport-left';
        Object.defineProperty(viewportLeft, 'clientWidth', { writable: true, configurable: true, value: 250 });

        const viewportRight = document.createElement('div');
        viewportRight.className = 'slick-viewport-right';
        Object.defineProperty(viewportRight, 'clientWidth', { writable: true, configurable: true, value: 7 });

        vi.spyOn(gridStub, 'getViewports').mockReturnValue([viewportLeft, viewportRight]);
        const reRenderSpy = vi.spyOn(gridStub, 'reRenderColumns');

        mockGridOptions.enableColumnResizeOnDoubleClick = true;
        service.init(gridStub, divContainer);
        gridStub.onColumnsResizeDblClick.notify({ triggeredByColumn: 'zip', grid: gridStub });

        expect(reRenderSpy).toHaveBeenCalledWith(false);
        expect(mockColDefs[7].width).toBeLessThan(55);
      });

      it('should recalculate header totals when onAutosizeColumns is trigged', () => {
        const cacheSpy = vi.spyOn(service, 'cacheHeaderHeightTotal');

        service.init(gridStub, divContainer);
        gridStub.onAutosizeColumns.notify({ columns: [], grid: gridStub });

        expect(cacheSpy).toHaveBeenCalled();
      });

      it('should call the resize and expect to call "autosizeColumns" when total column widths is smaller than the grid viewport', () => {
        Object.defineProperty(divContainer, 'offsetWidth', { writable: true, configurable: true, value: 2500 });

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        const autosizeSpy = vi.spyOn(gridStub, 'autosizeColumns');
        service.resizeColumnsByCellContent(false);

        expect(autosizeSpy).toHaveBeenCalled();
      });

      it('should call the resize and expect first column have a fixed width while other will have a calculated width when resizing by their content', () => {
        const updateColumnsSpy = vi.spyOn(gridStub, 'updateColumns');
        const reRenderColumnsSpy = vi.spyOn(gridStub, 'reRenderColumns');

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        expect(updateColumnsSpy).toHaveBeenCalled();
        expect(gridStub.getColumns()).toEqual([
          expect.objectContaining({ id: 'userId', width: 30 }),
          expect.objectContaining({ id: 'firstName', width: 62 }), // longest word "Destinee" (length 8 * charWidth(7)) + cellPadding(6) = 62
          expect.objectContaining({ id: 'lastName', width: 76 }), // longest word "Altenwerth" (length 10 * charWidth(7)) + cellPadding(6) = 76
          expect.objectContaining({ id: 'gender', width: 48 }), // longest word "female" (length 6 * charWidth(7)) + cellPadding(6) = 48
          expect.objectContaining({ id: 'age', width: 29 }), // longest number 100 (length 3 * charWidth(7)) + cellPadding(6) + extraPadding(2) = 29
          expect.objectContaining({ id: 'street', width: 15 }), // longest text "20229 Tia Turnpike" goes over maxWidth so we fallback to it
          expect.objectContaining({ id: 'country', width: 14 }), // longest text "United States of America" goes over resizeMaxWidthThreshold so we fallback to it
          expect.objectContaining({ id: 'zip', minWidth: 44, width: 48 }), // longest number "777555" (length 6 * charWidth(7)) + cellPadding(6) = 48
        ]);
        expect(reRenderColumnsSpy).toHaveBeenCalledWith(true);
      });

      it('should not return without resizing if "resizeByContentOnlyOnFirstLoad" is set to True and we already resized once', () => {
        const updateColumnsSpy = vi.spyOn(gridStub, 'updateColumns');
        const reRenderColumnsSpy = vi.spyOn(gridStub, 'reRenderColumns');
        const pubSubSpy = vi.spyOn(eventPubSubService, 'publish');

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        expect(updateColumnsSpy).toHaveBeenCalled();
        expect(reRenderColumnsSpy).toHaveBeenCalledWith(true);
        expect(pubSubSpy).toHaveBeenCalledWith('onBeforeResizeByContent', undefined, 0);

        // calling a 2nd time should cancel any resize
        // so we shouldn't expect the grid.setColumns to be called again
        mockGridOptions.resizeByContentOnlyOnFirstLoad = true;
        service.resizeColumnsByCellContent(false);
        expect(updateColumnsSpy).toHaveBeenCalledTimes(1);
      });

      it('should call the resize and expect first column have a fixed width while other will have a calculated width when resizing by their content and grid is editable', () => {
        const updateColumnsSpy = vi.spyOn(gridStub, 'updateColumns');
        const reRenderColumnsSpy = vi.spyOn(gridStub, 'reRenderColumns');

        mockGridOptions.editable = true;
        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        // same as previous except firstName/lastName have editors with padding of 5px
        expect(updateColumnsSpy).toHaveBeenCalledWith();
        expect(gridStub.getColumns()).toEqual([
          expect.objectContaining({ id: 'userId', width: 30 }),
          expect.objectContaining({ id: 'firstName', width: 67 }), // longest word "Destinee" (length 8 * charWidth(7)) + cellPadding(6) + editorPadding(5) = 67
          expect.objectContaining({ id: 'lastName', width: 81 }), // longest word "Altenwerth" (length 10 * charWidth(7)) + cellPadding(6) + editorPadding(5) = 81
          expect.objectContaining({ id: 'gender', width: 48 }), // longest word "female" (length 6 * charWidth(7)) + cellPadding(6) = 48
          expect.objectContaining({ id: 'age', width: 29 }), // longest number 100 (length 3 * charWidth(7)) + cellPadding(6) + extraPadding(2) = 29
          expect.objectContaining({ id: 'street', width: 15 }), // longest text "20229 Tia Turnpike" goes over maxWidth so we fallback to it
          expect.objectContaining({ id: 'country', width: 14 }), // longest text "United States of America" goes over resizeMaxWidthThreshold so we fallback to it
          expect.objectContaining({ id: 'zip', minWidth: 44, width: 48 }), // longest number "777555" (length 6 * charWidth(7)) + cellPadding(6) = 48
        ]);
        expect(reRenderColumnsSpy).toHaveBeenCalledWith(true);
      });

      it('should read items spread evenly across the dataset when it has more items than the max item count', () => {
        const pubSubSpy = vi.spyOn(eventPubSubService, 'publish');
        mockGridOptions.resizeByContentOptions!.sampleSize = 4;

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        // step of 2 => reads rows 0, 2, 4 ("John", "Sarai", "Alvina") and "Destinee" (row 1) is never read
        expect(mockColDefs[1].width).toBe(50); // longest word "Alvina" (6 * 7) + cellPadding(6) = 48 but minWidth is 50
        expect(pubSubSpy).toHaveBeenCalledWith('onAfterResizeByContent', expect.objectContaining({ readItemCount: 3 }));
      });

      it('should measure every distinct sampled text once', () => {
        mockGridOptions.resizeByContentOptions!.sampleSize = 100;
        const measureTextMock = vi.fn().mockImplementation((text: string) => ({ width: text.length * 7 }));
        vi.spyOn(service, 'getBrowserCanvas').mockReturnValue({ measureText: measureTextMock } as unknown as CanvasRenderingContext2D);
        vi.spyOn(gridStub, 'getColumns').mockReturnValue([mockColDefs[1]]);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue(
          [5, 1, 12, 7, 12, 3, 9, 2, 11, 4, 8, 10, 6, 0].map((len) => ({ firstName: 'x'.repeat(len) })).concat({ firstName: { obj: 'value' } } as any)
        );

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        expect(measureTextMock.mock.calls.map(([text]) => text.length)).toEqual([5, 1, 12, 7, 3, 9, 2, 11, 4, 8, 10, 6]);
        expect(mockColDefs[1].width).toBe(90); // longest text (12 * 7) + cellPadding(6) = 90
      });

      it('should recalculate refreshed values only when requested and respect original column widths', () => {
        const columns: Column[] = [
          { id: 'price', field: 'price' },
          { id: 'total', field: 'total', originalWidth: 40 },
        ];
        const items = [{ price: '1', total: '2' }];
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(columns);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue(items);
        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);
        expect(columns.map((column) => column.width)).toEqual([13, 40]);

        items[0] = { price: '123456', total: '12345678' };
        service.resizeColumnsByCellContent();
        expect(columns.map((column) => column.width)).toEqual([13, 40]);
        service.resizeColumnsByCellContent(true);
        expect(columns.map((column) => column.width)).toEqual([48, 40]);

        columns[1].resizeAlwaysRecalculateWidth = true;
        service.resizeColumnsByCellContent(true);
        expect(columns.map((column) => column.width)).toEqual([48, 62]);
      });

      it('should measure newly loaded values on every double-click without automatic content resizing', () => {
        mockGridOptions.enableColumnResizeOnDoubleClick = true;
        mockGridOptions.enableAutoResizeColumnsByCellContent = false;
        const columns: Column[] = [{ id: 'price', field: 'price' }];
        const items = [{ price: '' }];
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(columns);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue(items);
        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        items[0].price = '123456';
        gridStub.onColumnsResizeDblClick.notify({ triggeredByColumn: 'price', grid: gridStub });
        expect(columns[0].width).toBe(48);

        items[0].price = '12345678';
        gridStub.onColumnsResizeDblClick.notify({ triggeredByColumn: 'price', grid: gridStub });
        expect(columns[0].width).toBe(62);
      });

      it('should coalesce DataView updates into a content resize and cancel pending work on disposal', () => {
        vi.useFakeTimers();
        try {
          mockGridOptions.enableAutoResize = false;
          mockGridOptions.enableAutoResizeColumnsByCellContent = true;
          const columns: Column[] = [{ id: 'price', field: 'price' }];
          const items = [{ price: '1' }];
          vi.spyOn(gridStub, 'getColumns').mockReturnValue(columns);
          vi.spyOn(mockDataView, 'getItems').mockReturnValue(items);
          service.init(gridStub, divContainer);
          const resizeSpy = vi.spyOn(service, 'resizeColumnsByCellContent');
          mockDataView.onRowsChanged.notify({} as any);
          vi.runAllTimers();
          expect(resizeSpy).not.toHaveBeenCalled();
          service.resizeColumnsByCellContent(true);
          resizeSpy.mockClear();

          items[0].price = '123456';
          mockDataView.onRowsChanged.notify({} as any);
          mockDataView.onRowsChanged.notify({} as any);
          vi.runAllTimers();
          expect(resizeSpy).toHaveBeenCalledTimes(1);
          expect(columns[0].width).toBe(48);

          mockGridOptions.enableAutoResizeColumnsByCellContent = false;
          mockDataView.onRowsChanged.notify({} as any);
          vi.runAllTimers();
          expect(resizeSpy).toHaveBeenCalledTimes(1);
          mockGridOptions.enableAutoResizeColumnsByCellContent = true;
          mockGridOptions.resizeByContentOnlyOnFirstLoad = true;
          mockDataView.onRowsChanged.notify({} as any);
          vi.runAllTimers();
          expect(resizeSpy).toHaveBeenCalledTimes(1);

          mockGridOptions.resizeByContentOnlyOnFirstLoad = false;
          mockDataView.onRowsChanged.notify({} as any);
          service.dispose();
          vi.runAllTimers();
          expect(resizeSpy).toHaveBeenCalledTimes(1);
          resizeSpy.mockRestore();
        } finally {
          vi.useRealTimers();
        }
      });

      it('should include formatted group totals but exclude group labels for full and single-column resizing', () => {
        const columns: Column[] = [
          { id: 'name', field: 'name' },
          { id: 'amount', field: 'amount' },
        ];
        const rows = [
          { __group: true, title: 'A very long group label' },
          { name: 'A', amount: 1 },
          { __groupTotals: true },
          { __group: true, title: 'Another long group label' },
        ];
        const formatter = vi.fn((_row, cell) => (cell === 1 ? '<b>Total: 12345</b>' : ''));
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(columns);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue([rows[1]]);
        vi.spyOn(mockDataView, 'getGrouping').mockReturnValue([{}] as any);
        vi.spyOn(mockDataView, 'getLength').mockReturnValue(rows.length);
        vi.spyOn(mockDataView, 'getItem').mockImplementation((index) => rows[index] as any);
        vi.spyOn(mockDataView, 'getItemMetadata').mockReturnValue({ formatter });

        mockGridOptions.enableColumnResizeOnDoubleClick = true;
        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);
        expect(columns[0].width).toBe(13);
        expect(columns[1].width).toBe(90);
        expect(formatter.mock.calls.map(([row]) => row)).toEqual([2, 2]);

        columns[1].width = 1;
        eventPubSubService.publish('onHeaderMenuColumnResizeByContent', { columnId: 'amount' });
        expect(columns[1].width).toBe(90);
        vi.mocked(mockDataView.getGrouping).mockReset();
      });

      it.each([false, true])('should find wider shorter and equal-length strings regardless of row order (%s)', (reverse) => {
        mockGridOptions.resizeByContentOptions!.sampleSize = 100;
        const texts = Array.from({ length: 10 }, (_, i) => 'i'.repeat(i) + 'l'.repeat(12 - i));
        texts.push('W'.repeat(12), 'M'.repeat(8));
        if (reverse) {
          texts.reverse();
        }
        vi.spyOn(gridStub, 'getColumns').mockReturnValue([mockColDefs[1]]);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue(texts.map((firstName) => ({ firstName })));
        vi.spyOn(service, 'getBrowserCanvas').mockReturnValue({
          measureText: (text: string) => ({ width: text.startsWith('M') ? 160 : text.startsWith('W') ? 120 : 24 }),
        } as CanvasRenderingContext2D);
        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);
        expect(mockColDefs[1].width).toBe(166);
      });

      it.each([
        ['uppercase', 'Task 102', 'TASK 102'],
        ['lowercase', 'TASK 102', 'task 102'],
        ['capitalize', 'task 102 example', 'Task 102 Example'],
        ['none', 'Task 102', 'Task 102'],
      ])('should measure text with CSS text-transform %s', (transform, input, expected) => {
        const canvas = divContainer.querySelector('.grid-canvas')!;
        canvas.innerHTML = `<div class="slick-row"><div class="slick-cell l0" style="text-transform: ${transform}"></div></div>`;
        const columns = [{ id: 'title', field: 'title' }];
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(columns);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue([{ title: input }]);
        const measureText = vi.fn().mockImplementation((text: string) => ({ width: text === expected ? 100 : 10 }));
        vi.spyOn(service, 'getBrowserCanvas').mockReturnValue({ measureText } as unknown as CanvasRenderingContext2D);

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        expect(measureText).toHaveBeenCalledWith(expected);
        expect(columns[0]).toEqual(expect.objectContaining({ width: 106 }));
      });

      it('should apply header text-transform before measuring the header', () => {
        mockGridOptions.resizeByContentOptions!.includeHeaderWidth = true;
        const header = document.createElement('div');
        header.innerHTML = '<span class="slick-column-name" style="text-transform: uppercase">Title</span>';
        divContainer.appendChild(header);
        vi.spyOn(gridStub, 'getHeaderColumn').mockReturnValue(header);
        const measureText = vi.fn().mockReturnValue({ width: 50 });
        vi.spyOn(service, 'getBrowserCanvas').mockReturnValue({ measureText } as unknown as CanvasRenderingContext2D);

        try {
          service.init(gridStub, divContainer);
          service.resizeColumnsByCellContent(true);
          expect(measureText).toHaveBeenCalledWith('TITLE');
        } finally {
          header.remove();
        }
      });

      it('should use each column font and padding, including an unrendered column cssClass', () => {
        mockGridOptions.resizeByContentOptions!.cellPaddingWidthInPx = undefined;
        const style = document.createElement('style');
        style.textContent = '.wide-cell { padding: 0 12px; font: 20px serif; }';
        document.head.appendChild(style);
        const canvas = divContainer.querySelector('.grid-canvas')!;
        canvas.innerHTML = '<div class="slick-row"><div class="slick-cell l0" style="padding: 0 2px; font: 10px serif"></div></div>';
        const columns = [
          { id: 'a', field: 'value' },
          { id: 'b', field: 'value', cssClass: 'wide-cell' },
        ];
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(columns);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue([{ value: 'WWW' }]);
        const ctx = {
          font: '',
          measureText() {
            return { width: this.font.includes('20px') ? 60 : 30 };
          },
        };
        vi.spyOn(service, 'getBrowserCanvas').mockReturnValue(ctx as unknown as CanvasRenderingContext2D);
        try {
          service.init(gridStub, divContainer);
          service.resizeColumnsByCellContent(true);
          expect(columns).toEqual([expect.objectContaining({ width: 34 }), expect.objectContaining({ width: 84 })]);
          expect(canvas.querySelectorAll('.slick-row')).toHaveLength(1);
          eventPubSubService.publish('onHeaderMenuColumnResizeByContent', { columnId: 'b' });
          expect(columns[1]).toEqual(expect.objectContaining({ width: 84 }));
        } finally {
          style.remove();
        }
      });

      it.each([false, true])('should ignore inner grid cells when measuring an outer column (rendered: %s)', (rendered) => {
        mockGridOptions.resizeByContentOptions!.cellPaddingWidthInPx = undefined;
        const canvas = divContainer.querySelector('.grid-canvas')!;
        canvas.innerHTML =
          '<div class="slick-row-detail-container"><div class="grid-canvas"><div class="slick-row"><div class="slick-cell l0" style="padding: 0 40px"></div></div></div></div>';
        if (rendered) {
          canvas.insertAdjacentHTML('beforeend', '<div class="slick-row"><div class="slick-cell l0" style="padding: 0 4px"></div></div>');
        }
        const columns = [{ id: 'a', field: 'value' }];
        vi.spyOn(gridStub, 'getColumns').mockReturnValue(columns);
        vi.spyOn(mockDataView, 'getItems').mockReturnValue([{ value: 'WWW' }]);

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        expect(columns[0]).toEqual(expect.objectContaining({ width: rendered ? 29 : 21 }));
        expect(canvas.querySelectorAll(':scope > .slick-row')).toHaveLength(rendered ? 1 : 0);
      });

      it('should read the cell padding & borders from the CSS of an existing grid cell when "cellPaddingWidthInPx" is not provided', () => {
        mockGridOptions.editable = true;
        mockGridOptions.resizeByContentOptions!.formatterPaddingWidthInPx = undefined;
        mockGridOptions.resizeByContentOptions!.cellPaddingWidthInPx = undefined;
        const gridCanvas = divContainer.querySelector('.grid-canvas') as HTMLDivElement;
        gridCanvas.innerHTML = '<div class="slick-row"><div class="slick-cell l1" style="padding: 0 4px; border-right: 1px solid;"></div></div>';

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        expect(mockColDefs[1].width).toBe(65); // longest word "Destinee" (8 * 7) + paddings(4 + 4) + border(1) = 65
        expect(gridCanvas.querySelectorAll('.slick-row').length).toBe(1);
      });

      it('should create a temp cell to read its CSS when the grid has no rows yet and remove it afterward', () => {
        mockGridOptions.resizeByContentOptions!.cellPaddingWidthInPx = undefined;
        const gridCanvas = divContainer.querySelector('.grid-canvas') as HTMLDivElement;
        const appendSpy = vi.spyOn(gridCanvas, 'appendChild');

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        expect(appendSpy).toHaveBeenCalled();
        expect(gridCanvas.querySelector('.slick-row')).toBeNull();
        expect(mockColDefs[1].width).toBe(56); // longest word "Destinee" (8 * 7) + no padding in JSDOM = 56
      });

      it('should still measure with the default canvas font when the grid has no canvas element', () => {
        divContainer.querySelector('.grid-canvas')!.remove();

        service.init(gridStub, divContainer);
        service.resizeColumnsByCellContent(true);

        expect(mockColDefs[1].width).toBe(62); // canvas mock still measures with default font, "Destinee" (8 * 7) + cellPadding(6) = 62
      });

      it('should include the header title width (and its sort & menu icons) when "includeHeaderWidth" is enabled', () => {
        mockGridOptions.resizeByContentOptions!.includeHeaderWidth = true;
        const headerElm = document.createElement('div');
        headerElm.style.padding = '0 5px';
        headerElm.innerHTML =
          '<span class="slick-column-name">Very Long Gender Title</span><span class="slick-sort-indicator" style="width: 12px"></span><span class="slick-header-menu-button" style="width: 14px"></span>';
        const headerNoNameElm = document.createElement('div');
        headerNoNameElm.innerHTML = '<span class="slick-sort-indicator"></span>';
        divContainer.append(headerElm, headerNoNameElm);
        vi.spyOn(gridStub, 'getHeaderColumn').mockImplementation((id) => (id === 'gender' ? headerElm : id === 'age' ? headerNoNameElm : (undefined as any)));

        try {
          service.init(gridStub, divContainer);
          service.resizeColumnsByCellContent(true);

          expect(mockColDefs[1].width).toBe(62); // no header element, content width is kept
          expect(mockColDefs[3].width).toBe(190); // header "Very Long Gender Title" (22 * 7) + padding(5 + 5) + icons(12 + 14) = 190
          expect(mockColDefs[4].width).toBe(29); // header without name is narrower than content (3 * 7) + cellPadding(6) + extraPadding(2) = 29
        } finally {
          headerElm.remove();
          headerNoNameElm.remove();
        }
      });

      it('should call "resizeColumnsByCellContent" when "onFullResizeByContentRequested" pubsub event is triggered', () => {
        const resizeSpy = vi.spyOn(service, 'resizeColumnsByCellContent');

        service.init(gridStub, divContainer);
        eventPubSubService.publish('onFullResizeByContentRequested', { caller: 'GridStateService' });

        expect(resizeSpy).toHaveBeenCalledWith(true);
      });
    });
  });
});
