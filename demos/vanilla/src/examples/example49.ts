import { CalculatedColumnsPlugin, type CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';
import {
  Aggregators,
  Editors,
  Filters,
  GroupTotalFormatters,
  type Column,
  type Formatter,
  type GridOption,
  type Grouping,
} from '@slickgrid-universal/common';
import { ExcelExportService } from '@slickgrid-universal/excel-export';
import { FormulaService } from '@slickgrid-universal/formula-editor';
import { Slicker, type SlickVanillaGridBundle } from '@slickgrid-universal/vanilla-bundle';

import { ExampleGridOptions } from './example-grid-options.js';
import './example49.scss';

interface OrderRow {
  id: number;
  orderId: number;
  productName: string;
  category: string;
  quantity: number;
  unitPrice: number;
}

type OrderColumn = Column & CalculatedColumnDefinition;

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const currencyFormatter: Formatter<OrderRow> = (_row, _cell, value) => (typeof value === 'number' ? currency.format(value) : value);
const currencyExcelExportOptions = { style: { format: '$#,##0.00;[Red]($#,##0.00)' } };
const orderCategories = ['Bakery', 'Beverages', 'Condiments', 'Dairy', 'Equipment', 'Pantry', 'Produce', 'Seafood'];
const categoryFilterCollection = orderCategories.map((category) => ({ value: category, label: category }));
const gridStateStorageKey = 'slickgrid-universal-calculated-columns-grid-state';

export default class Example49 {
  private gridBundle?: SlickVanillaGridBundle;
  private _darkMode = false;
  private calculatedColumnsPlugin = new CalculatedColumnsPlugin();
  private excelExportService = new ExcelExportService();
  private formulaService = new FormulaService({
    autoAssignEditor: false,
    customFunctions: {
      TAX_RATE: () => Number(this.taxRate) / 100,
    },
  });
  taxRate = 15;

  attached() {
    const savedGridState = this.readSavedGridState();
    const columns: OrderColumn[] = [
      {
        id: 'orderId',
        name: 'Order ID',
        field: 'orderId',
        type: 'number',
        width: 100,
        filterable: true,
      },
      {
        id: 'productName',
        name: 'Product Name',
        field: 'productName',
        minWidth: 170,
        width: 190,
        filterable: true,
      },
      {
        id: 'category',
        name: 'Category',
        field: 'category',
        width: 140,
        filterable: true,
        filter: { model: Filters.multipleSelect, collection: categoryFilterCollection },
      },
      {
        id: 'quantity',
        name: 'Quantity',
        field: 'quantity',
        type: 'number',
        width: 100,
        editor: { model: Editors.float },
        filterable: true,
        filter: { model: Filters.compoundInputNumber },
        groupTotalsFormatter: GroupTotalFormatters.sumTotalsBold,
      },
      {
        id: 'unitPrice',
        name: 'Unit Price',
        field: 'unitPrice',
        type: 'number',
        width: 140,
        editor: { model: Editors.float, decimal: 2 },
        formatter: currencyFormatter,
        excelExportOptions: currencyExcelExportOptions,
        filterable: true,
        filter: { model: Filters.compoundInputNumber },
      },
      {
        id: 'grossAmount',
        name: 'Gross Amount',
        field: 'grossAmount',
        calculatedExpression: '[quantity] * [unitPrice]',
        calculatedType: 'currency',
        params: { maxDecimal: 2 },
        excelExportOptions: currencyExcelExportOptions,
        width: 140,
        filterable: true,
        filter: { model: Filters.compoundInputNumber, type: 'number' },
        groupTotalsFormatter: GroupTotalFormatters.sumTotalsDollarBold,
      },
      {
        id: 'taxAmount',
        name: 'Tax Amount',
        field: 'taxAmount',
        calculatedExpression: '[grossAmount] * TAX_RATE()',
        calculatedType: 'currency',
        params: { maxDecimal: 2 },
        excelExportOptions: currencyExcelExportOptions,
        width: 130,
        filterable: true,
        filter: { model: Filters.compoundInputNumber, type: 'number' },
        groupTotalsFormatter: GroupTotalFormatters.sumTotalsDollarBold,
      },
      {
        id: 'totalAmount',
        name: 'Total Amount',
        field: 'totalAmount',
        calculatedExpression: '[grossAmount] + [taxAmount]',
        calculatedType: 'currency',
        params: { maxDecimal: 2 },
        excelExportOptions: currencyExcelExportOptions,
        width: 140,
        filterable: true,
        filter: { model: Filters.compoundInputNumber, type: 'number' },
        groupTotalsFormatter: GroupTotalFormatters.sumTotalsDollarBold,
        formatter: (_row, _cell, value) => {
          const formattedValue = document.createElement('span');
          formattedValue.className = 'calculated-columns-total-value';
          if (typeof value === 'number' && value > 200) {
            formattedValue.classList.add('calculated-columns-total-value--high');
          }
          formattedValue.textContent = typeof value === 'number' ? currency.format(value) : String(value ?? '');
          return formattedValue;
        },
        calculatedHeaderRenderer: ({ column }) => {
          const label = document.createElement('span');
          label.className = 'calculated-columns-total-title';
          label.style.color = 'MediumSeaGreen';
          label.textContent = typeof column.name === 'string' ? column.name : (column.name?.textContent ?? String(column.id));
          return label;
        },
      },
      {
        id: 'budgetStatus',
        name: 'Budget Status',
        field: 'budgetStatus',
        calculatedExpression: 'IF([totalAmount] > 200, "Over Budget", "Within Budget")',
        calculatedType: 'text',
        width: 155,
        filterable: true,
      },
    ];
    const rows: OrderRow[] = [
      { id: 1001, orderId: 1001, productName: 'Chai', category: 'Beverages', quantity: 3, unitPrice: 71.02 },
      { id: 1002, orderId: 1002, productName: 'Green Tea', category: 'Beverages', quantity: 6, unitPrice: 15.25 },
      { id: 1003, orderId: 1003, productName: 'Espresso Beans', category: 'Beverages', quantity: 4, unitPrice: 22.5 },
      { id: 1004, orderId: 1004, productName: 'Lemon Cordial', category: 'Beverages', quantity: 2, unitPrice: 18.75 },
      { id: 1005, orderId: 1005, productName: 'Spice Blend', category: 'Condiments', quantity: 9, unitPrice: 8.99 },
      { id: 1006, orderId: 1006, productName: 'Chili Sauce', category: 'Condiments', quantity: 1, unitPrice: 12.49 },
      { id: 1007, orderId: 1007, productName: 'Olive Oil', category: 'Condiments', quantity: 5, unitPrice: 14.4 },
      { id: 1008, orderId: 1008, productName: 'Orchard Apples', category: 'Produce', quantity: 7, unitPrice: 3.25 },
      { id: 1009, orderId: 1009, productName: 'Blue Cheese', category: 'Dairy', quantity: 3, unitPrice: 12.8 },
      { id: 1010, orderId: 1010, productName: 'Sourdough Loaf', category: 'Bakery', quantity: 2, unitPrice: 6.75 },
      { id: 1011, orderId: 1011, productName: 'Coffee Beans', category: 'Beverages', quantity: 8, unitPrice: 18.95 },
      { id: 1012, orderId: 1012, productName: 'Tomato Relish', category: 'Condiments', quantity: 4, unitPrice: 5.5 },
      { id: 1013, orderId: 1013, productName: 'Maple Syrup', category: 'Pantry', quantity: 2, unitPrice: 9.4 },
      { id: 1014, orderId: 1014, productName: 'Smoked Salmon', category: 'Seafood', quantity: 1, unitPrice: 24.99 },
      { id: 1015, orderId: 1015, productName: 'Yogurt Cups', category: 'Dairy', quantity: 12, unitPrice: 1.2 },
      { id: 1016, orderId: 1016, productName: 'Pasta Shells', category: 'Pantry', quantity: 6, unitPrice: 2.8 },
      { id: 1017, orderId: 1017, productName: 'Trail Mix', category: 'Pantry', quantity: 5, unitPrice: 7.95 },
      { id: 1018, orderId: 1018, productName: 'Citrus Basket', category: 'Produce', quantity: 3, unitPrice: 11.75 },
      { id: 1019, orderId: 1019, productName: 'Breakfast Oats', category: 'Pantry', quantity: 10, unitPrice: 4.25 },
      { id: 1020, orderId: 1020, productName: 'Coffee Maker', category: 'Equipment', quantity: 1, unitPrice: 1299 },
    ];

    this.gridBundle = new Slicker.GridBundle(
      document.querySelector('.grid49') as HTMLDivElement,
      columns,
      {
        ...ExampleGridOptions,
        ...(savedGridState ? { presets: savedGridState } : {}),
        darkMode: this._darkMode,
        autoResize: { container: '.demo-container' },
        editable: true,
        enableCellNavigation: true,
        enableExcelCopyBuffer: true,
        enableExcelExport: true,
        enableFiltering: true,
        autoEdit: false,
        enableSorting: false,
        defaultColumnWidth: 120,
        gridHeight: 500,
        externalResources: [this.calculatedColumnsPlugin, this.formulaService, this.excelExportService],
      },
      rows
    );
  }

  groupByCategory() {
    this.gridBundle?.dataView?.setGrouping({
      getter: 'category',
      formatter: (group) => `Category: ${group.value} <span class="color-primary">(${group.count} orders)</span>`,
      comparer: (a, b) => String(a.value).localeCompare(String(b.value)),
      aggregators: [
        new Aggregators.Sum('quantity'),
        this.calculatedColumnsPlugin.createGroupingAggregator(new Aggregators.Sum('grossAmount')),
        this.calculatedColumnsPlugin.createGroupingAggregator(new Aggregators.Sum('taxAmount')),
        this.calculatedColumnsPlugin.createGroupingAggregator(new Aggregators.Sum('totalAmount')),
      ],
      aggregateCollapsed: false,
      lazyTotalsCalculation: false,
    } as Grouping);
    this.gridBundle?.dataView?.refresh();
  }

  clearGrouping() {
    this.gridBundle?.dataView?.setGrouping([]);
  }

  exportToExcel(exportFxAsFormula = false) {
    this.excelExportService.exportToExcel({
      filename: exportFxAsFormula ? 'calculated-columns-formulas' : 'calculated-columns-example',
      format: 'xlsx',
      exportFxAsFormula,
    });
  }

  saveGridState() {
    const gridState = this.gridBundle?.gridStateService.getCurrentGridState(true);
    if (gridState) {
      window.sessionStorage.setItem(gridStateStorageKey, JSON.stringify(gridState));
    }
  }

  updateTaxRate() {
    this.calculatedColumnsPlugin.clearCache();
    this.gridBundle?.dataView?.refresh();
    this.gridBundle?.slickGrid?.invalidate();
    this.gridBundle?.slickGrid?.render();
  }

  dispose() {
    this.gridBundle?.dispose();
    document.querySelector('.demo-container')?.classList.remove('dark-mode');
    document.body.setAttribute('data-theme', 'light');
  }

  private readSavedGridState(): GridOption['presets'] | undefined {
    const savedState = window.sessionStorage.getItem(gridStateStorageKey);
    if (!savedState) {
      return undefined;
    }
    try {
      return JSON.parse(savedState) as GridOption['presets'];
    } catch {
      window.sessionStorage.removeItem(gridStateStorageKey);
      return undefined;
    }
  }

  toggleDarkMode() {
    this._darkMode = !this._darkMode;
    if (this._darkMode) {
      document.body.setAttribute('data-theme', 'dark');
      document.querySelector('.demo-container')?.classList.add('dark-mode');
    } else {
      document.body.setAttribute('data-theme', 'light');
      document.querySelector('.demo-container')?.classList.remove('dark-mode');
    }
    if (this.gridBundle) {
      this.gridBundle.options = { ...this.gridBundle.options, darkMode: this._darkMode };
      const grid = this.gridBundle.slickGrid;
      grid?.setOptions({ darkMode: this._darkMode });
      grid?.getContainerNode()?.classList.toggle('slick-dark-mode', this._darkMode);
    }
  }
}
