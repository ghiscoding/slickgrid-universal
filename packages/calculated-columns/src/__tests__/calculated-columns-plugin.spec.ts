import {
  Aggregators,
  createExportCellReader,
  Editors,
  FilterService,
  SlickCellExternalCopyManager,
  SlickDataView,
  SlickEvent,
  SortService,
  type Aggregator,
  type Column,
  type ContainerService,
  type ExcelExportStartContext,
  type GridMenuItem,
  type GridOption,
  type MenuCommandItem,
  type MenuDivider,
  type OnBeforeEditCellEventArgs,
  type OnCellChangeEventArgs,
  type SlickGrid,
} from '@slickgrid-universal/common';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { CalculatedColumnsPlugin, type CalculatedColumnDefinition, type CalculatedColumnsPluginOptions } from '../index.js';

type TestColumn = Column & CalculatedColumnDefinition;

function findMenuCommand(items: Array<GridMenuItem | MenuCommandItem | MenuDivider>, command: string): GridMenuItem | MenuCommandItem | undefined {
  for (const item of items) {
    if (item === 'divider' || item.divider) {
      continue;
    }
    if (item.command === command) {
      return item;
    }
    const nestedCommand = item.commandItems && findMenuCommand(item.commandItems, command);
    if (nestedCommand) {
      return nestedCommand;
    }
  }
  return undefined;
}

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
});

afterAll(() => {
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'close');
});

function setup(options: GridOption = {}, extension = false, dataView?: SlickDataView, pluginOptions: CalculatedColumnsPluginOptions = {}) {
  let columns: TestColumn[] = [
    { id: 'cost', field: 'cost', name: 'Cost' },
    { id: 'profit', field: 'profit', name: 'Profit', calculatedExpression: '[cost] * 2', calculatedType: 'currency' },
    { id: 'margin', field: 'margin', name: 'Margin', calculatedExpression: '[profit] / 100', calculatedType: 'percentage' },
  ];
  const container = document.createElement('div');
  const editorLock = { commitCurrentEdit: vi.fn(() => true) };
  const onBeforeSetColumns = new SlickEvent<{ newColumns: Column[] }>();
  const onHeaderCellRendered = new SlickEvent<{ column: Column; node: HTMLElement }>();
  const onBeforeEditCell = new SlickEvent<OnBeforeEditCellEventArgs>();
  const onCellChange = new SlickEvent<OnCellChangeEventArgs>();
  const updateCell = vi.fn<SlickGrid['updateCell']>();
  const setColumns = vi.fn((next: TestColumn[]) => {
    onBeforeSetColumns.notify({ newColumns: next });
    columns = next;
  });
  const grid = {
    getOptions: () => options,
    getColumns: () => columns,
    getContainerNode: () => container,
    getData: () => dataView,
    hasDataView: () => !!dataView,
    getEditorLock: () => editorLock,
    onBeforeSetColumns,
    onHeaderCellRendered,
    onBeforeEditCell,
    onCellChange,
    setColumns,
    updateCell,
  } as unknown as SlickGrid;
  const renderColumnHeaders = vi.fn(setColumns);
  const serviceContainer = { get: () => ({ renderColumnHeaders }) } as unknown as ContainerService;
  const plugin = new CalculatedColumnsPlugin(pluginOptions);
  const run = (id: string, command: string) => {
    const column = columns.find((entry) => entry.id === id)!;
    const item = findMenuCommand(column.header!.menu!.commandListBuilder!([]), command)! as unknown as MenuCommandItem;
    item.action!(new Event('click'), { grid, column, item, command });
  };
  const start = () => plugin.init(grid, extension ? serviceContainer : undefined);
  return { plugin, start, grid, options, setColumns, editorLock, onHeaderCellRendered, container, run, renderColumnHeaders, updateCell };
}

afterEach(() => {
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe('CalculatedColumnsPlugin', () => {
  it('opts in to worksheet formulas, using the exported column order and grouping offset', () => {
    const { plugin, grid, start } = setup();
    start();
    const [cost, profit, margin] = grid.getColumns();
    const context = {
      columns: [margin, cost, profit],
      dataStartRow: 4,
      hasGroupedItems: true,
      getColumnName: (index: number) => ' ABCD'[index],
    } as ExcelExportStartContext;
    const cell = { worksheetRow: 6, value: 50 };
    plugin.onExcelExportStart(context);
    expect(plugin.getExcelExportCellValue({}, profit, 1, cell)).toBeUndefined();

    plugin.onExcelExportStart({ ...context, options: { exportFxAsFormula: true } });
    expect(plugin.getExcelExportCellValue({}, profit, 1, cell)).toEqual({ value: 'C6 * 2', metadata: { type: 'formula' } });
    expect(plugin.getExcelExportCellValue({}, margin, 2, { ...cell, worksheetRow: 7 })?.value).toBe('D7 / 100');
    expect(plugin.getExcelExportCellValue({}, profit, 1, { ...cell, spannedColumns: new Set([String(cost.id)]) })).toBeUndefined();
    expect(plugin.getExcelExportCellValue({}, profit, 1, { ...cell, spannedColumns: new Set([String(margin.id)]) })?.value).toBe('C6 * 2');
    expect(plugin.getExcelExportCellValue({}, profit, 1, { ...cell, value: '#REF!' })).toBeUndefined();
    expect(plugin.getExcelExportCellValue({}, profit, 1)).toBeUndefined();
    plugin.onExcelExportEnd();
    expect(plugin.getExcelExportCellValue({}, profit, 1, cell)).toBeUndefined();
    profit.excelExportOptions = { exportFxAsFormula: true };
    margin.excelExportOptions = { exportFxAsFormula: false };
    plugin.onExcelExportStart(context);
    expect(plugin.getExcelExportCellValue({}, profit, 1, cell)?.value).toBe('C6 * 2');
    expect(plugin.getExcelExportCellValue({}, margin, 1, cell)).toBeUndefined();
    plugin.onExcelExportStart({ ...context, options: { exportFxAsFormula: true } });
    expect(plugin.getExcelExportCellValue({}, margin, 1, cell)).toBeUndefined();
    plugin.dispose();
  });

  it('translates calculated-column dialog labels and syntax errors with English fallbacks', () => {
    vi.spyOn(Element.prototype, 'innerHTML', 'set').mockImplementation(() => {
      throw new TypeError('HTML string assignment is blocked');
    });
    const { plugin, grid, run } = setup();
    const translations: Record<string, string> = {
      CALCULATED_COLUMN_ADD_TITLE: 'Colonne calculée',
      CALCULATED_COLUMN_TITLE: 'Titre',
      CALCULATED_COLUMN_INVALID_EXPRESSION: 'Syntaxe invalide',
    };
    const container = {
      get: (name: string) => (name === 'TranslaterService' ? { translate: (key: string) => translations[key] ?? key } : { renderColumnHeaders: vi.fn() }),
    } as unknown as ContainerService;
    plugin.init(grid, container);
    run('cost', 'add-calculated-column');
    const dialog = document.querySelector<HTMLDialogElement>('.slick-calculated-column-dialog')!;
    expect(dialog.querySelector('h4')?.textContent).toBe('Colonne calculée');
    expect(dialog.querySelector('label')?.textContent).toBe('Titre');
    expect(dialog.querySelector('[data-expression-picker="columns"] summary')?.textContent).toBe('Columns');
    const expression = dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    expect(expression.getAttribute('aria-controls')).toBe(dialog.querySelector('[data-expression-autocomplete]')?.id);
    expect(expression.getAttribute('aria-describedby')).toBe(dialog.querySelector('[data-expression-error]')?.id);

    dialog.querySelector<HTMLInputElement>('[name="columnName"]')!.value = 'Invalid Formula';
    expression.value = '[';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(dialog.querySelector('[data-expression-error]')?.textContent).toBe('Syntaxe invalide');
    plugin.dispose();
  });

  it('translates dynamically built Header Menu commands with the translation namespace', () => {
    const locales = { TEXT_CALCULATED_COLUMN_ADD: 'Ajouter' } as unknown as NonNullable<GridOption['locales']>;
    const { plugin, grid } = setup({
      enableTranslate: true,
      locales,
      translationNamespace: 'Grid',
      translationNamespaceSeparator: ':',
    });
    const translations: Record<string, string> = {
      'Grid:CALCULATED_COLUMNS': 'Colonnes calculees',
      'Grid:CALCULATED_COLUMN_EDIT': 'Modifier',
      'Grid:CALCULATED_COLUMN_REMOVE': 'Supprimer',
    };
    const container = {
      get: (name: string) => (name === 'TranslaterService' ? { translate: (key: string) => translations[key] ?? key } : { renderColumnHeaders: vi.fn() }),
    } as unknown as ContainerService;
    plugin.init(grid, container);

    const menuItems = grid.getColumns()[0].header?.menu?.commandListBuilder?.([]) ?? [];
    const calculatedMenu = menuItems.find((item) => item !== 'divider' && item.command === 'calculated-columns') as MenuCommandItem;

    expect(calculatedMenu.title).toBe('Colonnes calculees');
    expect(calculatedMenu.commandItems?.map((item) => (item === 'divider' ? item : item.title))).toEqual(['Ajouter', 'Modifier', 'Supprimer']);
    plugin.dispose();
  });

  it('opens add and edit dialogs through the public API and inserts an added column after its source', () => {
    const { plugin, start, grid, setColumns } = setup();
    start();

    plugin.openCalculatedColumnDialog('profit');
    const dialog = document.querySelector<HTMLDialogElement>('.slick-calculated-column-dialog')!;
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector<HTMLInputElement>('[name="columnName"]')?.value).toBe('Profit');
    dialog.close();

    plugin.openCalculatedColumnDialog('cost');
    expect(dialog.open).toBe(false);
    plugin.openAddCalculatedColumnDialog('missing');
    expect(dialog.open).toBe(false);

    plugin.openAddCalculatedColumnDialog('cost');
    expect(dialog.open).toBe(true);
    dialog.querySelector<HTMLInputElement>('[name="columnName"]')!.value = 'Estimate';
    dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!.value = '[cost] * 3';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    const updatedColumns = setColumns.mock.calls.at(-1)?.[0];
    expect(updatedColumns?.map(({ id }) => id)).toEqual(['cost', 'calculated-1', 'profit', 'margin']);
    expect(dialog.open).toBe(false);
    expect(grid.getColumns()).toBe(updatedColumns);
    plugin.removeCalculatedColumn('cost');
    expect(grid.getColumns()).toBe(updatedColumns);
    plugin.removeCalculatedColumn('calculated-1');
    expect(setColumns.mock.calls.at(-1)?.[0].map(({ id }) => id)).toEqual(['cost', 'profit', 'margin']);
    plugin.dispose();
  });

  it('preserves runtime calculated columns across wrapper column rebinding and keeps edits and removals in sync', () => {
    const { plugin, start, grid, setColumns, options } = setup();
    start();
    const wrapperColumns = grid.getColumns().map((column) => ({ ...column }));
    plugin.openAddCalculatedColumnDialog('cost');

    const dialog = document.querySelector<HTMLDialogElement>('.slick-calculated-column-dialog')!;
    dialog.querySelector<HTMLInputElement>('[name="columnName"]')!.value = 'Estimate';
    dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!.value = '[cost] * 3';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    setColumns([...wrapperColumns] as TestColumn[]);
    expect(grid.getColumns().map(({ id }) => id)).toEqual(['cost', 'profit', 'margin', 'calculated-1']);
    expect(options.dataItemColumnValueExtractor?.({ id: 1, cost: 5 }, grid.getColumns()[3])).toBe(15);

    plugin.openCalculatedColumnDialog('calculated-1');
    dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!.value = '[cost] * 4';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    setColumns([...wrapperColumns] as TestColumn[]);
    expect(options.dataItemColumnValueExtractor?.({ id: 1, cost: 5 }, grid.getColumns()[3])).toBe(20);

    plugin.removeCalculatedColumn('calculated-1');
    setColumns([...wrapperColumns] as TestColumn[]);
    expect(grid.getColumns().map(({ id }) => id)).toEqual(['cost', 'profit', 'margin']);
    plugin.dispose();
  });

  it('filters restricted references from the picker and rejects manually entered references', () => {
    const { grid } = setup();
    const isColumnReferenceable = vi.fn(({ column }: { column: Column }) => column.id !== 'cost');
    const plugin = new CalculatedColumnsPlugin({ isColumnReferenceable });
    plugin.init(grid);
    plugin.openAddCalculatedColumnDialog();

    const dialog = document.querySelector<HTMLDialogElement>('.slick-calculated-column-dialog')!;
    const columnPicker = dialog.querySelector('[data-expression-picker="columns"] .slick-calculated-column-options')!;
    expect([...columnPicker.querySelectorAll('button')].map((button) => button.textContent)).toEqual(['Profit', 'Margin']);

    const expression = dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    expression.value = '[';
    expression.setSelectionRange(1, 1);
    expression.dispatchEvent(new Event('input', { bubbles: true }));
    expect([...dialog.querySelectorAll('[data-expression-autocomplete] [role="option"]')].map((option) => option.textContent)).toEqual(['Margin', 'Profit']);

    dialog.querySelector<HTMLInputElement>('[name="columnName"]')!.value = 'Estimate';
    expression.value = '[cost] + 1';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector('[data-expression-error]')?.textContent).toBe('This expression references a column that is not allowed.');
    expect(isColumnReferenceable).toHaveBeenCalledWith({ column: grid.getColumns()[0], calculatedColumn: undefined, grid });

    expression.value = '[profit] + [missing] + IF(TRUE, 0, "[cost]")';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(dialog.open).toBe(false);
    expect((grid.getColumns().at(-1) as TestColumn | undefined)?.calculatedExpression).toBe('[profit] + [missing] + IF(TRUE, 0, "[cost]")');
    plugin.dispose();
  });

  it('serializes calculated definitions and restores them from preset extensions', () => {
    const { plugin, start } = setup();
    start();
    expect(plugin.getGridState()).toMatchObject([
      { id: 'profit', calculatedExpression: '[cost] * 2', calculatedType: 'currency' },
      { id: 'margin', calculatedExpression: '[profit] / 100', calculatedType: 'percentage' },
    ]);
    plugin.openCalculatedColumnDialog('profit');
    const dialog = document.querySelector<HTMLDialogElement>('.slick-calculated-column-dialog')!;
    dialog.querySelector<HTMLInputElement>('[name="columnName"]')!.value = '<b>Profit</b>';
    dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!.value = '[cost] * 4';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    const savedState = plugin.getGridState();
    expect(savedState.find(({ id }) => id === 'profit')?.name).toBe('<b>Profit</b>');
    plugin.dispose();

    const columns = [
      { id: 'cost', field: 'cost', name: 'Cost' },
      { id: 'profit', field: 'profit', name: 'Old Profit', calculatedExpression: '[cost] * 2' },
    ] as Column[];
    const restoredPlugin = new CalculatedColumnsPlugin();
    restoredPlugin.create(columns, {
      presets: {
        extensions: {
          CalculatedColumnsPlugin: savedState,
        },
      },
    });
    expect(columns.map(({ id }) => id)).toEqual(['cost', 'profit', 'margin']);
    expect((columns[1] as TestColumn).calculatedExpression).toBe('[cost] * 4');
    expect((columns[1].name as HTMLElement).textContent).toBe('<b>Profit</b>');
    expect((columns[1].name as HTMLElement).querySelector('b')).toBeNull();
    expect((columns[1].name as HTMLElement).innerHTML).toBe('&lt;b&gt;Profit&lt;/b&gt;');
    restoredPlugin.create(columns, { presets: {} });
    expect(columns).toHaveLength(3);
  });

  it('uses the saved column ID as the restored label when no name is available', () => {
    const columns: Column[] = [{ id: 'cost', field: 'cost', name: 'Cost' }];
    const savedDefinitions: Array<Column & CalculatedColumnDefinition> = [{ id: 'calculated-7', field: 'calculated-7', calculatedExpression: '[cost] * 2' }];
    const plugin = new CalculatedColumnsPlugin();

    plugin.create(columns, {
      presets: {
        extensions: {
          CalculatedColumnsPlugin: savedDefinitions,
        },
      },
    });

    const restoredColumn = columns.find(({ id }) => id === 'calculated-7')!;
    expect(restoredColumn.name).toBeInstanceOf(HTMLElement);
    expect((restoredColumn.name as HTMLElement).textContent).toBe('calculated-7');
  });

  it('does not reuse generated IDs reserved by existing or newly entered references', () => {
    const { plugin, start, grid, options } = setup({
      presets: {
        extensions: {
          CalculatedColumnsPlugin: [
            { id: 'calculated-1', field: 'calculated-1', name: 'Stored One', calculatedExpression: '[cost] * 2' },
            { id: 'calculated-3', field: 'calculated-3', name: 'Stored Three', calculatedExpression: '[calculated-2] + 1' },
          ],
        },
      },
    });
    start();
    const dependent = grid.getColumns().find(({ id }) => id === 'calculated-3')!;
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, dependent)).toBe('#REF!');

    plugin.openAddCalculatedColumnDialog();
    const dialog = document.querySelector<HTMLDialogElement>('.slick-calculated-column-dialog')!;
    dialog.querySelector<HTMLInputElement>('[name="columnName"]')!.value = 'Reserved Four';
    dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!.value = '[cost] * [calculated-4]';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    const added = grid.getColumns().at(-1)!;
    expect(added.id).toBe('calculated-5');
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, dependent)).toBe('#REF!');
    plugin.dispose();
  });

  it('returns empty state before initialization and supports a FormulaService without custom functions', () => {
    const plugin = new CalculatedColumnsPlugin();
    expect(plugin.getGridState()).toEqual([]);

    const formulaService = {
      pluginName: 'FormulaService' as const,
      getEvaluatedCellValue: vi.fn((_rowId, _columnId, value) => value),
    };
    const container = {
      get: (key: string) => (key === 'SharedService' ? { externalRegisteredResources: [formulaService] } : undefined),
    } as unknown as ContainerService;
    const { grid, options } = setup();
    plugin.init(grid, container);
    expect(options.dataItemColumnValueExtractor?.({ id: 1, cost: 5 }, grid.getColumns()[1])).toBe(10);
    plugin.dispose();
  });

  it('restores preset calculated definitions during plugin initialization', () => {
    const { start, grid, setColumns } = setup({
      presets: {
        extensions: {
          CalculatedColumnsPlugin: [
            { id: 'profit', field: 'profit', name: 'Restored Profit', calculatedExpression: '[cost] * 4' },
            { id: 'bonus', field: 'bonus', name: 'Bonus', calculatedExpression: '[profit] / 10' },
          ],
        },
      },
    });

    start();

    expect(setColumns).toHaveBeenCalledTimes(1);
    expect(grid.getColumns().map(({ id }) => id)).toEqual(['cost', 'profit', 'margin', 'bonus']);
    expect((grid.getColumns().find(({ id }) => id === 'profit') as TestColumn).calculatedExpression).toBe('[cost] * 4');
    expect((grid.getColumns().find(({ id }) => id === 'bonus') as TestColumn).calculatedExpression).toBe('[profit] / 10');
  });

  it('isolates dialogs and calculated values across simultaneous grid instances', () => {
    const first = setup();
    const second = setup();
    first.start();
    second.start();

    first.run('cost', 'add-calculated-column');
    second.run('cost', 'add-calculated-column');
    const dialogs = [...document.querySelectorAll<HTMLDialogElement>('.slick-calculated-column-dialog')];
    expect(dialogs).toHaveLength(2);
    const ids = dialogs.flatMap((dialog) => [...dialog.querySelectorAll<HTMLElement>('[id]')].map(({ id }) => id));
    expect(new Set(ids).size).toBe(ids.length);

    const firstDialog = dialogs[0]!;
    const secondDialog = dialogs[1]!;
    const firstName = firstDialog.querySelector<HTMLInputElement>('[name="columnName"]')!;
    const firstExpression = firstDialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    firstName.value = 'First Adjustment';
    firstExpression.value = '[cost] + 1';
    firstDialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    expect(first.grid.getColumns()).toHaveLength(4);
    expect(second.grid.getColumns()).toHaveLength(3);
    expect(first.options.dataItemColumnValueExtractor?.({ cost: 5 }, first.grid.getColumns()[3])).toBe(6);
    expect(second.options.dataItemColumnValueExtractor?.({ cost: 5 }, second.grid.getColumns()[1])).toBe(10);

    first.plugin.dispose();
    expect(firstDialog.isConnected).toBe(false);
    expect(secondDialog.isConnected).toBe(true);
    expect(secondDialog.open).toBe(true);

    const secondName = secondDialog.querySelector<HTMLInputElement>('[name="columnName"]')!;
    const secondExpression = secondDialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    secondName.value = 'Second Adjustment';
    secondExpression.value = '[cost] + 2';
    secondDialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(second.grid.getColumns()).toHaveLength(4);
    expect(second.options.dataItemColumnValueExtractor?.({ cost: 5 }, second.grid.getColumns()[3])).toBe(7);
    second.plugin.dispose();
    expect(document.querySelector('.slick-calculated-column-dialog')).toBeNull();
  });

  it('updates replaced column definitions and immediately releases removed column state', () => {
    const { plugin, start, grid, options, setColumns } = setup();
    const [cost, originalProfit, margin] = grid.getColumns() as TestColumn[];
    start();
    const wrappedOriginalProfitBuilder = originalProfit.header?.menu?.commandListBuilder;
    expect(wrappedOriginalProfitBuilder).toBeDefined();
    const replacementProfit: TestColumn = {
      id: 'profit-v2',
      field: 'profit-v2',
      name: 'Profit v2',
      calculatedExpression: '[cost] * 3',
      calculatedType: 'currency',
    };

    setColumns([cost, replacementProfit, margin]);

    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, replacementProfit)).toBe(15);
    expect(replacementProfit.denyPaste).toBe(true);
    expect(replacementProfit.valueGetter).toBe(options.dataItemColumnValueExtractor);
    expect(originalProfit.denyPaste).toBeUndefined();
    expect(originalProfit.valueGetter).toBeUndefined();
    expect(originalProfit.formatter).toBeUndefined();
    expect(originalProfit.header?.menu?.commandListBuilder).toBeUndefined();
    expect((plugin as any)._wrappedColumnMenus.has(originalProfit)).toBe(false);

    plugin.dispose();

    expect(originalProfit.header?.menu?.commandListBuilder).toBeUndefined();
    expect(replacementProfit.header?.menu?.commandListBuilder).toBeUndefined();
    expect(wrappedOriginalProfitBuilder).not.toBe(originalProfit.header?.menu?.commandListBuilder);
  });

  it('invalidates memoized values when a source cell changes', () => {
    const { plugin, grid, options } = setup();
    const double = vi.fn((value: number) => Number(value) * 2);
    const formulaService = {
      pluginName: 'FormulaService' as const,
      getEvaluatedCellValue: (_rowId: number | string, _columnId: number | string, value: unknown) => value,
      getCustomFunction: () => double,
    };
    const container = {
      get: (name: string) => (name === 'SharedService' ? { externalRegisteredResources: [formulaService] } : { renderColumnHeaders: vi.fn() }),
    } as unknown as ContainerService;
    (grid.getColumns()[1] as TestColumn).calculatedExpression = 'DOUBLE([cost])';
    plugin.init(grid, container);
    const item = { cost: 5 };
    const profit = grid.getColumns().find(({ id }) => id === 'profit')!;

    expect(options.dataItemColumnValueExtractor?.(item, profit)).toBe(10);
    expect(options.dataItemColumnValueExtractor?.(item, profit)).toBe(10);
    expect(double).toHaveBeenCalledOnce();

    item.cost = 8;
    grid.onCellChange.notify({ grid, row: 0, cell: 0, item, column: grid.getColumns()[0] });
    expect(options.dataItemColumnValueExtractor?.(item, profit)).toBe(16);
    expect(double).toHaveBeenCalledTimes(2);
  });

  it('clears custom-function values with external state changes on demand', () => {
    const { plugin, grid, options } = setup();
    let rate = 0.1;
    const taxRate = () => rate;
    const formulaService = {
      pluginName: 'FormulaService' as const,
      getEvaluatedCellValue: (_rowId: number | string, _columnId: number | string, value: unknown) => value,
      getCustomFunction: (name: string) => (name === 'TAX_RATE' ? taxRate : undefined),
    };
    const container = {
      get: (name: string) => (name === 'SharedService' ? { externalRegisteredResources: [formulaService] } : undefined),
    } as unknown as ContainerService;
    (grid.getColumns()[1] as TestColumn).calculatedExpression = '[cost] * TAX_RATE()';

    plugin.clearCache();
    plugin.init(grid, container);
    const item = { cost: 100 };
    const profit = grid.getColumns()[1];
    expect(options.dataItemColumnValueExtractor?.(item, profit)).toBe(10);
    rate = 0.2;
    expect(options.dataItemColumnValueExtractor?.(item, profit)).toBe(10);
    plugin.clearCache();
    expect(options.dataItemColumnValueExtractor?.(item, profit)).toBe(20);
    plugin.dispose();
  });

  it('uses Formula Editor values and custom functions in calculated expressions', () => {
    const getEvaluatedCellValue = vi.fn((_rowId: number | string, _columnId: number | string, value: unknown) => (value === '=DOUBLE(3)' ? 7 : value));
    let double: ((value: unknown) => number) | undefined = (value: unknown) => Number(value) * 2;
    let customFunctionVersion = 1;
    const getCustomFunction = vi.fn((functionName: string) => (functionName === 'DOUBLE' ? double : undefined));
    const getCustomFunctionVersion = vi.fn(() => customFunctionVersion);
    const formulaService = { pluginName: 'FormulaService' as const, getEvaluatedCellValue, getCustomFunction, getCustomFunctionVersion };
    const sharedService = { externalRegisteredResources: [null, { pluginName: 'OtherResource' }, formulaService] };
    const { plugin, grid, options, setColumns } = setup();
    const [cost, profit, margin] = grid.getColumns() as TestColumn[];
    const formula = { id: 'formula', field: 'formula' } as Column;
    profit.calculatedExpression = 'DOUBLE([formula]) + [cost]';
    setColumns([cost, formula, profit, margin]);
    const serviceContainer = {
      get: (key: string) => (key === 'SharedService' ? sharedService : { renderColumnHeaders: vi.fn() }),
    } as unknown as ContainerService;

    plugin.init(grid, serviceContainer);

    const row = { id: 'row-1', formula: '=DOUBLE(3)', cost: 5 };
    expect(options.dataItemColumnValueExtractor?.(row, cost)).toBe(5);
    expect(options.dataItemColumnValueExtractor?.(row, formula)).toBe('=DOUBLE(3)');
    expect(getEvaluatedCellValue).not.toHaveBeenCalled();
    expect(options.dataItemColumnValueExtractor?.(row, profit)).toBe(19);
    expect(options.dataItemColumnValueExtractor?.(row, profit)).toBe(19);
    expect(getCustomFunctionVersion).toHaveBeenCalled();
    double = (value: unknown) => Number(value) * 3;
    customFunctionVersion++;
    expect(options.dataItemColumnValueExtractor?.(row, profit)).toBe(26);
    double = undefined;
    customFunctionVersion++;
    expect(options.dataItemColumnValueExtractor?.(row, profit)).toBe('#NAME?');
    expect(getEvaluatedCellValue).toHaveBeenCalledWith('row-1', 'formula', '=DOUBLE(3)', '=DOUBLE(3)');
    expect(getCustomFunction).toHaveBeenCalledWith('DOUBLE');
    plugin.dispose();
  });

  it('only reads row identity for calculated dependencies when FormulaService is present', () => {
    const extractor = vi.fn((row, column) => row[column.field] + 1);
    const { plugin, start, grid, options } = setup({ dataItemColumnValueExtractor: extractor });
    start();
    const get = vi.fn((target, key) => Reflect.get(target, key));
    const row = new Proxy({ id: 'r1', cost: 5 }, { get });
    expect(options.dataItemColumnValueExtractor?.(row, grid.getColumns()[1])).toBe(12);
    expect(options.dataItemColumnValueExtractor?.(row, grid.getColumns()[1])).toBe(12);
    expect(get.mock.calls.map(([, key]) => key)).not.toContain('id');
    plugin.dispose();

    const evaluated = vi.fn((_rowId, _columnId, value) => value * 2);
    const next = setup({ dataItemColumnValueExtractor: extractor });
    next.plugin.init(next.grid, {
      get: (key: string) =>
        key === 'SharedService' ? { externalRegisteredResources: [{ pluginName: 'FormulaService', getEvaluatedCellValue: evaluated }] } : undefined,
    } as unknown as ContainerService);
    expect(next.options.dataItemColumnValueExtractor?.(row, next.grid.getColumns()[1])).toBe(24);
    expect(evaluated).toHaveBeenCalledWith('r1', 'cost', 6, 6);
    expect(next.options.dataItemColumnValueExtractor?.({ cost: 5 }, next.grid.getColumns()[1])).toBe(12);
    next.plugin.dispose();
  });

  it('reads inherited source values without FormulaService lookup on ordinary columns', () => {
    class Row {
      id = 1;
      cost = 5;
    }
    const row = new Row();
    Object.defineProperty(Row.prototype, 'cost', { configurable: true, get: () => 7 });
    Reflect.deleteProperty(row, 'cost');
    const getEvaluatedCellValue = vi.fn((_rowId, _columnId, value) => value);
    const formulaService = { pluginName: 'FormulaService' as const, getEvaluatedCellValue };
    const { plugin, grid, options } = setup();
    const container = {
      get: (key: string) => (key === 'SharedService' ? { externalRegisteredResources: [formulaService] } : undefined),
    } as unknown as ContainerService;
    plugin.init(grid, container);

    expect(options.dataItemColumnValueExtractor?.(row, grid.getColumns()[0])).toBe(7);
    expect(getEvaluatedCellValue).not.toHaveBeenCalled();
    expect(options.dataItemColumnValueExtractor?.(row, grid.getColumns()[1])).toBe(14);
    expect(getEvaluatedCellValue).toHaveBeenCalledTimes(1);
    plugin.dispose();
  });

  it('exports fresh calculated values as raw numbers or formatted text', () => {
    const { plugin, start, grid } = setup();
    start();
    const [, profit, margin] = grid.getColumns();
    const item = { cost: 5 };
    const readProfit = createExportCellReader(profit, grid);
    const readMargin = createExportCellReader(margin, grid, { exportWithFormatter: true });
    expect(readProfit(0, 1, item)).toBe(10);
    expect(readMargin(0, 2, item)).toBe('10%');
    item.cost = 0;
    expect(readProfit(0, 1, item)).toBe(0);
    expect(readMargin(0, 2, item)).toBe('0%');
    expect(item).toEqual({ cost: 0 });
    plugin.dispose();
  });

  it('uses calculated column locale and currency options for formatting', () => {
    const { plugin, start, grid } = setup();
    const [, profit, margin] = grid.getColumns() as TestColumn[];
    profit.calculatedLocale = 'de-DE';
    profit.calculatedCurrency = 'EUR';
    margin.calculatedLocale = 'fr-FR';
    start();

    expect(profit.formatter?.(0, 0, 1234.5, profit, {}, grid)).toBe(new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(1234.5));
    expect(margin.formatter?.(0, 0, 0.25, margin, {}, grid)).toBe(new Intl.NumberFormat('fr-FR', { style: 'percent', maximumFractionDigits: 1 }).format(0.25));

    plugin.dispose();
  });

  it('regroups and recomputes totals after source changes or formula edits without writing calculated fields', async () => {
    const dataView = new SlickDataView();
    const { plugin, start, grid, run } = setup({}, false, dataView);
    const rows = [
      { id: 1, cost: 5 },
      { id: 2, cost: 5 },
    ];
    const refresh = vi.spyOn(dataView, 'refresh');
    dataView.setGrid(grid);
    dataView.setItems(rows);
    start();
    const aggregator = plugin.createGroupingAggregator(new Aggregators.Sum('margin'));
    dataView.setGrouping({ getter: 'profit', aggregators: [aggregator] });
    expect(aggregator.field).toBe('margin');
    expect(aggregator.type).toBe('sum');
    expect(aggregator.isInitialized).toBe(true);
    const groups = () => dataView.getGroups().map(({ value, totals }) => [value, (totals as unknown as { sum: { margin: number } }).sum.margin]);
    expect(groups()).toEqual([[10, 0.2]]);

    refresh.mockClear();
    rows[0].cost = 10;
    const notifyChange = (row: number) => grid.onCellChange.notify({ grid, row, cell: 0, item: rows[row], column: grid.getColumns()[0] });
    notifyChange(0);
    notifyChange(1);
    expect(refresh).not.toHaveBeenCalled();
    await Promise.resolve();
    expect(refresh).toHaveBeenCalledOnce();
    expect(groups()).toEqual([
      [10, 0.1],
      [20, 0.2],
    ]);

    run('profit', 'edit-calculated-column');
    const dialog = document.querySelector('dialog')!;
    dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!.value = '[cost] * 4';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await Promise.resolve();
    expect(groups()).toEqual([
      [20, 0.2],
      [40, 0.4],
    ]);
    expect(rows).toEqual([
      { id: 1, cost: 10 },
      { id: 2, cost: 5 },
    ]);

    refresh.mockClear();
    notifyChange(0);
    plugin.dispose();
    await Promise.resolve();
    expect(refresh).not.toHaveBeenCalled();
    dataView.destroy();
  });

  it('uses the prepared column map during aggregation after column replacement', () => {
    const { plugin, start, grid, setColumns } = setup();
    const accumulate = vi.fn();
    const sourceAggregator: Aggregator = { field: 'margin', type: 'sum', init: vi.fn(), accumulate, storeResult: vi.fn() };
    const aggregator = plugin.createGroupingAggregator(sourceAggregator, 'margin');
    expect(plugin.createAggregator(sourceAggregator, 'margin')).not.toBe(aggregator);
    start();
    const getColumns = vi.spyOn(grid, 'getColumns');
    aggregator.accumulate!({ cost: 5 });
    expect(accumulate).toHaveBeenCalledWith(expect.objectContaining({ margin: 0.1 }), undefined);
    expect(getColumns).not.toHaveBeenCalled();

    const replacement = { ...grid.getColumns()[2], field: 'marginAlias', calculatedExpression: '[profit] / 50' } as TestColumn;
    setColumns([grid.getColumns()[0], grid.getColumns()[1], replacement]);
    aggregate(accumulate);

    function aggregate(spy: typeof accumulate) {
      spy.mockClear();
      getColumns.mockClear();
      aggregator.accumulate!({ cost: 10 });
      expect(spy).toHaveBeenCalledWith(expect.objectContaining({ margin: 0.4 }), undefined);
      expect(getColumns).not.toHaveBeenCalled();
    }
  });

  it('sorts and filters computed values through the local grid services', () => {
    const { plugin, start, grid } = setup();
    const [cost, profit] = grid.getColumns();
    const originalGetter = vi.fn(() => -1);
    profit.valueGetter = originalGetter;
    const sort = new SortService(null!, null!, null!);
    const filter = new FilterService(null!, null!, null!);
    const rows = [{ cost: 50 }, { cost: 2 }, { cost: 5 }];
    start();

    expect(profit.type).toBe('number');
    expect(cost.valueGetter).toBeUndefined();
    const sortColumn = { columnId: profit.id, sortCol: profit, sortAsc: true };
    expect([...rows].sort((a, b) => sort.sortComparers([sortColumn], a, b))).toEqual([rows[1], rows[2], rows[0]]);
    const args = {
      grid,
      dataView: null as unknown as SlickDataView,
      columnFilters: {
        profit: { columnId: 'profit', columnDef: profit, type: 'number' as const, operator: '>' as const, searchTerms: ['8'] },
      },
    };
    expect(rows.filter((item) => filter.customLocalFilter(item, args))).toEqual([rows[0], rows[2]]);

    profit.queryField = 'other.rank';
    const first = { cost: 50, other: { rank: 1 } };
    const second = { cost: 2, other: { rank: 9 } };
    expect(sort.sortComparer(sortColumn, first, second)).toBeLessThan(0);
    expect(filter.customLocalFilter(first, args)).toBe(false);
    expect(filter.customLocalFilter(second, args)).toBe(true);

    plugin.dispose();
    expect(profit.valueGetter).toBe(originalGetter);
    expect(profit.type).toBeUndefined();
    expect(rows.every((item) => !Object.hasOwn(item, 'profit'))).toBe(true);
  });

  it('refreshes calculated cells outside a source-only paste range on paste and undo', () => {
    const { plugin, start, grid, options, updateCell } = setup();
    const item = { cost: 5 };
    const renderedValues = new Map<number, unknown>();
    updateCell.mockImplementation((_row, cell) => {
      renderedValues.set(cell, options.dataItemColumnValueExtractor?.(item, grid.getColumns()[cell]));
    });
    start();

    // The copy buffer emits a cell change with an empty column definition for both paste and undo.
    const notifySourceChange = () => grid.onCellChange.notify({ grid, row: 2, cell: 0, item, column: {} as Column });
    item.cost = 8;
    notifySourceChange();
    expect(updateCell.mock.calls).toEqual([
      [2, 1],
      [2, 2],
    ]);
    expect([...renderedValues.values()]).toEqual([16, 0.16]);

    item.cost = 5;
    notifySourceChange();
    expect([...renderedValues.values()]).toEqual([10, 0.1]);

    plugin.dispose();
    updateCell.mockClear();
    notifySourceChange();
    expect(updateCell).not.toHaveBeenCalled();
  });

  it('suppresses configured editors and paste writes for calculated columns and restores their settings', () => {
    const { plugin, start, grid, setColumns } = setup();
    const [cost, profit, margin] = grid.getColumns() as TestColumn[];
    const editor = { model: Editors.float };
    Object.assign(profit, { editor, editorClass: Editors.float, denyPaste: false });
    margin.denyPaste = true;
    grid.onBeforeEditCell.subscribe(() => true);
    start();

    expect(profit.editor).toBeUndefined();
    expect(profit.editorClass).toBeUndefined();
    expect(profit.denyPaste).toBe(true);
    const item = { cost: 5, profit: 10 };
    const copyManager = new SlickCellExternalCopyManager();
    copyManager.init({
      hasDataView: () => false,
      getPubSubService: () => undefined,
      getContainerNode: () => document.body,
      onKeyDown: new SlickEvent(),
      getSelectionModel: () => ({ onSelectedRangesChanged: new SlickEvent() }),
    } as unknown as SlickGrid);
    copyManager.setDataItemValueForColumn(item, cost, 7);
    copyManager.setDataItemValueForColumn(item, profit, 99);
    copyManager.dispose();
    expect(item).toEqual({ cost: 7, profit: 10 });
    expect(grid.onBeforeEditCell.notify({ grid, item, column: profit }).getReturnValue()).toBe(false);
    expect(grid.onBeforeEditCell.notify({ grid, item, column: cost }).getReturnValue()).toBe(true);

    delete profit.calculatedExpression;
    setColumns([cost, profit, margin]);
    expect(profit.editor).toBe(editor);
    expect(profit.editorClass).toBe(Editors.float);
    expect(profit.denyPaste).toBe(false);
    expect(grid.onBeforeEditCell.notify({ grid, item, column: profit }).getReturnValue()).toBe(true);

    plugin.dispose();
    expect(margin.denyPaste).toBe(true);
    expect(grid.onBeforeEditCell.notify({ grid, item, column: margin }).getReturnValue()).toBe(true);
  });

  it('installs the extractor and composes with existing menu builders without duplicating dividers', () => {
    const custom = { command: 'custom', title: 'Custom' };
    const extractor = vi.fn((row, column) => row[column.field] + 1);
    const globalBuilder = vi.fn((items) => [...items, custom]);
    const { plugin, start, grid, options, setColumns, onHeaderCellRendered, container } = setup({
      dataItemColumnValueExtractor: extractor,
      headerMenu: { commandListBuilder: globalBuilder },
    });
    const [cost, profit, margin] = grid.getColumns();
    const localBuilder = vi.fn((items) => items);
    cost.header = { menu: { commandItems: [custom], commandListBuilder: localBuilder } };
    start();
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, profit)).toBe(12);
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, cost)).toBe(6);
    expect(cost.header.menu?.commandItems).toEqual([custom]);
    const defaults = [{ command: 'pin-column' }, { command: 'separator', divider: true }, { command: 'column-resize-by-content' }];
    const menuItems = (column: Column, items = defaults) => column.header?.menu?.commandListBuilder?.(items) ?? [];
    const ids = (column: Column, items = defaults) => menuItems(column, items).map((item) => (item === 'divider' || item.divider ? 'divider' : item.command));
    expect(ids(cost)).toEqual(['pin-column', 'divider', 'calculated-columns', 'divider', 'column-resize-by-content']);
    expect(ids(profit)).toEqual(['pin-column', 'divider', 'calculated-columns', 'divider', 'column-resize-by-content', 'custom']);
    const calculatedCommands = (column: Column) => findMenuCommand(menuItems(column), 'calculated-columns')!.commandItems!;
    expect(findMenuCommand(menuItems(profit), 'calculated-columns')?.iconCssClass).toBe('slick-calculated-column-menu-icon');
    expect(calculatedCommands(cost).map((item) => (item === 'divider' ? 'divider' : [item.command, item.title, item.disabled]))).toEqual([
      ['add-calculated-column', 'Add', false],
      ['edit-calculated-column', 'Edit', true],
      ['remove-calculated-column', 'Remove', true],
    ]);
    expect(calculatedCommands(profit).map((item) => (item === 'divider' ? 'divider' : [item.command, item.title, item.disabled]))).toEqual([
      ['add-calculated-column', 'Add', false],
      ['edit-calculated-column', 'Edit', false],
      ['remove-calculated-column', 'Remove', false],
    ]);
    expect(localBuilder).toHaveBeenCalledTimes(2);
    expect(globalBuilder).toHaveBeenCalledTimes(3);
    expect(ids(cost, [{ command: 'pin-column' }, { command: 'separator', divider: true }])).toEqual(['pin-column', 'divider', 'calculated-columns', 'divider']);
    const node = document.createElement('div');
    container.appendChild(node);
    onHeaderCellRendered.notify({ node, column: profit });
    expect(node.className).toBe('slick-calculated-column-header');
    const sourceNode = document.createElement('div');
    sourceNode.appendChild(document.createElement('span')).className = 'slick-column-name';
    onHeaderCellRendered.notify({ node: sourceNode, column: cost });
    expect(sourceNode.classList.contains('slick-calculated-column-header')).toBe(false);
    expect(profit.formatter?.(0, 0, 24, profit, {}, grid)).toBe('$24.00');
    expect(profit.formatter?.(0, 0, '#REF!', profit, {}, grid)).toBe('#REF!');
    expect(margin.formatter?.(0, 0, 0.25, margin, {}, grid)).toBe('25%');
    expect(margin.formatter?.(0, 0, '#REF!', margin, {}, grid)).toBe('#REF!');
    setColumns([cost, { ...profit, calculatedExpression: '[cost] * 4' }, margin]);
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, profit)).toBe(24);
    plugin.dispose();
    expect(options.dataItemColumnValueExtractor).toBe(extractor);
    expect(cost.header.menu?.commandListBuilder).toBe(localBuilder);
    expect(grid.getColumns()[1].formatter).toBeUndefined();
    expect(node.className).toBe('');
  });

  it('renders calculated header content inside the label and preserves menu and sort controls', () => {
    const { plugin, start, grid, onHeaderCellRendered, container } = setup();
    const [, profit] = grid.getColumns() as TestColumn[];
    const renderer = vi.fn(({ column }: { column: TestColumn }) => {
      const title = document.createElement('span');
      title.className = 'custom-calculated-title';
      title.textContent = String(column.name);
      return title;
    });
    profit.calculatedHeaderIcon = false;
    profit.calculatedHeaderIconColor = '#f80';
    profit.calculatedHeaderRenderer = renderer;
    start();

    const header = document.createElement('div');
    const label = document.createElement('span');
    label.className = 'slick-column-name';
    label.textContent = 'Original title';
    const sortIndicator = document.createElement('div');
    sortIndicator.className = 'slick-sort-indicator';
    const menuButton = document.createElement('button');
    menuButton.className = 'slick-header-menu-button';
    header.append(label, sortIndicator, menuButton);
    container.appendChild(header);

    onHeaderCellRendered.notify({ node: header, column: profit });

    expect(header.classList.contains('slick-calculated-column-header')).toBe(true);
    expect(header.classList.contains('slick-calculated-column-header-no-icon')).toBe(true);
    expect(label.querySelector('.custom-calculated-title')?.textContent).toBe('Profit');
    expect(label.style.getPropertyValue('--slick-calculated-column-header-icon-color')).toBe('#f80');
    expect(header.children[1]).toBe(sortIndicator);
    expect(header.children[2]).toBe(menuButton);
    expect(renderer).toHaveBeenCalledWith({ column: profit, grid });

    plugin.dispose();
    expect(header.classList.contains('slick-calculated-column-header')).toBe(false);
    expect(header.classList.contains('slick-calculated-column-header-no-icon')).toBe(false);
    expect(label.style.getPropertyValue('--slick-calculated-column-header-icon-color')).toBe('');
  });

  it.each([
    { content: 'Replacement title', expected: 'Replacement title' },
    { content: null, expected: '' },
  ])('renders calculated header callback result $content', ({ content, expected }) => {
    const { plugin, start, grid, onHeaderCellRendered } = setup();
    const [, profit] = grid.getColumns() as TestColumn[];
    profit.calculatedHeaderRenderer = () => content;
    start();

    const header = document.createElement('div');
    const label = document.createElement('span');
    label.className = 'slick-column-name';
    label.textContent = 'Original title';
    header.appendChild(label);
    onHeaderCellRendered.notify({ node: header, column: profit });

    expect(label.textContent).toBe(expected);
    plugin.dispose();
  });

  it('lets the header renderer hide the Fx icon while retaining the current label', () => {
    const { plugin, start, grid, onHeaderCellRendered } = setup();
    const [, profit] = grid.getColumns() as TestColumn[];
    profit.calculatedHeaderRenderer = () => ({ showIcon: false });
    start();

    const header = document.createElement('div');
    const label = document.createElement('span');
    label.className = 'slick-column-name';
    label.textContent = 'Profit';
    header.appendChild(label);
    onHeaderCellRendered.notify({ node: header, column: profit });

    expect(header.classList.contains('slick-calculated-column-header-no-icon')).toBe(true);
    expect(label.textContent).toBe('Profit');
    expect(profit.calculatedHeaderIcon).toBeUndefined();
    plugin.dispose();
  });

  it('renders header content from a renderer result object', () => {
    const { plugin, start, grid, onHeaderCellRendered } = setup();
    const [, profit] = grid.getColumns() as TestColumn[];
    profit.calculatedHeaderRenderer = () => ({ content: 'Rendered Profit' });
    start();

    const header = document.createElement('div');
    const label = document.createElement('span');
    label.className = 'slick-column-name';
    label.textContent = 'Original title';
    header.appendChild(label);
    onHeaderCellRendered.notify({ node: header, column: profit });

    expect(label.textContent).toBe('Rendered Profit');
    plugin.dispose();
  });

  it('opens its own dialog and adds, edits, and removes columns', async () => {
    const { plugin, start, grid, run, renderColumnHeaders, options, editorLock } = setup({ darkMode: true }, true);
    start();
    editorLock.commitCurrentEdit.mockReturnValueOnce(false);
    run('cost', 'add-calculated-column');
    expect(document.querySelector('dialog')).toBeNull();
    run('cost', 'add-calculated-column');
    const dialog = document.querySelector('dialog')!;
    const form = dialog.querySelector('form')!;
    const title = dialog.querySelector<HTMLInputElement>('[name="columnName"]')!;
    const expression = dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    const type = dialog.querySelector<HTMLSelectElement>('[name="columnType"]')!;
    const picker = dialog.querySelector<HTMLDetailsElement>('[data-expression-picker="functions"]')!;
    const save = () => form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(dialog.open).toBe(true);
    await Promise.resolve();
    expect(document.activeElement).toBe(title);
    expect(dialog.classList.contains('slick-dark-mode')).toBe(true);
    picker.open = true;
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    expect(picker.open).toBe(false);
    picker.open = true;
    title.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(picker.open).toBe(false);
    dialog.querySelector<HTMLButtonElement>('[data-close-dialog]')!.click();
    expect(dialog.open).toBe(false);

    run('cost', 'add-calculated-column');
    title.value = '  ';
    expression.value = '[cost]';
    save();
    expect(grid.getColumns()).toHaveLength(3);
    title.value = 'Extra';
    expression.value = '';
    picker.open = true;
    [...picker.querySelectorAll('button')].find((button) => button.textContent === 'SUM')!.click();
    expect(expression.value).toBe('SUM()');
    expect(expression.selectionStart).toBe(4);
    expression.setRangeText('[profit]', expression.selectionStart, expression.selectionEnd, 'end');
    save();
    const added = grid.getColumns().at(-1)!;
    expect(added.id).toBe('calculated-1');
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, added)).toBe(10);
    expect(renderColumnHeaders).toHaveBeenCalledTimes(1);

    run('calculated-1', 'edit-calculated-column');
    expect(title.value).toBe('Extra');
    expect(expression.value).toBe('SUM([profit])');
    type.value = 'text';
    expression.value = '"<b>literal</b>"';
    save();
    const edited = grid.getColumns().at(-1)!;
    const value = options.dataItemColumnValueExtractor?.({ cost: 5 }, edited);
    const formatted = edited.formatter!(0, 0, value, edited, {}, grid) as HTMLElement;
    expect(formatted.textContent).toBe('<b>literal</b>');
    expect(formatted.children).toHaveLength(0);
    expect((edited.formatter!(0, 0, null, edited, {}, grid) as HTMLElement).textContent).toBe('');

    run('calculated-1', 'remove-calculated-column');
    expect(grid.getColumns()).toHaveLength(3);
    expect(renderColumnHeaders).toHaveBeenCalledTimes(3);
    plugin.dispose();
    expect(dialog.isConnected).toBe(false);
  });

  it('rejects invalid expression syntax, reports it accessibly, and accepts a correction', () => {
    const { plugin, start, grid, run, options } = setup({}, true);
    start();
    run('profit', 'edit-calculated-column');
    const dialog = document.querySelector<HTMLDialogElement>('dialog')!;
    const expression = dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    const error = dialog.querySelector<HTMLParagraphElement>('[data-expression-error]')!;
    const submit = () => dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    expression.value = '[cost] +';
    submit();
    expect(dialog.open).toBe(true);
    expect(expression.getAttribute('aria-invalid')).toBe('true');
    expect(error.hidden).toBe(false);
    expect(error.textContent).toBe('Check the expression syntax.');
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, grid.getColumns()[1])).toBe(10);

    expression.value = '[cost][profit]';
    submit();
    expect(dialog.open).toBe(true);
    expect(expression.getAttribute('aria-invalid')).toBe('true');
    expect(error.hidden).toBe(false);

    expression.value = '[cost] * 3';
    expression.dispatchEvent(new Event('input', { bubbles: true }));
    expect(expression.getAttribute('aria-invalid')).toBe('false');
    expect(error.hidden).toBe(true);
    submit();
    expect(dialog.open).toBe(false);
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, grid.getColumns()[1])).toBe(15);
    plugin.dispose();
  });

  it('highlights column references and operators without styling references inside quoted text', () => {
    const { plugin, start, run } = setup({}, true);
    start();
    run('profit', 'edit-calculated-column');
    const dialog = document.querySelector<HTMLDialogElement>('dialog')!;
    const expression = dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    const mirror = dialog.querySelector<HTMLDivElement>('[data-expression-mirror]')!;

    expression.value = '[cost] + "literal [profit]" / 2';
    expression.dispatchEvent(new Event('input', { bubbles: true }));

    expect(mirror.getAttribute('aria-hidden')).toBe('true');
    expect(mirror.textContent).toBe(expression.value);
    expect([...mirror.querySelectorAll('.slick-calculated-column-token-reference')].map((token) => token.textContent)).toEqual(['[cost]']);
    expect([...mirror.querySelectorAll('.slick-calculated-column-token-operator')].map((token) => token.textContent)).toEqual(['+', '/']);

    expression.scrollTop = 12;
    expression.scrollLeft = 6;
    expression.dispatchEvent(new Event('scroll'));
    expect(mirror.scrollTop).toBe(12);
    expect(mirror.scrollLeft).toBe(6);

    (plugin as any)._expressionMirror = undefined;
    expect(() => (plugin as any).renderExpressionMirror()).not.toThrow();
    plugin.dispose();
  });

  it('autocompletes column references and functions with accessible keyboard and pointer selection', () => {
    const { plugin, start, run } = setup({}, true);
    expect(() => (plugin as any).updateExpressionAutocomplete()).not.toThrow();
    start();
    run('cost', 'add-calculated-column');
    const dialog = document.querySelector<HTMLDialogElement>('dialog')!;
    const expression = dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    const autocomplete = dialog.querySelector<HTMLDivElement>('[data-expression-autocomplete]')!;
    const dispatchInput = () => expression.dispatchEvent(new Event('input', { bubbles: true }));
    const dispatchKey = (type: 'keydown' | 'keyup', key: string) => expression.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true, cancelable: true }));

    expression.value = '[';
    expression.setSelectionRange(1, 1);
    dispatchInput();
    expression.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    dispatchKey('keyup', 'ArrowDown');
    dispatchKey('keyup', 'ArrowRight');
    expect(expression.getAttribute('aria-expanded')).toBe('true');
    expect(expression.getAttribute('aria-controls')).toBe(autocomplete.id);
    expect([...autocomplete.querySelectorAll('[role="option"]')].map((option) => option.textContent)).toEqual(['Cost', 'Margin', 'Profit']);
    dispatchKey('keydown', 'ArrowDown');
    expect(expression.getAttribute('aria-activedescendant')).toBe(`${autocomplete.id}-option-1`);
    dispatchKey('keydown', 'Enter');
    expect(expression.value).toBe('[margin]');
    expect(autocomplete.hidden).toBe(true);

    expression.value = 'AB';
    expression.setSelectionRange(2, 2);
    dispatchInput();
    const functionOption = autocomplete.querySelector<HTMLElement>('[role="option"]')!;
    expect(functionOption.textContent).toBe('ABS');
    functionOption.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
    functionOption.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    expect(expression.value).toBe('ABS()');
    expect(expression.selectionStart).toBe(4);

    expression.value = 'AB()';
    expression.setSelectionRange(2, 2);
    dispatchInput();
    dispatchKey('keydown', 'Enter');
    expect(expression.value).toBe('ABS()');
    expect(expression.selectionStart).toBe(4);

    expression.value = 'AB';
    expression.setSelectionRange(2, 2);
    dispatchInput();
    dispatchKey('keydown', 'Tab');
    expect(autocomplete.hidden).toBe(true);

    expression.value = '[cost]SUM';
    expression.setSelectionRange(expression.value.length, expression.value.length);
    dispatchInput();
    expect(autocomplete.hidden).toBe(true);

    expression.value = '"[pro';
    expression.setSelectionRange(expression.value.length, expression.value.length);
    dispatchInput();
    expect(autocomplete.hidden).toBe(true);

    expression.value = 'ZZ';
    expression.setSelectionRange(2, 2);
    dispatchInput();
    expect(autocomplete.hidden).toBe(true);
    expect((plugin as any).handleExpressionAutocompleteKeyDown(new KeyboardEvent('keydown', { key: 'Enter' }))).toBe(false);
    expect(() => (plugin as any).selectExpressionSuggestion(99)).not.toThrow();

    dialog.querySelector<HTMLButtonElement>('[data-close-dialog]')!.click();
    run('profit', 'edit-calculated-column');
    expression.value = '[';
    expression.setSelectionRange(1, 1);
    dispatchInput();
    expect([...autocomplete.querySelectorAll('[role="option"]')].map((option) => option.textContent)).toEqual(['Cost', 'Margin']);
    dispatchKey('keydown', 'Escape');
    expect(autocomplete.hidden).toBe(true);
    expect(dialog.open).toBe(true);
    plugin.dispose();
  });

  it('applies column commands through the core grid when no wrapper service is registered', () => {
    const { plugin, start, grid, run, setColumns, options } = setup();
    start();
    run('profit', 'remove-calculated-column');
    expect(setColumns).toHaveBeenCalledOnce();
    expect(grid.getColumns().map(({ id }) => id)).toEqual(['cost', 'margin']);
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, grid.getColumns()[1])).toBe('#REF!');
    plugin.dispose();
  });

  it('notifies before removing a referenced calculated column and can cancel removal', () => {
    const onBeforeRemoveCalculatedColumn = vi.fn(() => false);
    const { plugin, start, grid, setColumns, options } = setup({}, false, undefined, { onBeforeRemoveCalculatedColumn });
    const columns = grid.getColumns() as TestColumn[];
    const profit = columns[1];
    profit.field = 'profitAmount';
    const fieldDependent: TestColumn = {
      id: 'fieldMargin',
      field: 'fieldMargin',
      name: 'Field Margin',
      calculatedExpression: '[profitAmount] / 100',
    };
    columns.push(fieldDependent);
    const dependentColumns = [columns[2], fieldDependent];
    start();

    plugin.removeCalculatedColumn('profit');

    expect(onBeforeRemoveCalculatedColumn).toHaveBeenCalledWith({ column: profit, dependentColumns, grid });
    expect(setColumns).not.toHaveBeenCalled();
    expect(grid.getColumns()).toHaveLength(4);
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, columns[2])).toBe(0.1);
    plugin.dispose();
  });

  it('hides internal columns from expression choices without preventing typed references', () => {
    const { plugin, start, grid, setColumns, options } = setup();
    start();
    const internalBuilder = vi.fn((items) => items);
    const internalColumn = {
      id: '_checkbox_selector',
      field: 'selection',
      name: 'Internal selection',
      excludeFromColumnPicker: true,
      excludeFromHeaderMenu: true,
      header: { menu: { commandListBuilder: internalBuilder } },
    } as TestColumn;
    const pickerExcludedColumn = {
      id: 'picker-only-exclusion',
      field: 'hiddenChoice',
      name: 'Picker hidden',
      excludeFromColumnPicker: true,
    } as TestColumn;
    setColumns([...grid.getColumns(), internalColumn, pickerExcludedColumn]);

    expect(internalColumn.header?.menu?.commandListBuilder).toBe(internalBuilder);
    expect(pickerExcludedColumn.header?.menu?.commandListBuilder).toBeDefined();
    const cost = grid.getColumns()[0];
    cost.excludeFromHeaderMenu = true;
    setColumns(grid.getColumns());
    expect(cost.header?.menu?.commandListBuilder).toBeUndefined();
    cost.excludeFromHeaderMenu = false;
    setColumns(grid.getColumns());
    expect(cost.header?.menu?.commandListBuilder).toBeDefined();

    plugin.openCalculatedColumnDialog('profit');
    const dialog = document.querySelector<HTMLDialogElement>('.slick-calculated-column-dialog')!;
    const pickerLabels = [...dialog.querySelectorAll('[data-expression-picker="columns"] button')].map(({ textContent }) => textContent);
    expect(pickerLabels).toEqual(['Cost', 'Margin']);

    const expression = dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    expression.value = '[_';
    expression.setSelectionRange(expression.value.length, expression.value.length);
    expression.dispatchEvent(new Event('input'));
    expect(dialog.querySelector<HTMLElement>('[data-expression-autocomplete]')!.hidden).toBe(true);

    expression.value = '[_checkbox_selector] * 2';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(
      options.dataItemColumnValueExtractor?.(
        { selection: 3 },
        grid.getColumns().find(({ id }) => id === 'profit')!
      )
    ).toBe(6);
    plugin.dispose();
  });

  it('preserves a custom formatter and original edit settings when saving through the Header Menu', () => {
    const { plugin, start, grid, run, options } = setup();
    const profit = grid.getColumns()[1];
    const formatter = vi.fn(() => 'Custom');
    Object.assign(profit, { formatter, editor: { model: Editors.float }, denyPaste: false });
    start();
    run('profit', 'edit-calculated-column');
    const dialog = document.querySelector('dialog')!;
    dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!.value = '[cost] * 3';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    const edited = grid.getColumns()[1];
    expect(edited.formatter).toBe(formatter);
    expect(edited.editor).toBeUndefined();
    expect(edited.denyPaste).toBe(true);
    expect(options.dataItemColumnValueExtractor?.({ cost: 5 }, edited)).toBe(15);
    plugin.dispose();
    expect(edited.formatter).toBe(formatter);
    expect(edited.editor?.model).toBe(Editors.float);
    expect(edited.denyPaste).toBe(false);
  });

  it('clears stale translated picker metadata only when the title changes', () => {
    const { plugin, start, grid } = setup();
    const profit = grid.getColumns()[1];
    profit.nameKey = 'PROFIT';
    profit.columnPickerLabel = 'Old picker title';
    start();

    plugin.openCalculatedColumnDialog(profit.id);
    const dialog = document.querySelector<HTMLDialogElement>('.slick-calculated-column-dialog')!;
    dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!.value = '[cost] * 3';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));

    let edited = grid.getColumns()[1];
    expect(edited.nameKey).toBe('PROFIT');
    expect(edited.columnPickerLabel).toBe('Old picker title');

    plugin.openCalculatedColumnDialog(edited.id);
    dialog.querySelector<HTMLInputElement>('[name="columnName"]')!.value = 'Gross Profit';
    dialog.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    edited = grid.getColumns()[1];
    expect(edited.nameKey).toBeUndefined();
    expect(edited.columnPickerLabel).toBeUndefined();
    expect(edited.name instanceof HTMLElement ? edited.name.textContent : edited.name).toBe('Gross Profit');
    plugin.dispose();
  });
});
