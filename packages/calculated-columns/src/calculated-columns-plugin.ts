import { BindingEventService } from '@slickgrid-universal/binding';
import {
  getTranslationPrefix,
  SlickEventHandler,
  type Aggregator,
  type Column,
  type ContainerService,
  type ExcelExportCellContext,
  type ExcelExportCellProvider,
  type ExcelExportStartContext,
  type ExtensionService,
  type ExternalResource,
  type Formatter,
  type GridOption,
  type HeaderMenu,
  type MenuCommandItem,
  type SlickDataView,
  type SlickGrid,
} from '@slickgrid-universal/common';
import type { TranslaterService } from '@slickgrid-universal/common';
import {
  evaluateFormulaWithParser,
  FORMULA_BUILT_IN_FUNCTIONS,
  isFormulaErrorCode,
  isFormulaPositionInString,
  normalizeFormulaOperators,
  skipFormulaString,
} from '@slickgrid-universal/formula-engine';
import { createCalculatedColumnDialog } from './calculated-column-dialog.js';
import { createCalculatedColumnExcelFormulas } from './calculated-column-excel.js';
import { scanCalculatedColumnReferences } from './calculated-column-reference.js';
import { createCalculatedColumnValueExtractor } from './calculated-columns.js';
import type {
  CalculatedColumn,
  CalculatedColumnOptions,
  ColumnValueExtractor,
  CommandListBuilder,
  ExpressionChoice,
  ExpressionSuggestion,
  FormulaValueProvider,
  SharedResourceRegistry,
} from './interfaces/calculatedColumnsInternal.interface.js';
import type {
  CalculatedColumnReferenceParams,
  CalculatedColumnRemovalParams,
  CalculatedColumnsPluginOptions,
  CalculatedColumnType,
  CalculatedColumnValueExtractor,
} from './interfaces/index.js';

const headerClass = 'slick-calculated-column-header';
const headerNoIconClass = 'slick-calculated-column-header-no-icon';
const headerIconColorProperty = '--slick-calculated-column-header-icon-color';
const formulaFunctions = FORMULA_BUILT_IN_FUNCTIONS;
const defaultSourceExtractor: ColumnValueExtractor = (item, column) => Reflect.get(item, (column.field ?? column.id) as PropertyKey);

const generatedFormatters = new WeakSet<Formatter>();

function getColumnLabel(column: Pick<Column, 'id' | 'name'>): string {
  return (typeof column.name === 'string' ? column.name : column.name?.textContent) || String(column.id);
}

function createColumnLabel(text: string): HTMLSpanElement {
  const label = document.createElement('span');
  label.textContent = text;
  return label;
}

function createCalculatedFormatter(
  type: CalculatedColumnType,
  column: Pick<CalculatedColumn, 'calculatedLocale' | 'calculatedCurrency'>
): Formatter | undefined {
  let formatter: Formatter | undefined;
  if (type === 'currency') {
    const numberFormat = new Intl.NumberFormat(column.calculatedLocale ?? 'en-US', {
      style: 'currency',
      currency: column.calculatedCurrency ?? 'USD',
    });
    formatter = (_row, _cell, value) => (typeof value === 'number' ? numberFormat.format(value) : value);
  } else if (type === 'percentage') {
    const numberFormat = new Intl.NumberFormat(column.calculatedLocale ?? 'en-US', { style: 'percent', maximumFractionDigits: 1 });
    formatter = (_row, _cell, value) => (typeof value === 'number' ? numberFormat.format(value) : value);
  } else if (type === 'text') {
    formatter = (_row, _cell, value) => {
      const text = document.createElement('span');
      text.textContent = value == null ? '' : String(value);
      return text;
    };
  }
  if (formatter) {
    generatedFormatters.add(formatter);
  }
  return formatter;
}
const functions = [...formulaFunctions.keys()].sort();
const operators = ['+', '-', '*', '/', '^', '&', '%', '=', '<>', '<', '<=', '>', '>='];

function isExpressionSyntaxValid(expression: string): boolean {
  const normalizedExpression = normalizeFormulaOperators(scanCalculatedColumnReferences(expression, () => ' 1 ').expression);
  return !isFormulaErrorCode(evaluateFormulaWithParser(normalizedExpression, formulaFunctions, { syntaxOnly: true }));
}

export class CalculatedColumnsPlugin implements ExternalResource, ExcelExportCellProvider {
  readonly pluginName = 'CalculatedColumnsPlugin';
  protected _options: CalculatedColumnsPluginOptions;
  protected _grid?: SlickGrid;
  protected _extensionService?: ExtensionService | null;
  protected _translaterService?: TranslaterService;
  protected _eventHandler: SlickEventHandler = new SlickEventHandler();
  protected _bindingEventService: BindingEventService = new BindingEventService();
  protected _originalBuilders: WeakMap<CommandListBuilder, CommandListBuilder | undefined> = new WeakMap();
  protected _wrappedColumnMenus: Map<Column, HeaderMenu> = new Map();
  protected _originalColumnOptions: Map<Column, CalculatedColumnOptions> = new Map();
  protected _calculatedColumns: Map<string | number, CalculatedColumn> = new Map();
  protected _runtimeCalculatedColumns: Map<string | number, CalculatedColumn> = new Map();
  protected _originalExtractor?: GridOption['dataItemColumnValueExtractor'];
  protected _sourceExtractor: ColumnValueExtractor = defaultSourceExtractor;
  protected _sharedService?: SharedResourceRegistry;
  protected _getValue!: CalculatedColumnValueExtractor;
  protected _extractValue: ColumnValueExtractor = (item, column) => {
    if ((column as CalculatedColumn).calculatedExpression === undefined) {
      return this._sourceExtractor(item, column);
    }
    return this._getValue(item, column);
  };
  protected _dialog?: HTMLDialogElement;
  protected _nameInput!: HTMLInputElement;
  protected _typeInput!: HTMLSelectElement;
  protected _expressionInput!: HTMLTextAreaElement;
  protected _expressionMirror!: HTMLDivElement;
  protected _expressionAutocomplete!: HTMLDivElement;
  protected _expressionError!: HTMLParagraphElement;
  protected _expressionSuggestions: ExpressionSuggestion[] = [];
  protected _selectedExpressionSuggestionIndex = 0;
  protected _editingColumnId?: string | number;
  protected _insertAfterColumnId?: string | number;
  protected _nextColumnId = 1;
  protected _pendingGroupRefresh?: () => void;
  protected _excelFormulas?: ReturnType<typeof createCalculatedColumnExcelFormulas>;

  constructor(options: CalculatedColumnsPluginOptions = {}) {
    this._options = options;
  }

  onExcelExportStart({ columns, getColumnName, hasGroupedItems, options }: ExcelExportStartContext): void {
    this._excelFormulas =
      getColumnName && (options?.exportFxAsFormula || columns.some((column) => column.excelExportOptions?.exportFxAsFormula))
        ? createCalculatedColumnExcelFormulas(
            columns,
            getColumnName,
            hasGroupedItems,
            this.getFormulaValueProvider(),
            !!options?.exportFxAsFormula
          )
        : undefined;
  }

  getExcelExportCellValue(
    _item: unknown,
    columnDef: Column,
    _dataRowIdx: number,
    context?: ExcelExportCellContext
  ): { value: string; metadata: { type: 'formula' } } | undefined {
    if (!context || isFormulaErrorCode(context.value)) {
      return undefined;
    }
    const formula = this._excelFormulas?.get(String(columnDef.id))?.(context.worksheetRow, context.spannedColumns);
    return formula && formula.length <= 8192 ? { value: formula, metadata: { type: 'formula' } } : undefined;
  }

  onExcelExportEnd(): void {
    this._excelFormulas = undefined;
  }

  /** Restore serializable calculated-column definitions before presets apply their column order and visibility. */
  create(columns: Column[], gridOptions: GridOption): void {
    const savedDefinitions = gridOptions.presets?.extensions?.[this.pluginName] as CalculatedColumn[] | undefined;
    if (!Array.isArray(savedDefinitions)) {
      return;
    }
    const byId = new Map(columns.map((column) => [String(column.id), column]));
    for (const saved of savedDefinitions) {
      if (saved && saved.id != null && saved.calculatedExpression !== undefined) {
        const existing = byId.get(String(saved.id));
        const restored = {
          ...existing,
          ...saved,
          name:
            typeof saved.name === 'string'
              ? createColumnLabel(saved.name)
              : (saved.name ?? existing?.name ?? createColumnLabel(String(saved.id))),
        };
        if (existing) {
          columns.splice(columns.indexOf(existing), 1, restored);
        } else {
          columns.push(restored);
          this._runtimeCalculatedColumns.set(restored.id, restored);
        }
        byId.set(String(saved.id), restored);
      }
    }
  }

  /** Return the serializable calculated definitions; GridState stores their order separately in `columns`. */
  getGridState(): CalculatedColumn[] {
    return (
      (this._grid?.getColumns() as CalculatedColumn[] | undefined)
        ?.filter((column) => column.calculatedExpression !== undefined)
        .map(
          ({
            id,
            field,
            name,
            calculatedExpression,
            calculatedType,
            calculatedLocale,
            calculatedCurrency,
            calculatedHeaderIcon,
            calculatedHeaderIconColor,
          }) =>
            ({
              id,
              field,
              name: getColumnLabel({ id, name }),
              calculatedExpression,
              calculatedType,
              calculatedLocale,
              calculatedCurrency,
              calculatedHeaderIcon,
              calculatedHeaderIconColor,
            }) as CalculatedColumn
        ) ?? []
    );
  }

  /** Wrap a DataView row aggregator to read a calculated value for its field. */
  createGroupingAggregator(aggregator: Aggregator, columnId: string | number = aggregator.field): Aggregator {
    return {
      get field() {
        return aggregator.field;
      },
      get type() {
        return aggregator.type;
      },
      get isInitialized() {
        return aggregator.isInitialized;
      },
      init: (item, isTreeAggregator) => aggregator.init(item, isTreeAggregator),
      accumulate: (item, isTreeParent) => {
        const column = this._calculatedColumns.get(columnId);
        const data =
          item && !item.__group && !isTreeParent && column ? { ...item, [aggregator.field]: this._extractValue(item, column) } : item;
        aggregator.accumulate?.(data, isTreeParent);
      },
      storeResult: (totals) => aggregator.storeResult(totals),
    };
  }

  /** Backward-compatible alias for createGroupingAggregator(). */
  createAggregator(aggregator: Aggregator, columnId: string | number = aggregator.field): Aggregator {
    return this.createGroupingAggregator(aggregator, columnId);
  }

  /** Clear memoized calculated values after external inputs used by custom functions change. */
  clearCache(): void {
    this._getValue?.clearCache();
  }

  /** Open the Add Calculated Column dialog, optionally placing the new column after a source column. */
  openAddCalculatedColumnDialog(sourceColumnId?: string | number): void {
    const grid = this._grid;
    const sourceColumn = sourceColumnId === undefined ? undefined : grid?.getColumns().find(({ id }) => id === sourceColumnId);
    if (!grid || (sourceColumnId !== undefined && !sourceColumn)) {
      return;
    }
    this.openColumnEditor(undefined, sourceColumn?.id);
  }

  /** Open the Edit Calculated Column dialog for a calculated column in this grid. */
  openCalculatedColumnDialog(columnId: string | number): void {
    const column = (this._grid?.getColumns() as CalculatedColumn[] | undefined)?.find(
      (entry) => entry.id === columnId && entry.calculatedExpression !== undefined
    );
    if (column) {
      this.openColumnEditor(column);
    }
  }

  init(grid: SlickGrid, container?: ContainerService): void {
    this._grid = grid;
    this._extensionService = container?.get<ExtensionService>('ExtensionService');
    const translaterService = container?.get<TranslaterService>('TranslaterService');
    this._translaterService = typeof translaterService?.translate === 'function' ? translaterService : undefined;
    this._sharedService = container?.get<SharedResourceRegistry>('SharedService') ?? undefined;
    const options = grid.getOptions();
    const columns = grid.getColumns();
    const originalColumns = [...columns];
    this.create(columns, options);
    const restoredColumnsChanged =
      columns.length !== originalColumns.length || columns.some((column, index) => column !== originalColumns[index]);
    this._originalExtractor = options.dataItemColumnValueExtractor;
    this._sourceExtractor = this._originalExtractor ?? defaultSourceExtractor;
    options.dataItemColumnValueExtractor = this._extractValue;

    this.prepareColumns(columns);
    this._eventHandler.subscribe(grid.onBeforeSetColumns, (_event, { newColumns }) => {
      const columns = newColumns as CalculatedColumn[];
      for (const [columnId, runtimeColumn] of this._runtimeCalculatedColumns) {
        const index = columns.findIndex(({ id }) => id === columnId);
        if (index < 0) {
          columns.push(runtimeColumn);
        } else {
          columns[index] = runtimeColumn;
        }
      }
      this.prepareColumns(columns);
    });
    if (grid.hasDataView()) {
      const dataView = grid.getData<SlickDataView>();
      if (dataView.onRowsChanged) {
        this._eventHandler.subscribe(dataView.onRowsChanged, () => this._getValue.clearCache());
      }
      if (dataView.onRowCountChanged) {
        this._eventHandler.subscribe(dataView.onRowCountChanged, () => this._getValue.clearCache());
      }
    }
    this._eventHandler.subscribe(grid.onBeforeEditCell, (event, { column }) => {
      // Row metadata and editor factories can supply editors independently of the column.
      if ((column as CalculatedColumn).calculatedExpression !== undefined) {
        event.resetReturnValue();
        return false;
      }
      return undefined;
    });
    this._eventHandler.subscribe(grid.onCellChange, (_event, { row }) => {
      this._getValue.clearCache();
      // Paste and undo refresh only the destination cells, so formulas outside the range need a refresh.
      grid.getColumns().forEach((column: CalculatedColumn, cell) => {
        if (column.calculatedExpression !== undefined) {
          grid.updateCell(row, cell);
        }
      });
      this.scheduleGroupRefresh();
    });
    this._eventHandler.subscribe(grid.onHeaderCellRendered, (_event, { column, node }) => {
      const calculatedColumn = column as CalculatedColumn;
      const isCalculated = calculatedColumn.calculatedExpression !== undefined;
      node.classList.toggle(headerClass, isCalculated);

      const label = node.querySelector<HTMLElement>('.slick-column-name');
      if (!label) {
        node.classList.toggle(headerNoIconClass, isCalculated && calculatedColumn.calculatedHeaderIcon === false);
        return;
      }

      const renderer = isCalculated ? calculatedColumn.calculatedHeaderRenderer : undefined;
      let iconVisible = calculatedColumn.calculatedHeaderIcon !== false;
      let hasContent = false;
      let content: string | HTMLElement | DocumentFragment | null | undefined;
      if (renderer) {
        const result = renderer({ column: calculatedColumn, grid });
        if (typeof result === 'object' && result !== null && !('nodeType' in result) && ('content' in result || 'showIcon' in result)) {
          iconVisible = result.showIcon ?? iconVisible;
          if ('content' in result) {
            content = result.content;
            hasContent = true;
          }
        } else {
          content = result as string | HTMLElement | DocumentFragment | null;
          hasContent = true;
        }
      }

      node.classList.toggle(headerNoIconClass, isCalculated && !iconVisible);
      if (isCalculated && calculatedColumn.calculatedHeaderIconColor) {
        label.style.setProperty(headerIconColorProperty, calculatedColumn.calculatedHeaderIconColor);
      } else {
        label.style.removeProperty(headerIconColorProperty);
      }

      if (!hasContent) {
        return;
      }
      if (typeof content === 'string') {
        label.textContent = content;
      } else if (content) {
        label.replaceChildren(content);
      } else {
        label.replaceChildren();
      }
    });
    if (restoredColumnsChanged) {
      grid.setColumns(columns);
    }
  }

  dispose(): void {
    this._excelFormulas = undefined;
    this._pendingGroupRefresh = undefined;
    this._calculatedColumns.clear();
    this._runtimeCalculatedColumns.clear();
    this._getValue?.clearCache();
    this._eventHandler.unsubscribeAll();
    this.restoreColumnOptions();
    this._bindingEventService.unbindAll();
    this._dialog?.remove();
    this._dialog = undefined;

    const grid = this._grid;
    if (grid) {
      const options = grid.getOptions();
      if (options.dataItemColumnValueExtractor === this._extractValue) {
        options.dataItemColumnValueExtractor = this._originalExtractor;
      }
      for (const menu of this._wrappedColumnMenus.values()) {
        this.restoreMenuBuilder(menu);
      }
      this._wrappedColumnMenus.clear();
      for (const column of grid.getColumns()) {
        if (column.formatter && generatedFormatters.has(column.formatter)) {
          delete column.formatter;
        }
      }
      grid
        .getContainerNode()
        ?.querySelectorAll(`.${headerClass}`)
        .forEach((header) => {
          header.classList.remove(headerClass, headerNoIconClass);
          header.querySelector<HTMLElement>('.slick-column-name')?.style.removeProperty(headerIconColorProperty);
        });
    }
    this._grid = undefined;
    this._extensionService = undefined;
    this._translaterService = undefined;
    this._sharedService = undefined;
  }

  protected prepareColumns(columns: CalculatedColumn[]): void {
    this._getValue?.clearCache();
    this.restoreColumnOptions();
    this.restoreRemovedMenuBuilders(columns);
    const sourceExtractor = this._sourceExtractor;
    const datasetIdPropertyName = this._grid?.getOptions().datasetIdPropertyName ?? 'id';
    const formulaService = this.getFormulaValueProvider();
    const getCustomFunction = formulaService?.getCustomFunction
      ? (functionName: string) => formulaService.getCustomFunction!(functionName)
      : undefined;
    this._getValue = createCalculatedColumnValueExtractor(
      columns,
      formulaService
        ? (item, column) => {
            const value = sourceExtractor(item, column as Column);
            const rowId = Reflect.get(item, datasetIdPropertyName) as number | string | undefined;
            return rowId === undefined || rowId === null ? value : formulaService.getEvaluatedCellValue(rowId, column.id, value, value);
          }
        : (item, column) => sourceExtractor(item, column as Column),
      getCustomFunction,
      formulaService?.getCustomFunctionVersion ? () => formulaService.getCustomFunctionVersion!() : undefined
    );
    this._calculatedColumns.clear();
    for (const column of columns) {
      if (column.calculatedExpression !== undefined) {
        if (!this._calculatedColumns.has(column.id)) {
          this._calculatedColumns.set(column.id, column);
        }
        if (column.field !== undefined && !this._calculatedColumns.has(column.field)) {
          this._calculatedColumns.set(column.field, column);
        }
        const { editor, editorClass, denyPaste, formatter, type, valueGetter } = column;
        this._originalColumnOptions.set(column, { editor, editorClass, denyPaste, formatter, type, valueGetter });
        column.editor = undefined;
        column.editorClass = undefined;
        column.denyPaste = true;
        column.valueGetter = this._extractValue;
        if (column.calculatedType) {
          column.type ??= column.calculatedType === 'text' ? 'string' : 'number';
          column.formatter ??= createCalculatedFormatter(column.calculatedType, column);
        }
      }
      if (column.excludeFromHeaderMenu) {
        continue;
      }
      const header = (column.header ??= {});
      const menu = (header.menu ??= {});
      menu.commandItems ??= []; // SlickGrid adds the built-in commands to this array.
      const original = menu.commandListBuilder;
      if (original && this._originalBuilders.has(original)) {
        continue;
      }
      const builder: CommandListBuilder = (items) => {
        const existing = original ?? this._grid?.getOptions().headerMenu?.commandListBuilder;
        const layout = existing?.(items) ?? items;
        const current = this._grid?.getColumns().find(({ id }) => id === column.id) as CalculatedColumn | undefined;
        return this.buildCommandList(layout, current ?? column);
      };
      this._originalBuilders.set(builder, original);
      this._wrappedColumnMenus.set(column, menu);
      menu.commandListBuilder = builder;
    }
    this.scheduleGroupRefresh();
  }

  protected scheduleGroupRefresh(): void {
    const grid = this._grid;
    if (!grid?.hasDataView() || this._pendingGroupRefresh) {
      return;
    }
    const dataView = grid.getData<SlickDataView>();
    if (!dataView.getGrouping?.().length) {
      return;
    }
    // Let paste, undo, or a column update finish before rows can move between groups.
    const refresh = () => {
      if (this._pendingGroupRefresh === refresh) {
        this._pendingGroupRefresh = undefined;
        dataView.refresh();
      }
    };
    this._pendingGroupRefresh = refresh;
    queueMicrotask(refresh);
  }

  protected restoreColumnOptions(): void {
    for (const [column, options] of this._originalColumnOptions) {
      Object.assign(column, options);
    }
    this._originalColumnOptions.clear();
  }

  protected restoreRemovedMenuBuilders(columns: Column[]): void {
    const activeColumns = new Set(columns);
    for (const [column, menu] of this._wrappedColumnMenus) {
      if (!activeColumns.has(column) || column.excludeFromHeaderMenu) {
        this.restoreMenuBuilder(menu);
        this._wrappedColumnMenus.delete(column);
      }
    }
  }

  protected restoreMenuBuilder(menu: HeaderMenu): void {
    const builder = menu.commandListBuilder;
    if (builder && this._originalBuilders.has(builder)) {
      menu.commandListBuilder = this._originalBuilders.get(builder);
      this._originalBuilders.delete(builder);
    }
  }

  protected getFormulaValueProvider(): FormulaValueProvider | undefined {
    return this._sharedService?.externalRegisteredResources?.find((resource): resource is FormulaValueProvider => {
      if (!resource || typeof resource !== 'object') {
        return false;
      }
      const candidate = resource as Partial<FormulaValueProvider>;
      return candidate.pluginName === 'FormulaService' && typeof candidate.getEvaluatedCellValue === 'function';
    });
  }

  protected buildCommandList(items: ReturnType<CommandListBuilder>, column: CalculatedColumn): ReturnType<CommandListBuilder> {
    const isCalculatedColumn = column.calculatedExpression !== undefined;
    const commands: MenuCommandItem[] = [
      {
        command: 'add-calculated-column',
        title: this.translateText('CALCULATED_COLUMN_ADD', 'Add'),
        titleKey: 'CALCULATED_COLUMN_ADD',
        iconCssClass: 'mdi mdi-plus-circle-outline',
        disabled: false,
        action: () => this.openColumnEditor(),
      },
      {
        command: 'edit-calculated-column',
        title: this.translateText('CALCULATED_COLUMN_EDIT', 'Edit'),
        titleKey: 'CALCULATED_COLUMN_EDIT',
        iconCssClass: 'mdi mdi-pencil-outline',
        disabled: !isCalculatedColumn,
        action: (_event, args) => this.openColumnEditor(args.column),
      },
      {
        command: 'remove-calculated-column',
        title: this.translateText('CALCULATED_COLUMN_REMOVE', 'Remove'),
        titleKey: 'CALCULATED_COLUMN_REMOVE',
        iconCssClass: 'mdi mdi-minus-circle-outline',
        disabled: !isCalculatedColumn,
        action: (_event, args) => this.removeCalculatedColumn(args.column.id),
      },
    ];
    const calculatedColumnsMenu: MenuCommandItem = {
      command: 'calculated-columns',
      title: this.translateText('CALCULATED_COLUMNS', 'Calculated Columns'),
      titleKey: 'CALCULATED_COLUMNS',
      iconCssClass: 'slick-calculated-column-menu-icon',
      commandItems: commands,
    };
    const resizeIndex = items.findIndex((item) => item !== 'divider' && item.command === 'column-resize-by-content');
    const pinningIndex = items.findIndex((item) => item !== 'divider' && item.command === 'pin-column');
    const insertIndex = resizeIndex >= 0 ? resizeIndex : pinningIndex >= 0 ? pinningIndex + 1 : items.length;
    const before = items.slice(0, insertIndex);
    const after = items.slice(insertIndex);
    const needsDivider = (item: (typeof items)[number] | undefined) => item && item !== 'divider' && !item.divider;
    return [
      ...before,
      ...(needsDivider(before[before.length - 1]) ? (['divider'] as const) : []),
      calculatedColumnsMenu,
      ...(needsDivider(after[0]) ? (['divider'] as const) : []),
      ...after,
    ];
  }

  protected createDialog(): HTMLDialogElement {
    const dialog = createCalculatedColumnDialog();
    this._nameInput = dialog.querySelector<HTMLInputElement>('[name="columnName"]')!;
    this._typeInput = dialog.querySelector<HTMLSelectElement>('[name="columnType"]')!;
    this._expressionInput = dialog.querySelector<HTMLTextAreaElement>('[name="expression"]')!;
    this._expressionMirror = dialog.querySelector<HTMLDivElement>('[data-expression-mirror]')!;
    this._expressionAutocomplete = dialog.querySelector<HTMLDivElement>('[data-expression-autocomplete]')!;
    this._expressionError = dialog.querySelector<HTMLParagraphElement>('[data-expression-error]')!;
    this._bindingEventService.bind(dialog.querySelector('form')!, 'submit', (event) => {
      event.preventDefault();
      this.saveCalculatedColumn();
    });
    this._bindingEventService.bind(this._expressionInput, 'input', () => {
      this.renderExpressionMirror();
      this.clearExpressionError();
      this.updateExpressionAutocomplete();
    });
    this._bindingEventService.bind(this._expressionInput, 'scroll', () => this.syncExpressionMirrorScroll());
    this._bindingEventService.bind(this._expressionInput, 'click', () => this.updateExpressionAutocomplete());
    this._bindingEventService.bind(this._expressionInput, 'keyup', (event) => {
      if (!['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes((event as KeyboardEvent).key)) {
        this.updateExpressionAutocomplete();
      }
    });
    this._bindingEventService.bind(this._expressionAutocomplete, 'mousedown', (event) => {
      if (event.target instanceof Element && event.target.closest('[role="option"]')) {
        event.preventDefault();
      }
    });
    this._bindingEventService.bind(this._expressionAutocomplete, 'click', (event) => {
      const option = (event.target as Element).closest<HTMLElement>('[data-expression-suggestion-index]');
      const index = Number(option?.dataset.expressionSuggestionIndex);
      if (option && Number.isInteger(index)) {
        this.selectExpressionSuggestion(index);
      }
    });
    this._bindingEventService.bind(dialog, 'keydown', (event) => {
      if (this.handleExpressionAutocompleteKeyDown(event as KeyboardEvent)) {
        return;
      }
      const picker = dialog.querySelector<HTMLDetailsElement>('details[open]');
      if ((event as KeyboardEvent).key === 'Escape' && picker) {
        event.preventDefault();
        picker.open = false;
        picker.querySelector('summary')?.focus();
      }
    });
    this._bindingEventService.bind(dialog, 'pointerdown', (event) => {
      if (event.target instanceof Element && !event.target.closest('details')) {
        dialog.querySelector('details[open]')?.removeAttribute('open');
      }
      if (event.target instanceof Element && !event.target.closest('.slick-calculated-column-expression-input')) {
        this.hideExpressionAutocomplete();
      }
    });
    dialog.querySelectorAll<HTMLButtonElement>('[data-close-dialog]').forEach((button) => {
      this._bindingEventService.bind(button, 'click', () => dialog.close());
    });
    document.body.appendChild(dialog);
    return dialog;
  }

  protected openColumnEditor(column?: CalculatedColumn, sourceColumnId?: string | number): void {
    const grid = this._grid;
    if (!grid?.getEditorLock()?.commitCurrentEdit()) {
      return;
    }
    const dialog = (this._dialog ??= this.createDialog());
    this.translateDialog(dialog);
    this._editingColumnId = column?.id;
    this._insertAfterColumnId = column ? undefined : sourceColumnId;
    this._nameInput.value = column ? getColumnLabel(column) : '';
    this._typeInput.value = column?.calculatedType ?? 'number';
    this._expressionInput.value = column?.calculatedExpression ?? '';
    this.renderExpressionMirror();
    this.clearExpressionError();
    this.hideExpressionAutocomplete();
    this._bindingEventService.unbindAll('expression-picker');
    this.renderExpressionPicker(
      dialog,
      'columns',
      this.getReferenceableColumns(column).map((referenceColumn) => [getColumnLabel(referenceColumn), `[${referenceColumn.id}]`])
    );
    this.renderExpressionPicker(
      dialog,
      'functions',
      functions.map((name) => [name, `${name}()`, -1])
    );
    this.renderExpressionPicker(
      dialog,
      'operators',
      operators.map((operator) => [operator, operator === '%' ? '%' : ` ${operator} `])
    );
    dialog.querySelector('h4')!.textContent = this.translateText(
      column ? 'CALCULATED_COLUMN_EDIT_TITLE' : 'CALCULATED_COLUMN_ADD_TITLE',
      column ? 'Edit Calculated Column' : 'Calculated Column'
    );
    dialog.classList.toggle('slick-dark-mode', !!grid.getOptions().darkMode);
    dialog.showModal();
    // The Header Menu restores focus to its trigger after running the command.
    queueMicrotask(() => {
      if (dialog.open) {
        this._nameInput.focus();
      }
    });
  }

  protected renderExpressionPicker(dialog: HTMLDialogElement, pickerName: string, choices: ExpressionChoice[]): void {
    const picker = dialog.querySelector<HTMLDetailsElement>(`[data-expression-picker="${pickerName}"]`)!;
    picker.open = false;
    const buttons = choices.map(([label, token, caretOffset = 0]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.title = token;
      this._bindingEventService.bind(
        button,
        'click',
        () => {
          const input = this._expressionInput;
          const start = input.selectionStart;
          input.setRangeText(token, start, input.selectionEnd, 'end');
          this.renderExpressionMirror();
          this.clearExpressionError();
          picker.open = false;
          input.focus();
          const caret = start + token.length + caretOffset;
          input.setSelectionRange(caret, caret);
          this.updateExpressionAutocomplete();
        },
        {},
        'expression-picker'
      );
      return button;
    });
    picker.querySelector('.slick-calculated-column-options')!.replaceChildren(...buttons);
  }

  protected translateText(key: string, fallback: string): string {
    const gridOptions = this._grid?.getOptions();
    const translationKey = `${getTranslationPrefix(gridOptions)}${key}`;
    const translated = this._translaterService?.translate(translationKey);
    if (translated && translated !== key && translated !== translationKey) {
      return translated;
    }
    const localized = gridOptions?.locales ? Reflect.get(gridOptions.locales, `TEXT_${key}`) : undefined;
    return typeof localized === 'string' ? localized : fallback;
  }

  protected translateDialog(dialog: HTMLDialogElement): void {
    dialog.querySelectorAll<HTMLElement>('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n!;
      const fallback = (element.dataset.i18nFallback ??= element.textContent ?? '');
      element.textContent = this.translateText(key, fallback);
    });
    dialog.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((element) => {
      const key = element.dataset.i18nAria!;
      const fallback = (element.dataset.i18nAriaFallback ??= element.getAttribute('aria-label') ?? '');
      element.setAttribute('aria-label', this.translateText(key, fallback));
    });
  }

  protected saveCalculatedColumn(): void {
    const grid = this._grid!;
    const name = this._nameInput.value.trim();
    const calculatedExpression = this._expressionInput.value.trim();
    const calculatedType = this._typeInput.value as CalculatedColumnType;
    if (!name || !calculatedExpression) {
      (name ? this._expressionInput : this._nameInput).focus();
      return;
    }
    if (!isExpressionSyntaxValid(calculatedExpression)) {
      this._expressionError.textContent = this.translateText('CALCULATED_COLUMN_INVALID_EXPRESSION', 'Check the expression syntax.');
      this._expressionError.hidden = false;
      this._expressionInput.setAttribute('aria-invalid', 'true');
      this._expressionInput.focus();
      return;
    }
    const columns = grid.getColumns() as CalculatedColumn[];
    const existingColumn = columns.find(({ id }) => id === this._editingColumnId);
    if (this.getRestrictedReference(calculatedExpression, columns, existingColumn)) {
      this._expressionError.textContent = this.translateText(
        'CALCULATED_COLUMN_RESTRICTED_REFERENCE',
        'This expression references a column that is not allowed.'
      );
      this._expressionError.hidden = false;
      this._expressionInput.setAttribute('aria-invalid', 'true');
      this._expressionInput.focus();
      return;
    }
    this.clearExpressionError();

    const updates = {
      name: createColumnLabel(name),
      calculatedExpression,
      calculatedType,
      formatter: createCalculatedFormatter(calculatedType, existingColumn ?? {}),
    };
    if (this._editingColumnId === undefined) {
      const reservedIds = new Set(
        columns.flatMap((column) => [String(column.id), ...(column.field !== undefined ? [String(column.field)] : [])])
      );
      for (const columnExpression of [...columns.map(({ calculatedExpression }) => calculatedExpression), calculatedExpression]) {
        if (columnExpression !== undefined) {
          scanCalculatedColumnReferences(columnExpression).referenceIds.forEach((referenceId) => reservedIds.add(referenceId));
        }
      }
      let id: string;
      do {
        id = `calculated-${this._nextColumnId++}`;
      } while (reservedIds.has(id));
      const updatedColumns = [...columns];
      const sourceColumnIndex =
        this._insertAfterColumnId === undefined ? -1 : columns.findIndex(({ id: columnId }) => columnId === this._insertAfterColumnId);
      const createdColumn = { id, field: id, ...updates };
      this._runtimeCalculatedColumns.set(id, createdColumn);
      updatedColumns.splice(sourceColumnIndex >= 0 ? sourceColumnIndex + 1 : updatedColumns.length, 0, createdColumn);
      this.updateColumns(grid, updatedColumns);
    } else {
      const updatedColumns = columns.map((column) => {
        if (column.id !== this._editingColumnId) {
          return column;
        }
        const formatter = column.formatter && !generatedFormatters.has(column.formatter) ? column.formatter : updates.formatter;
        return {
          ...column,
          ...this._originalColumnOptions.get(column),
          ...updates,
          formatter,
          ...(name !== getColumnLabel(column) ? { nameKey: undefined, columnPickerLabel: undefined } : {}),
        };
      });
      const updatedRuntimeColumn = updatedColumns.find(({ id }) => id === this._editingColumnId);
      if (updatedRuntimeColumn && this._runtimeCalculatedColumns.has(this._editingColumnId)) {
        this._runtimeCalculatedColumns.set(this._editingColumnId, updatedRuntimeColumn);
      }
      this.updateColumns(grid, updatedColumns);
    }
    this._dialog?.close();
  }

  protected clearExpressionError(): void {
    if (this._expressionError) {
      this._expressionError.textContent = '';
      this._expressionError.hidden = true;
      this._expressionInput.setAttribute('aria-invalid', 'false');
    }
  }

  protected renderExpressionMirror(): void {
    const input = this._expressionInput;
    const mirror = this._expressionMirror;
    if (!input || !mirror) {
      return;
    }

    const expression = input.value;
    const fragment = document.createDocumentFragment();
    let textStart = 0;

    const appendText = (end: number) => {
      if (end > textStart) {
        fragment.appendChild(document.createTextNode(expression.slice(textStart, end)));
      }
    };

    for (let index = 0; index < expression.length;) {
      const character = expression[index];
      if (character === '"' || character === "'") {
        const stringEnd = skipFormulaString(expression, index);
        index = stringEnd < 0 ? expression.length : stringEnd;
        continue;
      }

      let token: string | undefined;
      let className: string | undefined;
      if (character === '[') {
        const closingIndex = expression.indexOf(']', index + 1);
        if (closingIndex > index + 1 && !expression.slice(index + 1, closingIndex).includes('[')) {
          token = expression.slice(index, closingIndex + 1);
          className = 'slick-calculated-column-token-reference';
        }
      } else {
        const operator = expression.slice(index).match(/^(?:<>|<=|>=|!=|==|[+\-*/^&%=<>])/);
        if (operator) {
          token = operator[0];
          className = 'slick-calculated-column-token-operator';
        }
      }

      if (token && className) {
        appendText(index);
        const span = document.createElement('span');
        span.className = className;
        span.textContent = token;
        fragment.appendChild(span);
        index += token.length;
        textStart = index;
      } else {
        index++;
      }
    }

    appendText(expression.length);
    mirror.replaceChildren(fragment);
    this.syncExpressionMirrorScroll();
  }

  protected syncExpressionMirrorScroll(): void {
    if (this._expressionMirror && this._expressionInput) {
      this._expressionMirror.scrollTop = this._expressionInput.scrollTop;
      this._expressionMirror.scrollLeft = this._expressionInput.scrollLeft;
    }
  }

  protected updateExpressionAutocomplete(): void {
    const input = this._expressionInput;
    if (!input || !this._expressionAutocomplete || !this._dialog?.open) {
      this.hideExpressionAutocomplete();
      return;
    }

    const expression = input.value;
    const caret = input.selectionStart ?? expression.length;
    if (isFormulaPositionInString(expression, caret)) {
      this.hideExpressionAutocomplete();
      return;
    }

    const openingBracket = expression.lastIndexOf('[', caret - 1);
    if (openingBracket >= 0) {
      const closingBracket = expression.indexOf(']', openingBracket + 1);
      const query = expression.slice(openingBracket + 1, caret);
      if ((closingBracket < 0 || closingBracket >= caret) && !query.includes('[') && !/[\r\n]/.test(query)) {
        const calculatedColumn = ((this._grid?.getColumns() ?? []) as CalculatedColumn[]).find(({ id }) => id === this._editingColumnId);
        const columnSuggestions = this.getReferenceableColumns(calculatedColumn)
          .map((column) => ({
            id: column.id,
            label: getColumnLabel(column),
          }))
          .filter(
            ({ id, label }) =>
              label.toLowerCase().startsWith(query.toLowerCase()) || String(id).toLowerCase().startsWith(query.toLowerCase())
          )
          .sort((a, b) => a.label.localeCompare(b.label))
          .slice(0, 12)
          .map(({ id, label }) => {
            const insertText = `[${id}]`;
            return {
              label,
              insertText,
              replaceStart: openingBracket,
              replaceEnd: closingBracket >= caret ? closingBracket + 1 : caret,
              caretOffset: insertText.length,
            };
          });

        if (columnSuggestions.length) {
          this.showExpressionSuggestions(columnSuggestions);
          return;
        }
      }
    }

    const textBeforeCaret = expression.slice(0, caret);
    const functionMatch = textBeforeCaret.match(/[A-Za-z_][A-Za-z0-9_]*$/);
    if (!functionMatch) {
      this.hideExpressionAutocomplete();
      return;
    }

    const functionPrefix = functionMatch[0];
    const replaceStart = caret - functionPrefix.length;
    const previousCharacter = expression[replaceStart - 1] ?? '';
    if (previousCharacter && /[A-Za-z0-9_\]]/.test(previousCharacter)) {
      this.hideExpressionAutocomplete();
      return;
    }

    const textAfterCaret = expression.slice(caret);
    const trimmedAfterCaret = textAfterCaret.trimStart();
    const whitespaceAfterCaret = textAfterCaret.length - trimmedAfterCaret.length;
    const openingParenAlreadyExists = trimmedAfterCaret.startsWith('(');
    const functionSuggestions = functions
      .filter((functionName) => functionName.toUpperCase().startsWith(functionPrefix.toUpperCase()))
      .slice(0, 12)
      .map((functionName) => ({
        label: functionName,
        insertText: `${functionName}${openingParenAlreadyExists ? '' : '()'}`,
        replaceStart,
        replaceEnd: caret,
        caretOffset: openingParenAlreadyExists ? functionName.length + whitespaceAfterCaret + 1 : functionName.length + 1,
      }));

    if (functionSuggestions.length) {
      this.showExpressionSuggestions(functionSuggestions);
    } else {
      this.hideExpressionAutocomplete();
    }
  }

  protected showExpressionSuggestions(suggestions: ExpressionSuggestion[]): void {
    this._expressionSuggestions = suggestions;
    this._selectedExpressionSuggestionIndex = 0;
    this.renderExpressionSuggestions();
  }

  protected renderExpressionSuggestions(): void {
    const autocomplete = this._expressionAutocomplete;
    const input = this._expressionInput;
    autocomplete.replaceChildren(
      ...this._expressionSuggestions.map((suggestion, index) => {
        const option = document.createElement('div');
        option.id = `${autocomplete.id}-option-${index}`;
        option.className = index === this._selectedExpressionSuggestionIndex ? 'selected' : '';
        option.setAttribute('role', 'option');
        option.setAttribute('aria-selected', String(index === this._selectedExpressionSuggestionIndex));
        option.dataset.expressionSuggestionIndex = String(index);
        option.title = suggestion.insertText;
        option.textContent = suggestion.label;
        return option;
      })
    );
    autocomplete.hidden = this._expressionSuggestions.length === 0;
    input.setAttribute('aria-expanded', String(this._expressionSuggestions.length > 0));
    if (this._expressionSuggestions.length) {
      input.setAttribute('aria-activedescendant', `${autocomplete.id}-option-${this._selectedExpressionSuggestionIndex}`);
    }
  }

  protected hideExpressionAutocomplete(): void {
    this._expressionSuggestions = [];
    this._selectedExpressionSuggestionIndex = 0;
    if (this._expressionAutocomplete) {
      this._expressionAutocomplete.hidden = true;
      this._expressionAutocomplete.replaceChildren();
    }
    this._expressionInput?.setAttribute('aria-expanded', 'false');
    this._expressionInput?.removeAttribute('aria-activedescendant');
  }

  protected handleExpressionAutocompleteKeyDown(event: KeyboardEvent): boolean {
    if (this._expressionAutocomplete?.hidden || this._expressionSuggestions.length === 0) {
      return false;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      event.stopPropagation();
      const count = this._expressionSuggestions.length;
      this._selectedExpressionSuggestionIndex =
        (this._selectedExpressionSuggestionIndex + (event.key === 'ArrowDown' ? 1 : count - 1)) % count;
      this.renderExpressionSuggestions();
      return true;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      event.stopPropagation();
      this.selectExpressionSuggestion(this._selectedExpressionSuggestionIndex);
      return true;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.hideExpressionAutocomplete();
      return true;
    }

    if (event.key === 'Tab') {
      this.hideExpressionAutocomplete();
    }
    return false;
  }

  protected selectExpressionSuggestion(index: number): void {
    const suggestion = this._expressionSuggestions[index];
    if (!suggestion) {
      return;
    }

    const input = this._expressionInput;
    input.setRangeText(suggestion.insertText, suggestion.replaceStart, suggestion.replaceEnd, 'end');
    this.hideExpressionAutocomplete();
    this.renderExpressionMirror();
    this.clearExpressionError();
    input.focus();
    const caret = suggestion.replaceStart + suggestion.caretOffset;
    input.setSelectionRange(caret, caret);
    this.updateExpressionAutocomplete();
  }

  /** Remove a calculated column by ID. Source columns and unknown IDs are ignored. */
  removeCalculatedColumn(columnId: string | number): void {
    const grid = this._grid;
    const column = (grid?.getColumns() as CalculatedColumn[] | undefined)?.find(
      (entry) => entry.id === columnId && entry.calculatedExpression !== undefined
    );
    if (column && grid?.getEditorLock()?.commitCurrentEdit()) {
      const columns = grid.getColumns() as CalculatedColumn[];
      const referencedIds = new Set([String(column.id), ...(column.field === undefined ? [] : [String(column.field)])]);
      const dependentColumns = columns.filter(
        (entry) =>
          entry.id !== column.id &&
          entry.calculatedExpression !== undefined &&
          scanCalculatedColumnReferences(entry.calculatedExpression).referenceIds.some((id) => referencedIds.has(id))
      );
      const shouldCancel =
        dependentColumns.length > 0 &&
        this._options.onBeforeRemoveCalculatedColumn?.({ column, dependentColumns, grid } satisfies CalculatedColumnRemovalParams) ===
          false;
      if (shouldCancel) {
        return;
      }
      this._runtimeCalculatedColumns.delete(columnId);
      this.updateColumns(
        grid,
        columns.filter((entry) => entry.id !== columnId)
      );
    }
  }

  protected getReferenceableColumns(calculatedColumn?: CalculatedColumn): CalculatedColumn[] {
    return ((this._grid?.getColumns() ?? []) as CalculatedColumn[]).filter(
      (column) =>
        !column.excludeFromHeaderMenu &&
        !column.excludeFromColumnPicker &&
        column.id !== calculatedColumn?.id &&
        this.isColumnReferenceable(column, calculatedColumn)
    );
  }

  protected isColumnReferenceable(column: CalculatedColumn, calculatedColumn?: CalculatedColumn): boolean {
    const callback = this._options.isColumnReferenceable;
    return !callback || callback({ column, calculatedColumn, grid: this._grid! } satisfies CalculatedColumnReferenceParams);
  }

  protected getRestrictedReference(
    expression: string,
    columns: CalculatedColumn[],
    calculatedColumn?: CalculatedColumn
  ): CalculatedColumn | undefined {
    let restrictedColumn: CalculatedColumn | undefined;
    for (const referenceId of scanCalculatedColumnReferences(expression).referenceIds) {
      const referencedColumn = columns.find(({ id }) => String(id) === referenceId);
      if (referencedColumn && !this.isColumnReferenceable(referencedColumn, calculatedColumn)) {
        restrictedColumn = referencedColumn;
        break;
      }
    }
    return restrictedColumn;
  }

  protected updateColumns(grid: SlickGrid, columns: CalculatedColumn[]): void {
    if (this._extensionService) {
      this._extensionService.renderColumnHeaders(columns, true);
    } else {
      grid.setColumns(columns);
    }
  }
}
