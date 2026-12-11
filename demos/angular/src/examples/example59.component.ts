import { Component, OnDestroy, ViewEncapsulation } from '@angular/core';
import { ExcelExportService } from '@slickgrid-universal/excel-export';
import { FormulaService, type FormulaCustomFunctionParams, type FormulaStoreSnapshot } from '@slickgrid-universal/formula-editor';
import { TextExportService } from '@slickgrid-universal/text-export';
import {
  Aggregators,
  AngularSlickgridComponent,
  Editors,
  Formatters,
  GroupTotalFormatters,
  type AngularGridInstance,
  type Column,
  type ExcelGroupValueParserArgs,
  type Formatter,
  type GridOption,
  type GridState,
  type Grouping,
  type SlickGrid,
  type SlickGroupTotals,
} from 'angular-slickgrid';

interface GroceryItem {
  id: number;
  name: string;
  qty: number;
  price: number;
  taxable: boolean;
  subTotal: number | string;
  taxes: number | string;
  total: number | string;
  customSum?: number | string;
}

interface SavedFormulaDemoState {
  gridState: GridState;
  formulas: FormulaStoreSnapshot;
  dataset: GroceryItem[];
}

const stateKey = 'example59-formula-state';
const restoreKey = 'example59-formula-restore';

@Component({
  templateUrl: './example59.component.html',
  styleUrls: ['./example59.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [AngularSlickgridComponent],
})
export class Example59Component implements OnDestroy {
  showFallback = false;
  taxRate = 7.5;
  private isDarkMode = false;
  private isDataGrouped = false;
  private editorMode = 'formula';
  private headerResetTimer: ReturnType<typeof setTimeout> | undefined;
  private angularGrid?: AngularGridInstance;
  private fallbackAngularGrid?: AngularGridInstance;
  private saved = this.readSavedState();
  formulaService = new FormulaService({
    customFunctions: { CUSTOMSUM: { func: this.customSum } },
    excelCustomFunctions: [{ name: 'CUSTOMSUM', args: ['values'], body: 'SUM(values)' }],
  });
  excelExportService = new ExcelExportService();
  private textExportService = new TextExportService();
  private fallbackFormulaService = new FormulaService();
  private customEditableInputFormatter: Formatter = (_row, _cell, value, columnDef, _dataContext, grid: SlickGrid) => {
    const options = grid.getOptions();
    const editable =
      options.editable && !!(columnDef.editor || columnDef.editorClass || (columnDef.allowFormula && options.enableFormulas));
    value = value === null || value === undefined ? '' : value;
    const elm = document.createElement('div');
    elm.className = 'editing-field';
    if (value instanceof HTMLElement) {
      elm.appendChild(value);
    } else {
      elm.textContent = value;
    }
    return editable ? elm : value;
  };
  private excelGroupCellParser = (totals: SlickGroupTotals, { columnDef, excelFormatId, dataRowIdx }: ExcelGroupValueParserArgs) => {
    const colOffset = 0;
    const rowOffset = 3;
    const priceIdx = this.angularGrid?.slickGrid?.getColumnIndex('price') || 0;
    const qtyIdx = this.angularGrid?.slickGrid?.getColumnIndex('qty') || 0;
    const taxesIdx = this.angularGrid?.slickGrid?.getColumnIndex('taxes') || 0;
    const subTotalIdx = this.angularGrid?.slickGrid?.getColumnIndex('subTotal') || 0;
    const totalIdx = this.angularGrid?.slickGrid?.getColumnIndex('total') || 0;
    const groupItemCount = totals?.group?.count || 0;
    const excelColumns = new Map([
      ['price', priceIdx],
      ['qty', qtyIdx],
      ['subTotal', subTotalIdx],
      ['taxes', taxesIdx],
      ['total', totalIdx],
    ]);
    const columnIndex = excelColumns.get(String(columnDef.id)) ?? 0;
    const excelCol = String.fromCharCode('A'.charCodeAt(0) + columnIndex - colOffset);

    return {
      value: `SUM(${excelCol}${dataRowIdx + rowOffset - groupItemCount}:${excelCol}${dataRowIdx + rowOffset - 1})`,
      metadata: { type: 'formula', style: excelFormatId },
    };
  };

  columns: Column<GroceryItem>[] = [
    {
      id: 'sel',
      name: '#',
      field: 'id',
      headerCssClass: 'header-centered',
      cssClass: 'cell-unselectable',
      excludeFromExport: true,
      maxWidth: 30,
    },
    {
      id: 'name',
      name: 'Name',
      field: 'name',
      sortable: true,
      width: 140,
      filterable: true,
      excelExportOptions: { width: 18 },
    },
    {
      id: 'price',
      name: 'Price',
      field: 'price',
      type: 'number',
      editor: { model: Editors.float, decimal: 2 },
      sortable: true,
      width: 70,
      filterable: true,
      formatter: Formatters.dollar,
      groupTotalsFormatter: GroupTotalFormatters.sumTotalsDollarBold,
      groupTotalsExcelExportOptions: {
        style: {
          font: { bold: true, size: 11.5 },
          format: '$0.00',
          border: { top: { color: 'FF747474', style: 'thick' } },
        },
        valueParserCallback: this.excelGroupCellParser,
      },
    },
    {
      id: 'qty',
      name: 'Quantity',
      field: 'qty',
      type: 'number',
      groupTotalsFormatter: GroupTotalFormatters.sumTotalsBold,
      groupTotalsExcelExportOptions: {
        style: {
          font: { bold: true, size: 11.5 },
          border: { top: { color: 'FF747474', style: 'thick' } },
        },
        valueParserCallback: this.excelGroupCellParser,
      },
      params: { minDecimal: 0, maxDecimal: 0 },
      editor: { model: Editors.integer },
      sortable: true,
      width: 60,
      filterable: true,
    },
    {
      id: 'subTotal',
      name: 'Sub-Total',
      field: 'subTotal',
      cssClass: 'text-sub-total',
      type: 'number',
      sortable: true,
      width: 120,
      filterable: true,
      allowFormula: true,
      formatter: Formatters.dollar,
      groupTotalsFormatter: GroupTotalFormatters.sumTotalsDollarBold,
      excelExportOptions: {
        style: {
          font: { outline: false, italic: true, color: 'FF215073' },
          format: '$0.00',
        },
        width: 12,
      },
      groupTotalsExcelExportOptions: {
        style: {
          font: { bold: true, italic: true, size: 11.5 },
          format: '$0.00',
          border: { top: { color: 'FF747474', style: 'thick' } },
        },
        valueParserCallback: this.excelGroupCellParser,
      },
    },
    {
      id: 'taxable',
      name: 'Taxable',
      field: 'taxable',
      cssClass: 'text-center',
      sortable: true,
      width: 60,
      filterable: true,
      // Important: export raw boolean values for formula interoperability in Excel.
      // If formatter output is exported (checkmark/icon/string), IF(Fx=TRUE, ...) formulas evaluate incorrectly.
      exportWithFormatter: false,
      formatter: Formatters.checkmarkMaterial,
      excelExportOptions: {
        style: {
          alignment: { horizontal: 'center' },
        },
        valueParserCallback: (val, { excelFormatId }) => ({
          value: String(val).toLowerCase() === 'true',
          metadata: { style: excelFormatId },
        }),
      },
    },
    {
      id: 'taxes',
      name: 'Taxes',
      field: 'taxes',
      cssClass: 'text-taxes',
      type: 'number',
      sortable: true,
      width: 90,
      filterable: true,
      allowFormula: true,
      formatter: Formatters.dollar,
      groupTotalsFormatter: GroupTotalFormatters.sumTotalsDollarBold,
      excelExportOptions: {
        style: {
          font: { outline: false, italic: true, color: 'FFC65911' },
          format: '$0.00',
        },
        width: 12,
      },
      groupTotalsExcelExportOptions: {
        style: {
          font: { bold: true, italic: true, color: 'FFC65911', size: 11.5 },
          format: '$0.00',
          border: { top: { color: 'FF747474', style: 'thick' } },
        },
        valueParserCallback: this.excelGroupCellParser,
      },
    },
    {
      id: 'total',
      name: 'Total',
      field: 'total',
      type: 'number',
      sortable: true,
      width: 90,
      filterable: true,
      cssClass: 'text-total',
      allowFormula: true,
      formatter: Formatters.dollar,
      groupTotalsFormatter: GroupTotalFormatters.sumTotalsDollarBold,
      excelExportOptions: {
        style: {
          font: { outline: false, bold: true, color: 'FF005A9E' },
          format: '$0.00',
        },
        width: 12,
      },
      groupTotalsExcelExportOptions: {
        style: {
          font: { bold: true, color: 'FF005A9E', size: 12 },
          format: '$0.00',
          border: { top: { color: 'FF747474', style: 'thick' } },
        },
        valueParserCallback: this.excelGroupCellParser,
      },
    },
    {
      id: 'customSum',
      name: 'Custom Sum',
      field: 'customSum',
      type: 'number',
      sortable: true,
      width: 115,
      filterable: true,
      cssClass: 'text-total',
      allowFormula: true,
      formatter: Formatters.dollar,
      excelExportOptions: {
        style: {
          font: { outline: false, bold: true, color: 'FF6A1B9A' },
          format: '$0.00',
        },
        width: 14,
      },
    },
  ];

  gridOptions: GridOption = {
    autoAddCustomEditorFormatter: this.customEditableInputFormatter,
    ...(this.saved ? { presets: this.saved.gridState } : {}),
    darkMode: this.isDarkMode,
    gridHeight: 470,
    gridWidth: 1080,
    enableCellNavigation: true,
    autoEdit: false,
    autoCommitEdit: true,
    editable: true,
    rowHeight: 38,
    formatterOptions: {
      maxDecimal: 2,
      minDecimal: 2,
    },
    enableGrouping: true,
    enableFormulas: true,
    enableExcelExport: true,
    enableTextExport: true,
    externalResources: [this.excelExportService, this.textExportService, this.formulaService],
    excelExportOptions: {
      filename: 'grocery-list-formula-service',
      sanitizeDataExport: true,
      sheetName: 'Grocery List Formula Editor',
      columnHeaderStyle: {
        font: { color: 'FFFFFFFF' },
        fill: { type: 'pattern', patternType: 'solid', fgColor: 'FF4a6c91' },
      },
      customExcelHeader: (workbook, sheet) => {
        const excelFormat = workbook.getStyleSheet().createFormat({
          font: { size: 18, fontName: 'Calibri', bold: true, color: 'FFFFFFFF' },
          alignment: { wrapText: true, horizontal: 'center' },
          fill: { type: 'pattern', patternType: 'solid', fgColor: 'FF203764' },
        });
        sheet.setRowInstructions(0, { height: 40 });

        const customTitle = 'Grocery Shopping List (Formula Editor)';
        const lastCellMerge = this.isDataGrouped ? 'I1' : 'H1';
        sheet.mergeCells('A1', lastCellMerge);
        sheet.data.push([{ value: customTitle, metadata: { style: excelFormat.id } }]);
      },
    },
    enableSelection: true,
    selectionOptions: {
      selectionType: 'mixed',
    },
  };
  dataset: GroceryItem[] = this.saved?.dataset ?? this.createDataset();

  fallbackColumns: Column[] = [
    { id: 'value', name: 'Value', field: 'value', width: 150 },
    { id: 'total', name: 'Formula', field: 'total', width: 200, allowFormula: true },
  ];
  fallbackDataset = [
    { id: 1, value: 2, total: '=SUM(A1:A3)' },
    { id: 2, value: 3, total: '' },
    { id: 3, value: 4, total: '' },
  ];
  fallbackOptions: GridOption = {
    autoEdit: false,
    darkMode: this.isDarkMode,
    editable: true,
    enableCellNavigation: true,
    enableFormulas: true,
    enableSelection: false,
    externalResources: [this.fallbackFormulaService],
    gridHeight: 180,
    gridWidth: 400,
  };

  private customSum({ values }: FormulaCustomFunctionParams): number {
    return values.reduce<number>((total, value) => {
      const number = Number(value);
      return total + (Number.isFinite(number) ? number : 0);
    }, 0);
  }

  private createDataset(): GroceryItem[] {
    const rows: Array<[string, number, number, boolean]> = [
      ['Oranges', 2.22, 4, false],
      ['Apples', 1.55, 3, false],
      ['Honeycomb Cereals', 4.55, 2, true],
      ['Raisins', 0.23, 77, false],
      ['Corn Flake Cereals', 6.62, 1, true],
      ['Tomatoes', 1.88, 3, false],
      ['Butter', 3.33, 1, false],
      ['BBQ Chicken', 12.33, 1, false],
      ['Chicken Wings', 0.53, 12, true],
      ['Drinkable Yogurt', 1.22, 6, true],
      ['Milk', 3.11, 3, true],
    ];
    return rows.map(([name, price, qty, taxable], index) => {
      const row = index + 1;
      return {
        id: row,
        name,
        price,
        qty,
        taxable,
        subTotal: `=C${row}*D${row}`,
        taxes: `=IF(F${row}=TRUE,E${row}*0.075,0)`,
        total: `=E${row}+G${row}`,
        customSum: `=CUSTOMSUM(C${row}:D${row})`,
      };
    });
  }

  private readSavedState(): SavedFormulaDemoState | undefined {
    const shouldRestore = sessionStorage.getItem(restoreKey) === '1';
    sessionStorage.removeItem(restoreKey);
    const savedText = shouldRestore ? sessionStorage.getItem(stateKey) : null;
    return savedText ? (JSON.parse(savedText) as SavedFormulaDemoState) : undefined;
  }

  private invalidateAll() {
    this.angularGrid?.dataView?.refresh();
    this.angularGrid?.slickGrid?.invalidate();
    this.angularGrid?.slickGrid?.render();
  }
  angularGridReady(instance: AngularGridInstance) {
    this.angularGrid = instance;
    if (this.saved) {
      this.formulaService.setFormulaStoreSnapshot(this.saved.formulas);
    } else {
      this.formulaService.syncFormulasFromDataset();
    }
    this.invalidateAll();
  }
  fallbackGridReady(instance: AngularGridInstance) {
    this.fallbackAngularGrid = instance;
    this.fallbackFormulaService.syncFormulasFromDataset();
    instance.slickGrid?.invalidate();
    instance.slickGrid?.render();
  }
  beforeEdit(event: Event, args: { column?: Column<GroceryItem> }) {
    clearTimeout(this.headerResetTimer);
    if (args.column?.id === 'subTotal' && this.editorMode === 'readonly') {
      event.preventDefault();
      return;
    }
    if (args.column?.allowFormula) {
      this.formulaService.enableExcelHeaderPrefix();
    } else {
      this.formulaService.clearFormulaReferenceHighlights();
      this.formulaService.disableExcelHeaderPrefix();
    }
  }
  beforeEditorDestroy() {
    this.formulaService.clearFormulaReferenceHighlights();
    clearTimeout(this.headerResetTimer);
    this.headerResetTimer = setTimeout(() => this.formulaService.disableExcelHeaderPrefix(), 0);
  }
  cellChanged() {
    this.formulaService.clearFormulaReferenceHighlights();
    this.formulaService.disableExcelHeaderPrefix();
    this.invalidateAll();
  }
  cellClicked(args: { cell?: number }) {
    const column = args.cell === undefined ? undefined : this.angularGrid?.slickGrid?.getColumns()[args.cell];
    if (!column?.allowFormula) {
      this.formulaService.clearFormulaReferenceHighlights();
      this.formulaService.disableExcelHeaderPrefix();
    }
  }
  private setSubTotalEditorMode() {
    const original = this.columns.find((column) => column.id === 'subTotal');
    if (!original || !this.angularGrid?.slickGrid) {
      return;
    }
    const textEditor = this.editorMode === 'text' ? Editors.text : undefined;
    this.angularGrid.slickGrid.setColumns(
      this.angularGrid.slickGrid.getColumns().map((column) =>
        column.id === 'subTotal'
          ? {
              ...column,
              formatter: original.formatter,
              params: original.params,
              editor: textEditor ? { model: textEditor } : original.editor,
              editorClass: textEditor,
            }
          : column
      )
    );
    this.invalidateAll();
  }
  loadDefaultFormulas() {
    const items = (this.angularGrid?.dataView?.getItems() as GroceryItem[] | undefined) ?? this.dataset;
    items.forEach((item, index) => {
      const row = index + 1;
      item.subTotal = `=C${row}*D${row}`;
      item.taxes = `=IF(F${row}=TRUE,E${row}*${this.taxRate / 100},0)`;
      item.total = `=E${row}+G${row}`;
      item.customSum = `=CUSTOMSUM(C${row}:D${row})`;
    });
    this.formulaService.syncFormulasFromDataset();
  }
  updateTaxRate() {
    if (this.isDataGrouped) {
      this.groupByTaxable();
    }
    this.loadDefaultFormulas();
    this.invalidateAll();
  }
  groupByTaxable() {
    this.isDataGrouped = true;
    this.angularGrid?.dataView?.setGrouping({
      getter: 'taxable',
      formatter: (group) =>
        `Taxable: <span class="mdi ${group.value ? 'mdi-check-box-outline' : 'mdi-checkbox-blank-outline'}"></span> <span>(${group.count} items)</span>`,
      comparer: (a, b) => Number(b.value) - Number(a.value),
      aggregators: [
        new Aggregators.Sum('price'),
        new Aggregators.Sum('qty'),
        this.formulaService.createGroupingAggregator(new Aggregators.Sum('subTotal')),
        this.formulaService.createGroupingAggregator(new Aggregators.Sum('taxes')),
        this.formulaService.createGroupingAggregator(new Aggregators.Sum('total')),
      ],
      aggregateCollapsed: false,
      lazyTotalsCalculation: false,
    } as Grouping);
    this.angularGrid?.dataView?.refresh();
  }
  clearGrouping() {
    this.isDataGrouped = false;
    this.angularGrid?.dataView?.setGrouping([]);
    this.formulaService.disableExcelHeaderPrefix();
  }
  saveGridAndFormulas() {
    if (!this.angularGrid) {
      return;
    }
    const state: SavedFormulaDemoState = {
      gridState: this.angularGrid.gridStateService.getCurrentGridState(true),
      formulas: this.formulaService.getFormulaStoreSnapshot(),
      dataset: (this.angularGrid.dataView?.getItems() as GroceryItem[] | undefined) ?? this.dataset,
    };
    sessionStorage.setItem(stateKey, JSON.stringify(state));
  }
  restoreGridAndFormulas() {
    if (sessionStorage.getItem(stateKey)) {
      sessionStorage.setItem(restoreKey, '1');
      location.reload();
    }
  }
  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    document.body.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
    document.querySelector('.panel-wm-content')?.classList.toggle('dark-mode', this.isDarkMode);
    this.angularGrid?.slickGrid?.setOptions({ darkMode: this.isDarkMode });
    this.fallbackAngularGrid?.slickGrid?.setOptions({ darkMode: this.isDarkMode });
    this.gridOptions.darkMode = this.isDarkMode;
    this.fallbackOptions.darkMode = this.isDarkMode;
  }
  exportCsv() {
    this.textExportService.exportToFile({
      filename: 'grocery-formula-values',
      format: 'csv',
      exportWithFormatter: true,
      sanitizeDataExport: true,
    });
  }
  async exportPortable() {
    if (!this.angularGrid) {
      return;
    }
    const items = (this.angularGrid.dataView?.getItems() as GroceryItem[] | undefined) ?? this.dataset;
    const backups = new Map<number, string>();
    for (const item of items) {
      const formula = this.formulaService.getFormula(item.id, 'customSum');
      if (typeof formula !== 'string' || !formula.toUpperCase().includes('CUSTOMSUM(')) {
        continue;
      }
      const value = this.formulaService.getEvaluatedCellValue(item.id, 'customSum', item.customSum, item.customSum);
      backups.set(item.id, formula);
      item.customSum = value as number | string;
      this.formulaService.removeFormula(item.id, 'customSum');
    }
    try {
      await this.excelExportService.exportToExcel();
    } finally {
      for (const item of items) {
        const formula = backups.get(item.id);
        if (formula) {
          item.customSum = formula;
          this.formulaService.setFormula(item.id, 'customSum', formula);
        }
      }
      if (backups.size) {
        this.invalidateAll();
      }
    }
  }
  registerCustomSum() {
    this.formulaService.registerCustomFunction('CUSTOMSUM', { func: this.customSum });
  }
  removeCustomSum() {
    this.formulaService.unregisterCustomFunction('CUSTOMSUM');
  }
  setTaxRate(value: number) {
    this.taxRate = value;
  }
  setEditorMode(value: string) {
    this.editorMode = value;
    this.setSubTotalEditorMode();
  }
  ngOnDestroy() {
    clearTimeout(this.headerResetTimer);
    document.body.setAttribute('data-theme', 'light');
    document.querySelector('.panel-wm-content')?.classList.remove('dark-mode');
  }
}
