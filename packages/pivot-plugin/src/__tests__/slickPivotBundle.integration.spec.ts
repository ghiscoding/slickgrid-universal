import { SlickEventData, type GridOption } from '@slickgrid-universal/common';
import { EventPubSubService } from '@slickgrid-universal/event-pub-sub';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { TranslateServiceStub } from '../../../../test/translateServiceStub.js';
import { SlickVanillaGridBundle } from '../../../vanilla-bundle/src/components/slick-vanilla-grid-bundle.js';
import { SlickPivot } from '../slickPivot.js';
import { SlickPivotDetails } from '../slickPivotDetails.js';
import { PivotEngine } from '../slickPivotEngine.js';
import { SlickPivotFieldList } from '../slickPivotFieldList.js';

Object.defineProperty(document.styleSheets[0], 'ownerNode', { get: () => Array.from(document.querySelectorAll('style')).at(-1) });

describe('pivot external resources with the vanilla bundle', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('keeps generated columns in both pickers after a language change', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const translaterService = new TranslateServiceStub();
    const eventPubSubService = new EventPubSubService(container);
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', nameKey: 'TITLE', name: 'Title' },
        { id: 'year', field: 'year', name: 'Year' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        enableTranslate: true,
        enableGridMenu: true,
        enableColumnPicker: true,
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: false,
          spec: { rows: ['region'], columns: ['year'], values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      [
        { id: 1, region: 'East', year: 2023, amount: 10 },
        { id: 2, region: 'West', year: 2024, amount: 20 },
      ],
      undefined,
      { translaterService, eventPubSubService }
    );
    try {
      const grid = bundle.slickGrid!;
      const gridMenu = bundle.extensionService.getExtensionInstanceByName('gridMenu');
      await pivot.setPivotMode(true);
      const columnId = String(grid.getColumns().find((column) => column.name === '2023')!.id);
      grid.updateColumnById(columnId, { hidden: true });
      grid.updateColumns();

      await translaterService.use('fr');
      eventPubSubService.publish('onLanguageChange', { language: 'fr' });
      expect(grid.getColumns().find((column) => column.id === columnId)?.hidden).toBe(true);

      gridMenu.openGridMenu();
      expect(document.querySelector('.slick-grid-menu')?.textContent).toContain('Colonnes');
      const gridMenuInput = document.querySelector<HTMLInputElement>(`.slick-grid-menu input[data-columnid="${columnId}"]`)!;
      expect(gridMenuInput).not.toBeNull();
      expect(gridMenuInput.checked).toBe(false);
      expect(gridMenuInput.closest('li')?.textContent).toContain('2023');
      gridMenuInput.click();
      expect(grid.getColumns().find((column) => column.id === columnId)?.hidden).toBe(false);
      document.querySelector<HTMLButtonElement>('.slick-grid-menu .close')?.click();

      grid.updateColumnById(columnId, { hidden: true });
      grid.updateColumns();
      grid.getHeaderColumn(grid.getVisibleColumns()[0].id)!.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true }));
      expect(document.querySelector('.slick-column-picker')?.textContent).toContain('Colonnes');
      const pickerInput = document.querySelector<HTMLInputElement>(`.slick-column-picker input[data-columnid="${columnId}"]`)!;
      expect(pickerInput).not.toBeNull();
      expect(pickerInput.checked).toBe(false);
      expect(pickerInput.closest('li')?.textContent).toContain('2023');
      pickerInput.click();
      expect(grid.getColumns().find((column) => column.id === columnId)?.hidden).toBe(false);

      await pivot.setPivotMode(false);
      expect(grid.getColumns().find((column) => column.id === 'region')?.name).toBe('Titre');
    } finally {
      bundle.dispose();
    }
  });

  it('uses host Pivot options over constructor options and preserves configured pre-header height', () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot({ pivotMode: true, fields: [{ id: 'region', label: 'Constructor caption' }], locale: 'en-US' });
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      {
        preHeaderPanelHeight: 42,
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, fields: [{ id: 'region', label: 'Host caption' }], locale: 'fr-CA' },
      },
      [{ id: 1, region: 'East' }]
    );
    expect(bundle.slickGrid!.getOptions()).toEqual(expect.objectContaining({ createPreHeaderPanel: true, preHeaderPanelHeight: 42 }));
    expect(pivot.isPivotMode()).toBe(false);
    expect(pivot.getOptions().locale).toBe('fr-CA');
    expect(pivot.getFields()[0].label).toBe('Host caption');
    bundle.dispose();
  });

  it.each([true, false])('preserves a host pre-header across Pivot Mode with Pivot registered first = %s', async (pivotFirst) => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const resource = {
      pluginName: 'HostPreHeader',
      prepareGridOptions: (options: GridOption) => {
        options.createPreHeaderPanel = true;
        options.preHeaderPanelHeight = 55;
      },
    };
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region', columnGroup: 'Host group' }],
      {
        externalResources: pivotFirst ? [pivot, resource] : [resource, pivot],
        pivotOptions: { pivotMode: false, spec: { rows: ['region'] } },
      },
      [{ id: 1, region: 'East' }]
    );
    try {
      const grid = bundle.slickGrid!;
      const panel = grid.getPreHeaderPanel()!;
      bundle.headerGroupingService.renderPreHeaderRowGroupingTitles();
      expect(grid.getOptions().preHeaderPanelHeight).toBe(55);
      expect(panel.textContent).toContain('Host group');
      await pivot.setPivotMode(true);
      expect(panel.textContent).not.toContain('Host group');
      await pivot.setPivotMode(false);
      bundle.headerGroupingService.renderPreHeaderRowGroupingTitles();
      expect(grid.getOptions().preHeaderPanelHeight).toBe(55);
      expect(panel.textContent).toContain('Host group');
    } finally {
      bundle.dispose();
    }
  });

  it.each([true, false])('resizes Pivot header levels and restores service ownership with Pivot first = %s', async (pivotFirst) => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const resource = {
      pluginName: 'HostPreHeader',
      prepareGridOptions: (options: GridOption) => {
        options.createPreHeaderPanel = true;
        options.preHeaderPanelHeight = 31;
      },
    };
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region', columnGroup: 'Customer' },
        { id: 'year', field: 'year', name: 'Year', columnGroup: 'Order' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number', columnGroup: 'Order' },
      ],
      {
        showPreHeaderPanel: true,
        externalResources: pivotFirst ? [pivot, resource] : [resource, pivot],
        pivotOptions: {
          pivotMode: false,
          headerRowHeight: 17,
          spec: { rows: ['region'], columns: [], values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      [{ id: 1, region: 'East', year: 2023, amount: 10 }]
    );
    try {
      const grid = bundle.slickGrid!;
      const panel = grid.getPreHeaderPanel()!;
      const scroller = panel.parentElement!;
      const originalHeight = scroller.style.height;
      const service = bundle.headerGroupingService;
      service.renderPreHeaderRowGroupingTitles();
      const dispose = vi.spyOn(service, 'dispose');
      const init = vi.spyOn(service, 'init');

      await pivot.setPivotMode(true);
      expect(dispose).toHaveBeenCalledOnce();
      expect(init).not.toHaveBeenCalled();
      expect(grid.getOptions().showPreHeaderPanel).toBe(false);
      expect(panel.querySelectorAll('.slick-pivot-header-row')).toHaveLength(0);

      await pivot.updateSpec({ columns: ['year'] });
      expect(grid.getOptions().showPreHeaderPanel).toBe(true);
      expect(panel.querySelectorAll('.slick-pivot-header-row')).toHaveLength(1);
      expect(grid.getOptions().preHeaderPanelHeight).toBe(17);
      expect(scroller.style.height).toBe('17px');

      await pivot.updateSpec({ columns: ['year', 'region'] });
      expect(panel.querySelectorAll('.slick-pivot-header-row')).toHaveLength(2);
      expect(grid.getOptions().preHeaderPanelHeight).toBe(34);
      expect(scroller.style.height).toBe('34px');

      await pivot.updateSpec({ columns: [] });
      expect(grid.getOptions().showPreHeaderPanel).toBe(false);
      expect(panel.querySelectorAll('.slick-pivot-header-row')).toHaveLength(0);
      expect(init).not.toHaveBeenCalled();

      await pivot.setPivotMode(false);
      expect(init).toHaveBeenCalledOnce();
      expect(grid.getOptions().showPreHeaderPanel).toBe(true);
      expect(grid.getOptions().preHeaderPanelHeight).toBe(31);
      expect(scroller.style.height).toBe(originalHeight);
      await vi.waitFor(() => expect(panel.textContent).toContain('Customer'));
    } finally {
      bundle.dispose();
    }
  });

  it('derives supported field types from columns with empty data and honors Pivot overrides', () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'int', field: 'int', name: 'Integer', type: 'integer' },
        { id: 'float', field: 'float', name: 'Float', type: 'float' },
        { id: 'date', field: 'date', name: 'Date', type: 'dateIso' },
        { id: 'flag', field: 'flag', name: 'Flag', type: 'boolean' },
        { id: 'text', field: 'text', name: 'Text', type: 'string' },
        { id: 'unknown', field: 'unknown', name: 'Unknown', type: 'unknown' },
      ],
      {
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, fields: [{ id: 'float', type: 'string' }] },
      },
      []
    );
    expect(pivot.getFields().map(({ id, type }) => [id, type])).toEqual([
      ['int', 'number'],
      ['float', 'string'],
      ['date', 'date'],
      ['flag', 'boolean'],
      ['text', 'string'],
      ['unknown', undefined],
    ]);
    expect(pivot.inferFieldType('int')).toBe('number');
    expect(pivot.inferFieldType('date')).toBe('date');
    bundle.dispose();
  });

  it('uses field overrides for date hierarchies, value restrictions, formatting and derived write-back', async () => {
    const container = document.createElement('div');
    const gridElement = document.createElement('div');
    container.appendChild(gridElement);
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const fieldList = new SlickPivotFieldList({ container, pivot });
    const hostFormatter = vi.fn(() => 'source format');
    const pivotFormatter = vi.fn((_row, _cell, value) => `amount: ${value}`);
    const rows = [
      { id: 1, when: '31/12/2023', cents: 1000 },
      { id: 2, when: '02/01/2024', cents: 2000 },
    ];
    const bundle = new SlickVanillaGridBundle(
      gridElement,
      [
        { id: 'when', field: 'when', name: 'When', type: 'dateEuro' },
        { id: 'amount', field: 'cents', name: 'Amount', type: 'number', formatter: hostFormatter },
      ],
      {
        externalResources: [pivot, fieldList],
        pivotOptions: {
          pivotMode: false,
          enableWriteBack: true,
          fields: [
            {
              id: 'when',
              type: 'date',
              dateHierarchy: ['year', 'month'],
              allowedAreas: ['rows', 'columns', 'values'],
              getter: (row) => {
                const [day, month, year] = row.when.split('/').map(Number);
                return new Date(year, month - 1, day);
              },
            },
            {
              id: 'amount',
              type: 'number',
              allowedAreas: ['values'],
              getter: (row) => row.cents / 100,
              setter: (row, value) => (row.cents = Math.round(value * 100)),
            },
          ],
          spec: {
            rows: ['when.year'],
            values: [{ field: 'amount', aggregator: 'sum', column: { formatter: pivotFormatter } }],
          },
        },
      },
      rows
    );
    try {
      const panel = fieldList.getPanel()!;
      expect(
        pivot
          .getEngine()
          .getDateHierarchy('when')
          .map((field) => field.id)
      ).toEqual(['when.year', 'when.month']);
      expect(pivot.getEngine().getField('when.quarter')).toBeUndefined();
      expect(panel.canDrop('amount', 'rows')).toBe(false);
      expect(panel.canDrop('amount', 'values')).toBe(true);
      await pivot.setPivotMode(true);
      expect(pivot.getResult()!.rowTree.children.map((node) => node.label)).toEqual(['2023', '2024']);
      expect(pivot.getResult()!.cells['[]']['[]']).toEqual([30]);
      const grid = bundle.slickGrid!;
      const valueColumn = grid.getColumns().find((column) => pivot.getColumnInfo(column.id)?.type === 'value')!;
      const columnIndex = grid.getColumns().indexOf(valueColumn);
      const item = grid.getDataItem(0);
      expect(valueColumn.formatter!(0, columnIndex, item[valueColumn.field as string], valueColumn, item, grid)).toBe('amount: 10');
      expect(pivotFormatter).toHaveBeenCalled();
      expect(hostFormatter).not.toHaveBeenCalled();

      panel.addField('when.year', 'values');
      await vi.waitFor(() => expect(pivot.getSpec().values).toHaveLength(2));
      expect(pivot.getSpec().values[1].aggregator).toBe('count');
      await expect(pivot.setCellValue({ rowKey: '[]', columnKey: '[]', valueId: 'sum:amount' }, 60)).resolves.toBe(true);
      expect(rows.map((row) => row.cents)).toEqual([2000, 4000]);
    } finally {
      bundle.dispose();
    }
  });

  it('leaves the HeaderGroupingService alone when Draggable Grouping owns the pre-header', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      {
        enableDraggableGrouping: true,
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, spec: { rows: ['region'] } },
      },
      [{ id: 1, region: 'East' }]
    );
    const initSpy = vi.spyOn(bundle.headerGroupingService, 'init');
    const disposeSpy = vi.spyOn(bundle.headerGroupingService, 'dispose');

    await pivot.setPivotMode(true);
    await pivot.setPivotMode(false);

    expect(disposeSpy).not.toHaveBeenCalled();
    expect(initSpy).not.toHaveBeenCalled();
    bundle.dispose();
  });

  it.each([false, true])('restores grouping UI and pre-header dimensions with a top header = %s', async (topHeader) => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region', grouping: { getter: 'region' } },
        { id: 'year', field: 'year', name: 'Year' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        createTopHeaderPanel: topHeader,
        enableDraggableGrouping: true,
        preHeaderPanelHeight: 37,
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: false,
          headerRowHeight: 19,
          spec: { rows: ['region'], columns: ['year', 'region'], values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      [{ id: 1, region: 'East', year: 2023, amount: 10 }]
    );
    try {
      const grid = bundle.slickGrid!;
      const preHeader = grid.getPreHeaderPanel()!;
      const scroller = preHeader.parentElement!;
      const originalHeight = scroller.style.height;
      const owner = topHeader ? grid.getTopHeaderPanel()! : preHeader;
      const placeholder = owner.querySelector('.slick-draggable-dropzone-placeholder');
      expect(placeholder).not.toBeNull();
      bundle.extensionService.getExtensionInstanceByName('draggableGrouping').setDroppedGroups(['region']);
      const pill = owner.querySelector('.slick-dropped-grouping');
      expect(pill).not.toBeNull();
      const hostButton = document.createElement('button');
      owner.appendChild(hostButton);
      const hostClick = vi.fn();
      hostButton.addEventListener('click', hostClick);
      const drop = vi.fn();
      owner.addEventListener('drop', drop);
      expect(bundle.gridStateService.getCurrentGrouping()).toEqual(['region']);

      await pivot.setPivotMode(true);
      expect(bundle.gridStateService.getCurrentGrouping()).toEqual([]);
      const rows = preHeader.querySelectorAll<HTMLElement>('.slick-pivot-header-row');
      expect(rows.length).toBeGreaterThan(1);
      expect(Array.from(rows, (row) => row.style.height)).toEqual(Array(rows.length).fill('19px'));
      expect(grid.getOptions().preHeaderPanelHeight).toBe(rows.length * 19);
      expect(scroller.style.height).toBe(`${rows.length * 19}px`);
      expect(owner.classList.contains('slick-dropzone')).toBe(false);
      expect(owner.contains(placeholder)).toBe(false);
      expect(owner.contains(pill)).toBe(false);
      owner.dispatchEvent(new Event('drop', { bubbles: true, cancelable: true }));
      expect(drop).not.toHaveBeenCalled();
      if (topHeader) {
        hostButton.click();
        expect(hostClick).toHaveBeenCalledOnce();
      }

      await pivot.setPivotMode(false);
      expect(bundle.gridStateService.getCurrentGrouping()).toEqual(['region']);
      expect(owner.contains(placeholder)).toBe(true);
      expect(owner.contains(pill)).toBe(true);
      expect(owner.classList.contains('slick-dropzone')).toBe(true);
      owner.dispatchEvent(new Event('drop', { bubbles: true, cancelable: true }));
      expect(drop).toHaveBeenCalledOnce();
      expect(grid.getOptions().preHeaderPanelHeight).toBe(37);
      expect(scroller.style.height).toBe(originalHeight);

      await pivot.setPivotMode(true);
      pivot.dispose();
      expect(owner.contains(placeholder)).toBe(true);
      expect(owner.contains(pill)).toBe(true);
      expect(owner.classList.contains('slick-dropzone')).toBe(true);
      expect(grid.getOptions().preHeaderPanelHeight).toBe(37);
      expect(scroller.style.height).toBe(originalHeight);
    } finally {
      bundle.dispose();
    }
  });

  it('shows data values in generated headers as text', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const label = '<img src=x onerror="window.__pivotXss=1">';
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'year', field: 'year', name: 'Year' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: false,
          spec: { rows: ['region'], columns: ['year', 'region'], values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      [{ id: 1, region: label, year: 'R&D', amount: 5 }]
    );

    await pivot.setPivotMode(true);
    const grid = bundle.slickGrid!;
    const column = grid.getColumns().find((col) => pivot.getColumnInfo(col.id)?.leafSegment?.label === label)!;
    expect(column.columnGroup).toBe('R&amp;D');
    expect(container.querySelector('.slick-header img')).toBeNull();
    expect(Array.from(container.querySelectorAll('.slick-header-column .slick-column-name')).map((elm) => elm.textContent)).toContain(label);
    bundle.dispose();
  });

  it('commits the active source edit before switching to Pivot Mode', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      {
        editable: true,
        enableCellNavigation: true,
        autoEdit: false,
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, spec: { rows: ['region'] } },
      },
      [{ id: 1, region: 'East' }]
    );
    const grid = bundle.slickGrid!;
    const commit = vi.fn(() => {
      // A grid editor can mutate the item without calling DataView.updateItem().
      bundle.dataView!.getItemById(1).region = 'North';
      return true;
    });
    const editorLock = vi.spyOn(grid, 'getEditorLock').mockReturnValue({ isActive: () => true, commitCurrentEdit: commit } as any);
    await pivot.setPivotMode(true);
    expect(commit).toHaveBeenCalled();
    expect(bundle.dataView!.getItemById(1).region).toBe('North');
    expect(pivot.getResult()!.rowTree.children.map((node) => node.label)).toEqual(['North']);
    await pivot.setPivotMode(false);
    expect(grid.getDataItem(0).region).toBe('North');
    editorLock.mockRestore();
    bundle.dispose();
  });

  it.each([true, false])('restores the original header filter visibility when it starts as %s', async (visible) => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      { showHeaderRow: visible, externalResources: [pivot], pivotOptions: { pivotMode: false, spec: { rows: ['region'] } } },
      [{ id: 1, region: 'East' }]
    );
    const grid = bundle.slickGrid!;
    expect(grid.getOptions().showHeaderRow).toBe(visible);
    await pivot.setPivotMode(true);
    expect(grid.getOptions().showHeaderRow).toBe(false);
    await pivot.setPivotMode(false);
    expect(grid.getOptions().showHeaderRow).toBe(visible);
    await pivot.setPivotMode(true);
    pivot.dispose();
    expect(grid.getOptions().showHeaderRow).toBe(visible);
    bundle.dispose();
  });

  it('applies Pivot filters to all loaded source items independently of the source filter and current page', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const rows = [
      { id: 1, region: 'East', amount: 10 },
      { id: 2, region: 'West', amount: 20 },
      { id: 3, region: 'East', amount: 30 },
      { id: 4, region: 'West', amount: 40 },
    ];
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: false,
          spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }], filters: [{ field: 'region', include: ['West'] }] },
        },
      },
      rows
    );
    try {
      const dataView = bundle.dataView!;
      dataView.setFilter((row) => row.region === 'East');
      dataView.setPagingOptions({ dataView, pageNum: 0, pageSize: 1 });
      expect(dataView.getLength()).toBe(1);
      expect(dataView.getItem(0).id).toBe(1);

      await pivot.setPivotMode(true);
      expect(pivot.getResult()).toEqual(expect.objectContaining({ sourceRowCount: 4, filteredRowCount: 2 }));
      expect(pivot.getResult()!.cells['[]']['[]']).toEqual([60]);
      expect(await pivot.getCellSourceRows('[]', '[]')).toEqual([rows[1], rows[3]]);

      await pivot.setPivotMode(false);
      expect(dataView.getLength()).toBe(1);
      expect(dataView.getItem(0).id).toBe(1);
    } finally {
      bundle.dispose();
    }
  });

  it.each([false, true])('suspends local pagination without losing the source page when Pivot starts active = %s', async (initialPivot) => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      {
        enablePagination: true,
        pagination: { pageSize: 1, pageSizes: [1, 2], pageNumber: 2 },
        externalResources: [pivot],
        pivotOptions: { pivotMode: initialPivot, spec: { rows: ['region'] } },
      },
      [
        { id: 1, region: 'East' },
        { id: 2, region: 'West' },
        { id: 3, region: 'North' },
      ]
    );
    try {
      await Promise.resolve();
      await Promise.resolve();
      if (!initialPivot) {
        expect(bundle.showPagination).toBe(true);
        expect(bundle.dataView!.getPagingInfo().pageNum).toBe(1);
        await pivot.setPivotMode(true);
      }
      expect(pivot.isPivotMode()).toBe(true);
      expect(bundle.showPagination).toBe(false);
      expect(bundle.dataView!.getPagingInfo().pageNum).toBe(1);
      expect(pivot.getResult()?.sourceRowCount).toBe(3);

      await bundle.paginationService.goToPageNumber(3);
      expect(bundle.dataView!.getPagingInfo().pageNum).toBe(2);
      expect(pivot.getResult()?.sourceRowCount).toBe(3);
      await pivot.setPivotMode(false);
      expect(bundle.showPagination).toBe(true);
      expect(bundle.dataView!.getPagingInfo().pageNum).toBe(2);
      expect(bundle.slickGrid!.getDataItem(0).id).toBe(3);
      await pivot.setPivotMode(true);
      pivot.dispose();
      expect(bundle.showPagination).toBe(true);
      expect(bundle.dataView!.getPagingInfo().pageNum).toBe(2);
    } finally {
      bundle.dispose();
    }
  });

  it('respects an application disabling pagination while Pivot Mode is active', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      {
        enablePagination: true,
        pagination: { pageSize: 1, pageSizes: [1, 2] },
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, spec: { rows: ['region'] } },
      },
      [
        { id: 1, region: 'East' },
        { id: 2, region: 'West' },
      ]
    );
    try {
      await Promise.resolve();
      await pivot.setPivotMode(true);
      bundle.paginationService.togglePaginationVisibility(false);
      await pivot.setPivotMode(false);
      expect(bundle.showPagination).toBe(false);
      expect(bundle.slickGrid!.getOptions().enablePagination).toBe(false);
      expect(bundle.dataView!.getLength()).toBe(2);
    } finally {
      bundle.dispose();
    }
  });

  it('allows an initial pivot activation to be cancelled before the grid is ready', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      { externalResources: [pivot], pivotOptions: { pivotMode: true, spec: { rows: ['region'] } } },
      [{ id: 1, region: 'East' }]
    );

    await pivot.setPivotMode(false);
    await Promise.resolve();
    expect(pivot.isPivotMode()).toBe(false);
    expect(bundle.slickGrid?.getData()).toBe(bundle.dataView);
    bundle.dispose();
  });

  it('does not activate pivot after the bundle is disposed during deferred startup', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      { externalResources: [pivot], pivotOptions: { pivotMode: true, spec: { rows: ['region'] } } },
      [{ id: 1, region: 'East' }]
    );
    const modeChanged = vi.fn();
    pivot.onPivotModeChanged.subscribe(modeChanged);
    bundle.dispose();
    await Promise.resolve();
    expect(modeChanged).not.toHaveBeenCalled();
    expect(pivot.isPivotMode()).toBe(false);
  });

  it.each([true, false])('restores source header groups after Pivot Mode when pre-header visibility is %s', async (visible) => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region', columnGroup: 'Customer' },
        { id: 'amount', field: 'amount', name: 'Amount', columnGroup: 'Sales' },
      ],
      {
        showPreHeaderPanel: visible,
        preHeaderPanelHeight: 41,
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, spec: { rows: ['region'], columns: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] } },
      },
      [{ id: 1, region: 'East', amount: 10 }]
    );
    const grid = bundle.slickGrid!;
    bundle.headerGroupingService.renderPreHeaderRowGroupingTitles();
    expect(grid.getPreHeaderPanel()!.textContent).toContain('Customer');
    await pivot.setPivotMode(true);
    expect(grid.getPreHeaderPanel()!.querySelector('.slick-pivot-header-caption')).not.toBeNull();
    await pivot.setPivotMode(false);
    await vi.waitFor(() => expect(grid.getPreHeaderPanel()!.textContent).toContain('Customer'));
    expect(grid.getOptions().showPreHeaderPanel).toBe(visible);
    expect(grid.getOptions().preHeaderPanelHeight).toBe(41);
    await pivot.setPivotMode(true);
    pivot.dispose();
    await vi.waitFor(() => expect(grid.getPreHeaderPanel()!.textContent).toContain('Customer'));
    expect(grid.getOptions().showPreHeaderPanel).toBe(visible);
    expect(grid.getOptions().preHeaderPanelHeight).toBe(41);
    bundle.dispose();
  });

  it('restores the host grid when the pivot resource is disposed independently', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      { enableGridMenu: true, externalResources: [pivot], pivotOptions: { pivotMode: true, spec: { rows: ['region'] } } },
      [{ id: 1, region: 'East' }]
    );
    await Promise.resolve();
    const grid = bundle.slickGrid!;
    const menu = bundle.extensionService.getExtensionInstanceByName('gridMenu');
    expect(grid.getData()).toBe(pivot.rowModel);
    pivot.dispose();
    expect(grid.getData()).toBe(bundle.dataView);
    expect(grid.getColumns().map((column) => column.id)).toEqual(['region']);
    expect(bundle.extensionService.getExtensionInstanceByName('gridMenu')).toBe(menu);
    bundle.dispose();
  });

  it('emits source rows for a drill-down when the built-in details dialog is disabled', async () => {
    const container = document.createElement('div');
    const gridElement = document.createElement('div');
    gridElement.className = 'slickgrid-container';
    container.appendChild(gridElement);
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const fieldList = new SlickPivotFieldList({ container, pivot, details: false });
    const bundle = new SlickVanillaGridBundle(
      gridElement,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'amount', field: 'amount', name: 'Amount' },
      ],
      {
        externalResources: [pivot, fieldList],
        pivotOptions: {
          pivotMode: true,
          fields: [{ id: 'amount', type: 'number' }],
          spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      [{ id: 1, region: 'East', amount: 10 }]
    );
    await Promise.resolve();
    const drilled = vi.fn();
    pivot.onPivotCellDrillDown.subscribe(drilled);
    bundle.slickGrid!.onDblClick.notify({ row: 0, cell: 1, grid: bundle.slickGrid! } as any);
    await vi.waitFor(() => expect(drilled).toHaveBeenCalled());
    expect(drilled.mock.calls[0][1]).toEqual(expect.objectContaining({ rowPath: { region: 'East' }, rows: [expect.objectContaining({ id: 1 })] }));
    expect(fieldList.getDetails()).toBeUndefined();
    expect(document.querySelector('.slick-pivot-details')).toBeNull();
    bundle.dispose();
  });

  it('shows provider drill-down rows and clears the details grid for an empty response', async () => {
    // jsdom does not implement modal opening.
    HTMLDialogElement.prototype.showModal ??= function () {
      this.setAttribute('open', '');
    };
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const details = new SlickPivotDetails(pivot);
    const providerRows = [{ id: 2, region: 'West', amount: 20 }];
    const getSourceRows = vi.fn().mockResolvedValueOnce(providerRows).mockResolvedValueOnce([]);
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: false,
          spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] },
          provider: {
            execute: (_request, { spec }) => pivot.getEngine().execute(providerRows, spec),
            getSourceRows,
          },
        },
      },
      [{ id: 1, region: 'East', amount: 10 }]
    );
    try {
      await pivot.setPivotMode(true);
      const grid = bundle.slickGrid!;
      const drillDown = () => grid.onDblClick.notify({ row: 0, cell: 1, grid } as any);
      drillDown();
      await vi.waitFor(() => expect(details.getGrid()?.getDataLength()).toBe(1));
      expect(getSourceRows).toHaveBeenCalledWith(expect.objectContaining({ spec: expect.objectContaining({ rows: ['region'] }) }), '["West"]', '[]');
      expect(details.getGrid()!.getDataItem(0)).toMatchObject({ region: 'West', amount: 20 });
      drillDown();
      await vi.waitFor(() => expect(details.getGrid()?.getDataLength()).toBe(0));
      expect(details.isOpen()).toBe(true);
      expect(document.querySelector('.slick-pivot-details-title')?.textContent).toContain('0 source rows');
    } finally {
      details.destroy();
      bundle.dispose();
    }
  });

  it('recomputes after source DataView updates and restores the updated source rows', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'amount', field: 'amount', name: 'Amount' },
      ],
      {
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: true,
          refreshDelay: 0,
          fields: [{ id: 'amount', type: 'number' }],
          spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      [{ id: 1, region: 'East', amount: 10 }]
    );
    await Promise.resolve();
    bundle.dataView!.addItem({ id: 2, region: 'West', amount: 20 });
    await vi.waitFor(() => expect(pivot.getResult()?.sourceRowCount).toBe(2));
    expect(pivot.getResult()?.cells['[]']['[]'][0]).toBe(30);
    bundle.dataView!.updateItem(1, { id: 1, region: 'East', amount: 15 });
    await vi.waitFor(() => expect(pivot.getResult()?.cells['[]']['[]'][0]).toBe(35));
    bundle.dataView!.deleteItem(2);
    await vi.waitFor(() => expect(pivot.getResult()?.cells['[]']['[]'][0]).toBe(15));
    await pivot.setPivotMode(false);
    expect(bundle.slickGrid!.getData()).toBe(bundle.dataView);
    expect(bundle.dataView!.getItems()).toEqual([{ id: 1, region: 'East', amount: 15 }]);
    await pivot.setPivotMode(true);
    bundle.dataView!.setItems([{ id: 3, region: 'North', amount: 45 }]);
    await vi.waitFor(() => expect(pivot.getResult()?.cells['[]']['[]'][0]).toBe(45));
    await pivot.setPivotMode(false);
    expect(bundle.dataView!.getItems()).toEqual([{ id: 3, region: 'North', amount: 45 }]);
    bundle.dispose();
  });

  it('recomputes immediately when source data changes just before Pivot Mode is re-enabled', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      { externalResources: [pivot], pivotOptions: { pivotMode: true, refreshDelay: 1000, spec: { rows: ['region'] } } },
      [{ id: 1, region: 'East' }]
    );
    await Promise.resolve();
    await pivot.setPivotMode(false);
    bundle.dataView!.setItems([{ id: 2, region: 'West' }]);
    await pivot.setPivotMode(true);
    expect(pivot.getResult()!.rowTree.children.map((node) => node.label)).toEqual(['West']);
    bundle.dispose();
  });

  it('ignores a provider response after the Pivot resource is disposed', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    let resolveResult!: (result: any) => void;
    let signal!: AbortSignal;
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      {
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: true,
          spec: { rows: ['region'] },
          provider: {
            execute: (_request, context) => {
              signal = context.signal;
              return new Promise((resolve) => {
                resolveResult = resolve;
              });
            },
          },
        },
      },
      [{ id: 1, region: 'East' }]
    );
    await Promise.resolve();
    const changed = vi.fn();
    pivot.onPivotChanged.subscribe(changed);
    pivot.dispose();
    expect(signal.aborted).toBe(true);
    resolveResult(new PivotEngine({ fields: [{ id: 'region' }] }).execute([{ region: 'West' }], { rows: ['region'] }));
    await Promise.resolve();
    expect(changed).not.toHaveBeenCalled();
    expect(bundle.slickGrid!.getData()).toBe(bundle.dataView);
    bundle.dispose();
  });

  it('keeps the host grid intact when an older provider request resolves after mode changes', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const requests: Array<{ signal: AbortSignal; resolve: (result: any) => void }> = [];
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      {
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: true,
          spec: { rows: ['region'] },
          provider: { execute: (_request, context) => new Promise((resolve) => requests.push({ signal: context.signal, resolve })) },
        },
      },
      [{ id: 1, region: 'East' }]
    );
    await Promise.resolve();
    await pivot.setPivotMode(false);
    const enabling = pivot.setPivotMode(true);
    expect(requests).toHaveLength(2);
    expect(requests[0].signal.aborted).toBe(true);
    const engine = new PivotEngine({ fields: [{ id: 'region' }] });
    requests[1].resolve(engine.execute([{ region: 'North' }], { rows: ['region'] }));
    await enabling;
    requests[0].resolve(engine.execute([{ region: 'West' }], { rows: ['region'] }));
    await Promise.resolve();
    expect(pivot.getResult()!.rowTree.children.map((node) => node.label)).toEqual(['North']);
    await pivot.setPivotMode(false);
    expect(bundle.slickGrid!.getData()).toBe(bundle.dataView);
    expect(bundle.slickGrid!.getDataItem(0).region).toBe('East');
    bundle.dispose();
  });

  it('restores source row selection and column visibility after switching modes', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const menuContext = vi.fn(() => false);
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'amount', field: 'amount', name: 'Amount' },
      ],
      {
        enableSelection: true,
        enableGridMenu: true,
        enableContextMenu: true,
        contextMenu: { menuUsabilityOverride: menuContext },
        dataView: { syncGridSelection: true },
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] } },
      },
      [
        { id: 1, region: 'East', amount: 10 },
        { id: 2, region: 'West', amount: 20 },
      ]
    );
    const grid = bundle.slickGrid!;
    grid.setSelectedRows([1]);
    grid.setColumns([grid.getColumns()[1], grid.getColumns()[0]]);
    grid.updateColumnById('region', { width: 175 });
    grid.updateColumnById('amount', { hidden: true });
    grid.updateColumns();
    grid.setSortColumns([{ columnId: 'region', sortAsc: false }]);
    await pivot.setPivotMode(true);
    grid.onContextMenu.notify({ row: 0, cell: 0, grid } as any, new SlickEventData());
    expect(menuContext).toHaveBeenLastCalledWith(expect.objectContaining({ dataContext: expect.objectContaining({ __pivot: expect.any(Object) }) }));
    grid.setSelectedRows([0]);
    expect(pivot.rowModel.getAllSelectedIds()).toEqual([pivot.rowModel.getItem(0).id]);
    expect(pivot.rowModel.getAllSelectedFilteredIds()).toEqual([pivot.rowModel.getItem(0).id]);
    await pivot.setPivotMode(false);
    grid.onContextMenu.notify({ row: 0, cell: 0, grid } as any, new SlickEventData());
    expect(menuContext).toHaveBeenLastCalledWith(expect.objectContaining({ dataContext: expect.objectContaining({ id: 1, region: 'East' }) }));
    expect(grid.getSelectedRows()).toEqual([1]);
    expect(grid.getColumns().map((column) => column.id)).toEqual(['amount', 'region']);
    expect(grid.getColumns().find((column) => column.id === 'region')?.width).toBe(175);
    expect(grid.getSortColumns()).toEqual([{ columnId: 'region', sortAsc: false }]);
    expect(grid.getColumns().find((column) => column.id === 'amount')?.hidden).toBe(true);
    expect(bundle.extensionService.getExtensionInstanceByName('gridMenu').columns.find((column: any) => column.id === 'amount')?.hidden).toBe(true);
    bundle.dispose();
  });

  it('reports displayed aggregate row contexts and counts while sorting without sorting source records', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const menuContext = vi.fn(() => true);
    const source = [
      { id: 1, region: 'East', country: 'China', amount: 10 },
      { id: 2, region: 'West', country: 'France', amount: 40 },
      { id: 3, region: 'East', country: 'Japan', amount: 20 },
    ];
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'country', field: 'country', name: 'Country' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        enableContextMenu: true,
        contextMenu: {
          menuUsabilityOverride: menuContext,
          commandItems: [{ command: 'edit-record', title: 'Edit record', itemUsabilityOverride: () => !pivot.isPivotMode() }],
        },
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: false,
          spec: { rows: ['region', 'country'], subtotals: 'bottom', values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      source
    );
    try {
      const grid = bundle.slickGrid!;
      const dataView = bundle.dataView!;
      const sourceSort = vi.spyOn(dataView, 'sort');
      const openMenu = (row: number) => {
        const event = new MouseEvent('contextmenu');
        Object.defineProperty(event, 'target', { value: grid.getContainerNode() });
        grid.onContextMenu.notify({ row, cell: 0, grid } as any, new SlickEventData(event));
      };
      await pivot.setPivotMode(true);
      const rowTypes = ['group', 'leaf', 'subtotal', 'grandTotal'];
      for (const type of rowTypes) {
        const index = pivot.rowModel.getItems().findIndex((item) => item.__pivot.type === type);
        expect(index).toBeGreaterThanOrEqual(0);
        openMenu(index);
        expect(menuContext).toHaveBeenLastCalledWith(expect.objectContaining({ row: index, dataContext: grid.getDataItem(index) }));
        expect(pivot.getRowInfo(index)?.type).toBe(type);
        expect(document.querySelector('.slick-context-menu [data-command="edit-record"]')?.getAttribute('aria-disabled')).toBe('true');
      }
      expect(pivot.getResult()).toEqual(expect.objectContaining({ sourceRowCount: 3, filteredRowCount: 3 }));
      const expandedCount = grid.getDataLength();
      expect(expandedCount).toBe(pivot.rowModel.getLength());
      expect(expandedCount).toBeGreaterThan(source.length);
      pivot.collapseAllRows();
      expect(grid.getDataLength()).toBeLessThan(expandedCount);
      expect(pivot.getResult()!.filteredRowCount).toBe(3);
      pivot.expandAllRows();

      const valueColumn = grid.getColumns().find((column) => pivot.getColumnInfo(column.id)?.type === 'value')!;
      grid.onSort.notify({ sortCol: valueColumn, sortAsc: false, grid } as any);
      await vi.waitFor(() => expect(pivot.getSpec().sort?.[0]).toEqual(expect.objectContaining({ field: 'region', direction: 'desc' })));
      expect(sourceSort).not.toHaveBeenCalled();
      expect(dataView.getItems().map((row) => row.id)).toEqual([1, 2, 3]);

      await pivot.setPivotMode(false);
      openMenu(0);
      expect(menuContext).toHaveBeenLastCalledWith(expect.objectContaining({ row: 0, dataContext: source[0] }));
      const sourceCommand = document.querySelector('.slick-context-menu [data-command="edit-record"]');
      expect(sourceCommand).not.toBeNull();
      expect(sourceCommand?.getAttribute('aria-disabled')).not.toBe('true');
    } finally {
      bundle.dispose();
    }
  });

  it('sorts and clears generated columns through HeaderMenu without sorting the source DataView', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region', sortable: true },
        { id: 'year', field: 'year', name: 'Year' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        enableSorting: true,
        enableHeaderMenu: true,
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: false,
          spec: { rows: ['region'], columns: ['year'], values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      [
        { id: 1, region: 'East', year: 2023, amount: 10 },
        { id: 2, region: 'West', year: 2023, amount: 20 },
      ]
    );
    try {
      const grid = bundle.slickGrid!;
      const sourceSort = vi.spyOn(bundle.dataView!, 'sort');
      await pivot.setPivotMode(true);
      const columnId = grid.getColumns().find((column) => column.name === '2023')!.id;
      const command = (id: string, targetId = columnId) => {
        grid.getHeaderColumn(targetId)!.querySelector<HTMLElement>('.slick-header-menu-button')!.click();
        document.querySelector<HTMLElement>(`.slick-header-menu [data-command="${id}"]`)!.click();
      };
      command('sort-desc');
      await vi.waitFor(() =>
        expect(pivot.getSpec().sort).toEqual([{ field: 'region', direction: 'desc', by: { valueId: 'sum:amount', columnKey: '[2023]' } }])
      );
      expect(pivot.rowModel.getItem(0).__pivot.label).toBe('West');
      expect(grid.getSortColumns()).toEqual([{ columnId, sortAsc: false }]);

      command('sort-asc');
      await vi.waitFor(() => expect(pivot.getSpec().sort?.[0].direction).toBe('asc'));
      expect(pivot.rowModel.getItem(0).__pivot.label).toBe('East');
      command('clear-sort');
      await vi.waitFor(() => expect(pivot.getSpec().sort).toEqual([]));
      expect(grid.getSortColumns()).toEqual([]);
      command('sort-desc', '__pivot_rows');
      await vi.waitFor(() => expect(pivot.getSpec().sort).toEqual([{ field: 'region', direction: 'desc' }]));
      command('clear-sort');
      expect(pivot.getSpec().sort).toEqual([{ field: 'region', direction: 'desc' }]);
      command('clear-sort', '__pivot_rows');
      await vi.waitFor(() => expect(pivot.getSpec().sort).toEqual([]));
      expect(sourceSort).not.toHaveBeenCalled();
      await pivot.setPivotMode(false);
      grid.getHeaderColumn('region')!.querySelector<HTMLElement>('.slick-header-menu-button')!.click();
      document.querySelector<HTMLElement>('.slick-header-menu [data-command="sort-desc"]')!.click();
      await vi.waitFor(() => expect(sourceSort).toHaveBeenCalled());
    } finally {
      bundle.dispose();
    }
  });

  it('preserves custom HeaderMenu actions and does not mutate the value column template', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const customSort = vi.fn();
    const commandItems = [
      { command: 'sort-desc', title: 'Custom descending', action: customSort },
      'divider' as const,
      { command: 'sort-asc', title: 'Ascending' },
    ];
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        enableSorting: true,
        enableHeaderMenu: true,
        externalResources: [pivot],
        pivotOptions: {
          pivotMode: false,
          spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum', column: { header: { menu: { commandItems } } } }] },
        },
      },
      [{ id: 1, region: 'East', amount: 10 }]
    );
    try {
      const grid = bundle.slickGrid!;
      await pivot.setPivotMode(true);
      const columnId = grid.getColumns().find((column) => pivot.getColumnInfo(column.id)?.type === 'value')!.id;
      grid.getHeaderColumn(columnId)!.querySelector<HTMLElement>('.slick-header-menu-button')!.click();
      document.querySelector<HTMLElement>('.slick-header-menu [data-command="sort-desc"]')!.click();
      expect(customSort).toHaveBeenCalledOnce();
      expect(pivot.getSpec().sort).toEqual([]);
      expect(commandItems).toHaveLength(3);
      expect(commandItems[2]).not.toHaveProperty('action');

      grid.getHeaderColumn(columnId)!.querySelector<HTMLElement>('.slick-header-menu-button')!.click();
      document.querySelector<HTMLElement>('.slick-header-menu [data-command="sort-asc"]')!.click();
      await vi.waitFor(() => expect(pivot.getSpec().sort?.[0].direction).toBe('asc'));
      expect(commandItems[2]).not.toHaveProperty('action');
    } finally {
      bundle.dispose();
    }
  });

  it('restores source selection by ID after rows are reordered while pivoting', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: 'Region' }],
      {
        enableSelection: true,
        dataView: { syncGridSelection: true },
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, refreshDelay: 0, spec: { rows: ['region'] } },
      },
      [
        { id: 1, region: 'East' },
        { id: 2, region: 'West' },
      ]
    );
    const grid = bundle.slickGrid!;
    grid.setSelectedRows([1]);
    await pivot.setPivotMode(true);
    bundle.dataView!.setItems([
      { id: 2, region: 'West' },
      { id: 1, region: 'East' },
    ]);
    await vi.waitFor(() => expect(bundle.dataView!.getItem(0).id).toBe(2));
    await pivot.setPivotMode(false);
    expect(grid.getSelectedRows()).toEqual([0]);
    expect(grid.getDataItem(grid.getSelectedRows()[0]).id).toBe(2);
    await pivot.setPivotMode(true);
    bundle.dataView!.deleteItem(2);
    await pivot.setPivotMode(false);
    expect(grid.getSelectedRows()).toEqual([]);
    bundle.dispose();
  });

  it('derives field captions from DOM column names', async () => {
    const container = document.createElement('div');
    container.className = 'slickgrid-container';
    document.body.appendChild(container);
    const caption = document.createElement('span');
    caption.textContent = 'Region caption';
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [{ id: 'region', field: 'region', name: caption as any }],
      { externalResources: [pivot], pivotOptions: { pivotMode: false, spec: { rows: ['region'] } } },
      [{ id: 1, region: 'East' }]
    );
    expect(pivot.getFields()[0].label).toBe('Region caption');
    bundle.slickGrid!.setColumns([{ id: 'region', field: 'region', name: 'Updated region' }]);
    await pivot.setPivotMode(true);
    expect(pivot.getFields()[0].label).toBe('Updated region');
    await pivot.setPivotMode(false);
    expect(bundle.slickGrid!.getColumns()[0].name).toBe('Updated region');
    bundle.dispose();
  });

  it('refreshes derived fields and prunes removed fields after replacing source columns and data', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }] } },
      },
      [{ id: 1, region: 'East', amount: 10 }]
    );
    try {
      await pivot.setPivotMode(true);
      await pivot.setPivotMode(false);
      bundle.slickGrid!.setColumns([
        { id: 'region', field: 'territory', name: 'Territoire', hidden: true },
        { id: 'units', field: 'units', name: 'Units', type: 'integer' },
        { id: 'actions', field: 'actions', excludeFromColumnPicker: true },
      ]);
      bundle.dataView!.setItems([{ id: 2, territory: 'West', units: 5 }]);

      await pivot.setPivotMode(true);

      expect(pivot.getFields().map(({ id, label, field }) => ({ id, label, field }))).toEqual([
        { id: 'region', label: 'Territoire', field: 'territory' },
        { id: 'units', label: 'Units', field: 'units' },
      ]);
      expect(pivot.getSpec().values).toEqual([]);
      expect(pivot.getResult()?.rowTree.children.map((node) => node.label)).toEqual(['West']);
    } finally {
      bundle.dispose();
    }
  });

  it('preserves generated column visibility across spec changes and mode switches, separate from source columns', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const bundle = new SlickVanillaGridBundle(
      container,
      [
        { id: 'region', field: 'region', name: 'Region' },
        { id: 'year', field: 'year', name: 'Year' },
        { id: 'amount', field: 'amount', name: 'Amount', type: 'number' },
      ],
      {
        externalResources: [pivot],
        pivotOptions: { pivotMode: false, spec: { rows: ['region'], columns: ['year'], values: [{ field: 'amount', aggregator: 'sum' }] } },
      },
      [
        { id: 1, region: 'East', year: 2023, amount: 10 },
        { id: 2, region: 'West', year: 2024, amount: 20 },
      ]
    );
    try {
      const grid = bundle.slickGrid!;
      await pivot.setPivotMode(true);
      const column = () => grid.getColumns().find((item) => item.name === '2023')!;
      grid.updateColumnById(column().id, { hidden: true });
      grid.updateColumns();
      expect(column().hidden).toBe(true);

      await pivot.updateSpec({ layout: 'tabular' });
      expect(column().hidden).toBe(true);
      await pivot.updateSpec({ filters: [{ field: 'year', include: [2024] }] });
      expect(grid.getColumns().some((item) => item.name === '2023')).toBe(false);
      await pivot.updateSpec({ filters: [] });
      expect(column().hidden).toBe(true);
      await pivot.setPivotMode(false);
      expect(grid.getColumns().every((item) => !item.hidden)).toBe(true);
      await pivot.setPivotMode(true);
      expect(column().hidden).toBe(true);

      grid.updateColumnById(column().id, { hidden: false });
      grid.updateColumns();
      await pivot.updateSpec({ layout: 'compact' });
      expect(column().hidden).toBe(false);
      grid.updateColumnById(column().id, { hidden: true });
      grid.updateColumns();
      await pivot.load({ spec: pivot.getSpec() });
      expect(column().hidden).toBe(false);
    } finally {
      bundle.dispose();
    }
  });

  it('uses the bundle grid and DataView across mode switches', async () => {
    const container = document.createElement('div');
    const gridElement = document.createElement('div');
    gridElement.className = 'slickgrid-container';
    container.appendChild(gridElement);
    document.body.appendChild(container);
    const pivot = new SlickPivot();
    const fieldList = new SlickPivotFieldList({ container, pivot });
    const bundle = new SlickVanillaGridBundle(
      gridElement,
      [
        { id: 'regionId', field: 'region', name: 'Region' },
        { id: 'amount', field: 'amount', name: 'Amount' },
      ],
      {
        enableCellNavigation: true,
        enableSorting: true,
        enableGridMenu: true,
        enableColumnPicker: true,
        enableHeaderMenu: true,
        externalResources: [pivot, fieldList],
        pivotOptions: {
          pivotMode: true,
          fields: [{ id: 'amount', type: 'number' }],
          spec: { rows: ['regionId'], columns: ['regionId'], values: [{ field: 'amount', aggregator: 'sum' }] },
        },
      },
      [
        { id: 1, region: 'East', amount: 10 },
        { id: 2, region: 'West', amount: 20 },
      ]
    );
    expect(pivot.getGrid()).toBe(bundle.slickGrid);
    expect(fieldList.getPanel()).toBeDefined();
    expect(pivot.getFields()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'regionId', field: 'region', label: 'Region' }),
        expect.objectContaining({ id: 'amount', field: 'amount', label: 'Amount', type: 'number' }),
      ])
    );
    bundle.slickGrid!.setSortColumns([{ columnId: 'regionId', sortAsc: true }]);
    await Promise.resolve();
    expect(bundle.slickGrid?.getData()).toBe(pivot.rowModel);
    const picker = bundle.extensionService.getExtensionInstanceByName('columnPicker');
    const menu = bundle.extensionService.getExtensionInstanceByName('gridMenu');
    expect(picker.columns.map((column) => column.id)).toEqual(bundle.slickGrid!.getColumns().map((column) => column.id));
    expect(menu.columns.map((column) => column.id)).toEqual(bundle.slickGrid!.getColumns().map((column) => column.id));
    const valueColumn = bundle.slickGrid!.getColumns()[1];
    const sourceSort = vi.spyOn(bundle.dataView!, 'sort');
    bundle.slickGrid!.onSort.notify({ columnId: valueColumn.id, sortCol: valueColumn, sortAsc: false, multiColumnSort: false, grid: bundle.slickGrid! });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(sourceSort).not.toHaveBeenCalled();
    expect(pivot.getSpec().sort?.some((sort) => sort.direction === 'desc')).toBe(true);
    bundle.extensionService.getExtensionInstanceByName('headerMenu').hideColumn(valueColumn);
    expect(menu.columns.find((column) => column.id === valueColumn.id)?.hidden).toBe(true);
    bundle.slickGrid!.updateColumnById(valueColumn.id, { hidden: false });
    bundle.slickGrid!.updateColumns();
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(bundle.slickGrid?.getPreHeaderPanel()?.querySelector('.slick-pivot-header-caption')).not.toBeNull();
    await pivot.setPivotMode(false);
    expect(bundle.slickGrid?.getData()).toBe(bundle.dataView);
    expect(picker.columns.map((column) => column.id)).toEqual(['regionId', 'amount']);
    expect(menu.columns.map((column) => column.id)).toEqual(['regionId', 'amount']);
    await pivot.refresh();
    bundle.slickGrid!.setColumns([{ id: 'amount', field: 'amount', name: 'Amount' }]);
    await pivot.togglePivotMode();
    expect(bundle.slickGrid?.getData()).toBe(pivot.rowModel);
    expect(pivot.getSpec().rows).toEqual([]);
    bundle.dispose();
  });
});
