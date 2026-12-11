import {
  addToArrayWhenNotExists,
  SlickEventData,
  SlickHybridSelectionModel,
  unsubscribeAll,
  type EventSubscription,
  type OnBeforeRowDetailToggleArgs,
  type OnRowBackOrOutOfViewportRangeArgs,
  type SelectionModel,
  type SlickGrid,
} from '@slickgrid-universal/common';
import { type EventPubSubService } from '@slickgrid-universal/event-pub-sub';
import { SlickRowDetailView as UniversalSlickRowDetailView } from '@slickgrid-universal/row-detail-plugin';
import type { ComponentType } from 'react';
import { flushSync } from 'react-dom';
import type { Root } from 'react-dom/client';
import { createReactComponentDynamically, type GridOption, type ViewModelBindableInputData } from 'slickgrid-react';

import type { RowDetailView } from './interfaces.js';

const ROW_DETAIL_CONTAINER_PREFIX = 'row-detail-';

export interface RowDetailPortalEntry {
  id: string | number;
  target: HTMLElement;
  component: ComponentType<any>;
  props: ViewModelBindableInputData;
}

export interface CreatedView {
  id: string | number;
  dataContext: any;
  root: Root | null;
  container?: HTMLElement;
  rendered?: boolean;
  portalTarget?: HTMLElement;
}

export class ReactRowDetailView extends UniversalSlickRowDetailView {
  static readonly pluginName = 'ReactRowDetailView';
  protected _component?: any;
  protected _preloadComponent?: any;
  protected _views: CreatedView[] = [];
  protected _subscriptions: EventSubscription[] = [];
  protected _userProcessFn?: (item: any) => Promise<any>;
  protected gridContainerElement!: HTMLElement;
  protected _timer?: any;
  _root?: Root;
  protected _portalEntries: RowDetailPortalEntry[] = [];
  protected _portalListener?: (entries: RowDetailPortalEntry[]) => void | Promise<void>;

  /** @internal Used by RowDetailPortalHost. */
  registerPortalHost(listener?: (entries: RowDetailPortalEntry[]) => void | Promise<void>): void {
    this._portalListener = listener;
    listener?.(this._portalEntries);
    // Open views belong to the previous renderer; remount them outside the current React commit.
    if (this._views.some((view) => view.root || view.portalTarget)) {
      this.redrawAllViewComponents(true);
    }
  }

  protected updatePortal(
    item: any,
    container: HTMLElement,
    component: ComponentType<any>,
    props: ViewModelBindableInputData
  ): void | Promise<void> {
    const id = item[this.datasetIdPropName];
    const previous = this._portalEntries.find((entry) => entry.id === id);
    const target = previous?.target.parentElement === container ? previous.target : document.createElement('div');
    if (target.parentElement !== container) {
      container.appendChild(target);
    }
    this._portalEntries = [...this._portalEntries.filter((entry) => entry.id !== id), { id, target, component, props }];
    this.upsertViewRefs(item, null, container);
    const view = this._views.find((entry) => entry.id === id)!;
    view.portalTarget = target;
    view.rendered = true;
    return this._portalListener?.(this._portalEntries);
  }

  constructor(private readonly eventPubSubService: EventPubSubService) {
    super(eventPubSubService);
  }

  protected override beforeDetailViewRender(item: any): void {
    // Keep one React root on the panel while replacing the preload component with the detail component.
    if (!this._component) {
      this.disposeViewByItem(item);
    }
  }

  protected override renderDetailContent(container: HTMLElement, item: any): void {
    const view = this._views.find((view) => view.id === item[this.datasetIdPropName]);
    // React owns these children until its root is unmounted. Clearing them here would interrupt its commit.
    if ((!view?.root && !view?.portalTarget) || view.container !== container) {
      super.renderDetailContent(container, item);
    }
  }

  protected override renderDetailView(item: any): void | Promise<void> {
    return this.renderViewModel(item);
  }

  get addonOptions() {
    return this.getOptions();
  }

  protected get datasetIdPropName(): string {
    return this.gridOptions.datasetIdPropertyName || 'id';
  }

  get gridOptions(): GridOption {
    return (this._grid?.getOptions() || {}) as GridOption;
  }

  get rowDetailViewOptions(): RowDetailView | undefined {
    return this.getOptions() as RowDetailView | undefined;
  }

  /** Dispose of the RowDetailView Extension */
  dispose() {
    clearTimeout(this._timer);
    this.disposeAllViewComponents();
    unsubscribeAll(this._subscriptions);
    super.dispose();
  }

  /** Dispose of all the opened Row Detail Panels Components */
  disposeAllViewComponents() {
    do {
      const view = this._views.pop();
      if (view) {
        this.disposeViewComponent(view);
      }
    } while (this._views.length > 0);
  }

  /** Get the instance of the SlickGrid addon (control or plugin). */
  getAddonInstance(): ReactRowDetailView | null {
    return this;
  }

  init(grid: SlickGrid) {
    this._grid = grid;
    super.init(grid);
    this.gridContainerElement = grid.getContainerNode();
    this.register(grid.getSelectionModel());
  }

  /**
   * Create the plugin before the Grid creation, else it will behave oddly.
   * Mostly because the column definitions might change after the grid creation
   */
  register(rowSelectionPlugin?: SelectionModel) {
    if (typeof this.gridOptions.rowDetailView?.process === 'function') {
      // we need to keep the user "process" method and replace it with our own execution method
      // we do this because when we get the item detail, we need to call "onAsyncResponse.notify" for the plugin to work
      this._userProcessFn = this.gridOptions.rowDetailView.process as (item: any) => Promise<any>; // keep user's process method
      this.addonOptions.process = (item) => this.onProcessing(item); // replace process method & run our internal one
    } else {
      throw new Error('[Slickgrid-React] You need to provide a "process" function for the Row Detail Extension to work properly');
    }

    if (this._grid && this.gridOptions?.rowDetailView) {
      // load the Preload & RowDetail Templates (could be straight HTML or React Components)
      // Components mount directly into the detail panel; templates only clear its previous content.
      if (!this.gridOptions.rowDetailView.preTemplate) {
        this._preloadComponent = this.gridOptions.rowDetailView.preloadComponent;
        this.addonOptions.preTemplate = () => '';
      }
      if (!this.gridOptions.rowDetailView.postTemplate) {
        this._component = this.gridOptions.rowDetailView.viewComponent;
        this.addonOptions.postTemplate = () => '';
      }

      if (this._grid && this.gridOptions) {
        // this also requires the Row Selection Model to be registered as well
        if (!rowSelectionPlugin || !this._grid.getSelectionModel()) {
          const selectionType = this.gridOptions.selectionOptions?.selectionType || 'row';
          const selectActiveRow = this.gridOptions.selectionOptions?.selectActiveRow ?? true;
          rowSelectionPlugin = new SlickHybridSelectionModel({ ...this.gridOptions.selectionOptions, selectionType, selectActiveRow });
          this._grid.setSelectionModel(rowSelectionPlugin);
        }

        // hook all events
        if (this._grid && this.rowDetailViewOptions) {
          if (this.rowDetailViewOptions.onExtensionRegistered) {
            this.rowDetailViewOptions.onExtensionRegistered(this);
          }

          this._eventHandler.subscribe(this.onAsyncResponse, (event, args) => {
            this.rowDetailViewOptions?.onAsyncResponse?.(event, args);
          });

          this._eventHandler.subscribe(this.onAsyncEndUpdate, (event, args) => {
            this.rowDetailViewOptions?.onAsyncEndUpdate?.(event, args);
          });

          this._eventHandler.subscribe(this.onAfterRowDetailToggle, async (event, args) => {
            // display preload template & re-render all the other Detail Views after toggling
            // the preload View will eventually go away once the data gets loaded after the "onAsyncEndUpdate" event
            this.renderPreloadView(args.item);
            this.rowDetailViewOptions?.onAfterRowDetailToggle?.(event, args);
          });

          this._eventHandler.subscribe(this.onBeforeRowDetailToggle, (event, args) => {
            // before toggling row detail, we need to create View Component if it doesn't exist
            this.handleOnBeforeRowDetailToggle(event, args);
            if (this.rowDetailViewOptions?.onBeforeRowDetailToggle) {
              return this.rowDetailViewOptions.onBeforeRowDetailToggle(event, args);
            }
            return true;
          });

          this._eventHandler.subscribe(this.onRowBackToViewportRange, async (event, args) => {
            // when row is back to viewport range, we will re-render the View Component(s)
            this.handleOnRowBackToViewportRange(event, args);
            this.rowDetailViewOptions?.onRowBackToViewportRange?.(event, args);
          });

          this._eventHandler.subscribe(this.onBeforeRowOutOfViewportRange, (event, args) => {
            this.rowDetailViewOptions?.onBeforeRowOutOfViewportRange?.(event, args);
            if (this.rowDetailViewOptions?.keepComponentAlive) {
              // The core plugin detaches the panel while preserving its React root.
              const view = this._views.find((v) => v.id === args.item[this.datasetIdPropName]);
              if (view) {
                view.rendered = false;
              }
            } else {
              this.disposeViewByItem(args.item);
            }
          });

          this._eventHandler.subscribe(this.onRowOutOfViewportRange, (event, args) => {
            this.rowDetailViewOptions?.onRowOutOfViewportRange?.(event, args);
          });

          // --
          // hook some events needed by the Plugin itself

          // we need to redraw the open detail views if we change column position (column reorder)
          this.eventHandler.subscribe(this._grid.onColumnsReordered, () => this.redrawAllViewComponents(false));

          // on row selection changed, we also need to redraw
          if (this.gridOptions.enableSelection || this.gridOptions.enableCheckboxSelector) {
            this._eventHandler.subscribe(this._grid.onSelectedRowsChanged, () => this.redrawAllViewComponents(false));
          }

          this._eventHandler.subscribe(this._grid.onRendered, this.redrawDetachedViewComponents.bind(this));

          // on column sort/reorder, all row detail are collapsed so we can dispose of all the Views as well
          this._eventHandler.subscribe(this._grid.onSort, this.disposeAllViewComponents.bind(this));

          // on filter changed, we need to re-render all Views
          this._subscriptions.push(
            this.eventPubSubService?.subscribe(
              [
                'onFilterChanged',
                'onGridMenuColumnsChanged',
                'onColumnPickerColumnsChanged',
                'onGridMenuClearAllFilters',
                'onGridMenuClearAllSorting',
              ],
              () => this.redrawAllViewComponents(true)
            )
          );
        }
      }
    }

    return this;
  }

  /** Redraw (re-render) all the expanded row detail View Components */
  async redrawAllViewComponents(forceRedraw = false) {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      this.resetRenderedRows();
      this._views.forEach((view) => {
        if (!view.rendered || forceRedraw) {
          forceRedraw && this.disposeViewComponent(view);
          this.redrawViewComponent(view);
        }
      });
    });
  }

  /** Render all the expanded row detail View Components */
  async renderAllViewModels() {
    this._views.filter((x) => x?.dataContext).forEach((x) => this.renderViewModel(x.dataContext));
  }

  /** Redraw the necessary View Component */
  redrawViewComponent(view: CreatedView) {
    const containerElement = this.gridContainerElement.querySelector(`.${ROW_DETAIL_CONTAINER_PREFIX}${view.id}`);
    if (containerElement) {
      this.renderViewModel(view.dataContext);
    }
  }

  /** Remount React roots whose containers were detached when SlickGrid replaced row DOM. */
  protected redrawDetachedViewComponents(): void {
    this._views.forEach((view) => {
      const rowIndex = this.dataView.getRowById(view.id);
      const renderedRange = this._grid.getRenderedRange();
      if (
        rowIndex === undefined ||
        !renderedRange ||
        rowIndex < renderedRange.top ||
        rowIndex > renderedRange.bottom ||
        !this._renderedViewportRowIds.has(view.id) ||
        (view.rendered && view.container?.isConnected)
      ) {
        return;
      }

      if (this.rowDetailViewOptions?.keepComponentAlive && (view.root || view.portalTarget) && view.container?.isConnected) {
        view.rendered = true;
        return;
      }

      this.disposeViewComponent(view);
      this.redrawViewComponent(view);
    });
  }

  /** (re)Render the View Component (Row Detail) */
  renderPreloadView(item: any) {
    if (item?.[`${this._keyPrefix}detailViewLoaded`]) {
      return;
    }

    const containerElement = this.gridContainerElement.querySelector<HTMLElement>(
      `.${ROW_DETAIL_CONTAINER_PREFIX}${item[this.datasetIdPropName]}`
    );
    if (this._preloadComponent && containerElement) {
      // render row detail
      const bindableData = {
        model: item,
        addon: this,
        grid: this._grid,
        dataView: this.dataView,
        parentRef: this.rowDetailViewOptions?.parentRef,
      } as ViewModelBindableInputData;
      if (this._portalListener) {
        this.updatePortal(item, containerElement, this._preloadComponent, bindableData);
        return;
      }
      const view = this._views.find((view) => view.id === item[this.datasetIdPropName]);
      const { root } = createReactComponentDynamically(this._preloadComponent, containerElement, bindableData, view?.root);
      this.upsertViewRefs(item, root, containerElement);
    }
  }

  /** (re)Render the View Component (Row Detail) */
  renderViewModel(item: any) {
    if (!item[`${this._keyPrefix}detailViewLoaded`]) {
      return;
    }

    const containerElement = this.gridContainerElement.querySelector<HTMLElement>(
      `.${ROW_DETAIL_CONTAINER_PREFIX}${item[this.datasetIdPropName]}`
    );
    if (this._component && containerElement) {
      const bindableData = {
        model: item,
        addon: this,
        grid: this._grid,
        dataView: this.dataView,
        parentRef: this.rowDetailViewOptions?.parentRef,
      } as ViewModelBindableInputData;

      if (this._portalListener) {
        return this.updatePortal(item, containerElement, this._component, bindableData);
      }
      const viewObj = this._views.find((obj) => obj.id === item[this.datasetIdPropName]);
      let root: Root | undefined;
      // React 19 schedules root.render asynchronously. Flush this mount so a nested
      // SlickgridReact can find its #innergrid-* container before its componentDidMount.
      flushSync(() => {
        root = createReactComponentDynamically(this._component, containerElement, bindableData, viewObj?.root).root;
      });
      if (!root) {
        return;
      }
      if (viewObj) {
        viewObj.root = root;
        viewObj.container = containerElement;
        viewObj.rendered = true;
      } else {
        this.upsertViewRefs(item, root, containerElement);
      }
    }
  }

  // --
  // protected functions
  // ------------------

  protected upsertViewRefs(item: any, root: Root | null, container?: HTMLElement) {
    const viewIdx = this._views.findIndex((obj) => obj.id === item[this.datasetIdPropName]);
    const viewInfo: CreatedView = {
      id: item[this.datasetIdPropName],
      dataContext: item,
      root,
      container,
      rendered: !!root,
    };
    if (viewIdx >= 0) {
      this._views[viewIdx] = viewInfo;
    } else {
      this._views.push(viewInfo);
    }
    addToArrayWhenNotExists(this._views, viewInfo, this.datasetIdPropName);
  }

  protected disposeViewByItem(item: any, removeFromArray = false): void {
    const foundViewIdx = this._views.findIndex((view: CreatedView) => view.id === item[this.datasetIdPropName]);
    if (foundViewIdx >= 0) {
      this.disposeViewComponent(this._views[foundViewIdx]);
      if (removeFromArray) {
        this._views.splice(foundViewIdx, 1);
      }
    }
  }

  protected disposeViewComponent(expandedView: CreatedView): CreatedView | void {
    expandedView.rendered = false;
    if (expandedView.portalTarget) {
      this._portalEntries = this._portalEntries.filter((entry) => entry.id !== expandedView.id);
      this._portalListener?.(this._portalEntries);
      expandedView.portalTarget.remove();
      expandedView.portalTarget = undefined;
      expandedView.container = undefined;
      return expandedView;
    }
    if (expandedView?.root) {
      const container = this.gridContainerElement.querySelector(`.${ROW_DETAIL_CONTAINER_PREFIX}${expandedView.id}`);
      expandedView.root.unmount();
      expandedView.root = null;
      expandedView.container = undefined;
      if (container) {
        container.textContent = '';
      }
      return expandedView;
    }
  }

  /**
   * Just before the row get expanded or collapsed we will do the following
   * First determine if the row is expanding or collapsing,
   * if it's expanding we will add it to our View Components reference array,
   * if we don't already have it or if it's collapsing we will remove it from our View Components reference array
   */
  protected handleOnBeforeRowDetailToggle(_e: SlickEventData<OnBeforeRowDetailToggleArgs>, args: { grid: SlickGrid; item: any }) {
    // expanding
    if (args?.item?.__collapsed) {
      // expanding row detail
      this.upsertViewRefs(args.item, null);
    } else {
      // collapsing, so dispose of the View
      this.disposeViewByItem(args.item, true);
    }
  }

  /** When Row comes back to Viewport Range, we need to redraw the View */
  protected async handleOnRowBackToViewportRange(
    _e: SlickEventData<OnRowBackOrOutOfViewportRangeArgs>,
    args: {
      item: any;
      rowId: string | number;
      rowIndex: number;
      expandedRows: (string | number)[];
      rowIdsOutOfViewport: (string | number)[];
      grid: SlickGrid;
    }
  ) {
    const viewModel = this._views.find((x) => x.id === args.rowId);
    if (viewModel && !viewModel.rendered) {
      if (this.rowDetailViewOptions?.keepComponentAlive && (viewModel.root || viewModel.portalTarget)) {
        // The same panel was reattached by the core plugin; its React root is still live.
        viewModel.rendered = true;
      } else {
        this.redrawViewComponent(viewModel);
      }
    }
  }

  /**
   * notify the onAsyncResponse with the "args.item" (required property)
   * the plugin will then use item to populate the row detail panel with the "postTemplate"
   * @param item
   */
  protected notifyTemplate(item: any) {
    this.onAsyncResponse.notify({ item }, new SlickEventData(), this);
  }

  /**
   * On Processing, we will notify the plugin with the new item detail once backend server call completes
   * @param item
   */
  protected async onProcessing(item: any) {
    if (item && typeof this._userProcessFn === 'function') {
      let awaitedItemDetail: any;
      const userProcessFn = this._userProcessFn(item);

      // wait for the "userProcessFn", once resolved we will save it into the "collection"
      const response: any | any[] = await userProcessFn;

      if (response.hasOwnProperty(this.datasetIdPropName)) {
        awaitedItemDetail = response; // from Promise
      } else if (response instanceof Response && typeof response['json'] === 'function') {
        awaitedItemDetail = await response['json'](); // from Fetch
      } else if (response && response['content']) {
        awaitedItemDetail = response['content']; // from http-client
      }

      if (!awaitedItemDetail || !awaitedItemDetail.hasOwnProperty(this.datasetIdPropName)) {
        throw new Error(
          '[Slickgrid-React] could not process the Row Detail, please make sure that your "process" callback ' +
            `returns an item object that has an "${this.datasetIdPropName}" property`
        );
      }

      // notify the plugin with the new item details
      this.notifyTemplate(awaitedItemDetail || {});
    }
  }
}
