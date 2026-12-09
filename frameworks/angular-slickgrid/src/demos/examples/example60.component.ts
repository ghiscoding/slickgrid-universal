import { Component, OnDestroy, ViewEncapsulation } from '@angular/core';
import { CalculatedColumnsPlugin, type CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';
import { ExcelExportService } from '@slickgrid-universal/excel-export';
import { FormulaService } from '@slickgrid-universal/formula-editor';
import {
  Aggregators,
  AngularSlickgridComponent,
  Editors,
  Filters,
  GroupTotalFormatters,
  type AngularGridInstance,
  type Column,
  type Formatter,
  type GridOption,
  type Grouping,
} from '../../library';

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
const orderLines: Array<[string, string, number, number]> = [
  ['Chai', 'Beverages', 3, 71.02],
  ['Green Tea', 'Beverages', 6, 15.25],
  ['Espresso Beans', 'Beverages', 4, 22.5],
  ['Lemon Cordial', 'Beverages', 2, 18.75],
  ['Spice Blend', 'Condiments', 9, 8.99],
  ['Chili Sauce', 'Condiments', 1, 12.49],
  ['Olive Oil', 'Condiments', 5, 14.4],
  ['Orchard Apples', 'Produce', 7, 3.25],
  ['Blue Cheese', 'Dairy', 3, 12.8],
  ['Sourdough Loaf', 'Bakery', 2, 6.75],
  ['Coffee Beans', 'Beverages', 8, 18.95],
  ['Tomato Relish', 'Condiments', 4, 5.5],
  ['Maple Syrup', 'Pantry', 2, 9.4],
  ['Smoked Salmon', 'Seafood', 1, 24.99],
  ['Yogurt Cups', 'Dairy', 12, 1.2],
  ['Pasta Shells', 'Pantry', 6, 2.8],
  ['Trail Mix', 'Pantry', 5, 7.95],
  ['Citrus Basket', 'Produce', 3, 11.75],
  ['Breakfast Oats', 'Pantry', 10, 4.25],
  ['Coffee Maker', 'Equipment', 1, 1299],
];
const gridStateStorageKey = 'slickgrid-universal-calculated-columns-grid-state';

@Component({
  templateUrl: './example60.component.html',
  styleUrls: ['./example60.component.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [AngularSlickgridComponent],
})
export default class Example60Component implements OnDestroy {
  private calculatedColumnsPlugin = new CalculatedColumnsPlugin();
  excelExportService = new ExcelExportService();
  taxRate = 15;
  private isDarkMode = false;
  private angularGrid?: AngularGridInstance;
  private formulaService = new FormulaService({ customFunctions: { TAX_RATE: () => this.taxRate / 100 } });
  columns: OrderColumn[] = [
    { id: 'orderId', name: 'Order ID', field: 'orderId', type: 'number', width: 100, filterable: true },
    { id: 'productName', name: 'Product Name', field: 'productName', minWidth: 170, width: 190, filterable: true },
    {
      id: 'category',
      name: 'Category',
      field: 'category',
      width: 140,
      filterable: true,
      filter: { model: Filters.multipleSelect, collection: orderCategories.map((category) => ({ value: category, label: category })) },
    },
    {
      id: 'quantity',
      name: 'Quantity',
      field: 'quantity',
      type: 'number',
      width: 100,
      editor: { model: Editors.float },
      filterable: true,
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
        const element = document.createElement('span');
        element.className = 'calculated-columns-total-value';
        if (typeof value === 'number' && value > 200) {
          element.classList.add('calculated-columns-total-value--high');
        }
        element.textContent = typeof value === 'number' ? currency.format(value) : String(value ?? '');
        return element;
      },
      calculatedHeaderRenderer: ({ column }) => {
        const label = document.createElement('span');
        label.textContent = String(column.name ?? column.id);
        label.className = 'calculated-columns-total-title';
        label.style.color = 'MediumSeaGreen';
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
  dataset: OrderRow[] = orderLines.map(([productName, category, quantity, unitPrice], index) => ({
    id: 1001 + index,
    orderId: 1001 + index,
    productName,
    category,
    quantity,
    unitPrice,
  }));
  private savedGridState = this.readSavedGridState();
  gridOptions: GridOption = {
    autoResize: { container: '#demo-container' },
    ...(this.savedGridState ? { presets: this.savedGridState } : {}),
    darkMode: this.isDarkMode,
    editable: true,
    enableAutoResize: true,
    enableCellNavigation: true,
    enableExcelCopyBuffer: true,
    enableExcelExport: true,
    enableFiltering: true,
    enableSorting: false,
    externalResources: [this.calculatedColumnsPlugin, this.formulaService, this.excelExportService],
    gridHeight: 500,
  };

  gridReady(instance: AngularGridInstance) {
    this.angularGrid = instance;
  }
  groupByCategory() {
    this.angularGrid?.dataView?.setGrouping({
      getter: 'category',
      formatter: (group) => `Category: ${group.value} (${group.count} orders)`,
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
    this.angularGrid?.dataView?.refresh();
  }
  clearGrouping() {
    this.angularGrid?.dataView?.setGrouping([]);
  }
  setTaxRate(value: number) {
    this.taxRate = value;
  }
  updateTaxRate() {
    this.calculatedColumnsPlugin.clearCache();
    this.angularGrid?.dataView?.refresh();
    this.angularGrid?.slickGrid?.invalidate();
    this.angularGrid?.slickGrid?.render();
  }
  saveGridState() {
    const state = this.angularGrid?.gridStateService.getCurrentGridState(true);
    if (state) {
      window.sessionStorage.setItem(gridStateStorageKey, JSON.stringify(state));
    }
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
    this.isDarkMode = !this.isDarkMode;
    this.toggleBodyBackground();
    const grid = this.angularGrid?.slickGrid;
    grid?.setOptions({ darkMode: this.isDarkMode });
    grid?.getContainerNode()?.classList.toggle('slick-dark-mode', this.isDarkMode);
    this.gridOptions.darkMode = this.isDarkMode;
  }
  private toggleBodyBackground() {
    document.querySelector('.panel-wm-content')?.classList.toggle('dark-mode', this.isDarkMode);
    const demoContainer = document.querySelector<HTMLElement>('#demo-container');
    if (demoContainer) {
      demoContainer.dataset.bsTheme = this.isDarkMode ? 'dark' : 'light';
    }
  }
  ngOnDestroy() {
    document.querySelector('.panel-wm-content')?.classList.remove('dark-mode');
    document.querySelector<HTMLElement>('#demo-container')?.removeAttribute('data-bs-theme');
  }
  exportToExcel(exportFxAsFormula = false) {
    this.excelExportService.exportToExcel({
      filename: exportFxAsFormula ? 'calculated-columns-formulas' : 'calculated-columns-example',
      format: 'xlsx',
      exportFxAsFormula,
    });
  }
  rebindColumns() {
    this.columns = [...this.columns];
  }
}
