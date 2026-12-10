import { CalculatedColumnsPlugin, type CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';
import { ExcelExportService } from '@slickgrid-universal/excel-export';
import { FormulaService } from '@slickgrid-universal/formula-editor';
import React, { useEffect, useRef, useState } from 'react';
import {
  Aggregators,
  Editors,
  Filters,
  GroupTotalFormatters,
  SlickgridReact,
  type Column,
  type Formatter,
  type GridOption,
  type Grouping,
  type SlickgridReactInstance,
} from 'slickgrid-react';

import './Example60.scss';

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

function Example60() {
  const [calculatedColumnsPlugin] = useState(() => new CalculatedColumnsPlugin());
  const [excelExportService] = useState(() => new ExcelExportService());
  const [taxRate, setTaxRate] = useState('15');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const reactGrid = useRef<SlickgridReactInstance | undefined>(undefined);
  const taxRateRef = useRef(15);
  const [formulaService] = useState(() => new FormulaService({ customFunctions: { TAX_RATE: () => taxRateRef.current / 100 } }));
  const [columns, setColumns] = useState<OrderColumn[]>([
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
  ]);
  const [dataset] = useState<OrderRow[]>(() =>
    orderLines.map(([productName, category, quantity, unitPrice], index) => ({
      id: 1001 + index,
      orderId: 1001 + index,
      productName,
      category,
      quantity,
      unitPrice,
    }))
  );
  const [savedGridState] = useState(readSavedGridState);
  const [gridOptions, setGridOptions] = useState<GridOption>(() => ({
    autoResize: { container: '#demo-container' },
    ...(savedGridState ? { presets: savedGridState } : {}),
    darkMode: isDarkMode,
    editable: true,
    enableAutoResize: true,
    enableCellNavigation: true,
    enableExcelCopyBuffer: true,
    enableExcelExport: true,
    enableFiltering: true,
    enableSorting: false,
    externalResources: [calculatedColumnsPlugin, formulaService, excelExportService],
    gridHeight: 500,
  }));

  function gridReady(instance: SlickgridReactInstance) {
    reactGrid.current = instance;
  }
  function groupByCategory() {
    reactGrid.current?.dataView?.setGrouping({
      getter: 'category',
      formatter: (group) => `Category: ${group.value} (${group.count} orders)`,
      comparer: (a, b) => String(a.value).localeCompare(String(b.value)),
      aggregators: [
        new Aggregators.Sum('quantity'),
        calculatedColumnsPlugin.createGroupingAggregator(new Aggregators.Sum('grossAmount')),
        calculatedColumnsPlugin.createGroupingAggregator(new Aggregators.Sum('taxAmount')),
        calculatedColumnsPlugin.createGroupingAggregator(new Aggregators.Sum('totalAmount')),
      ],
      aggregateCollapsed: false,
      lazyTotalsCalculation: false,
    } as Grouping);
    reactGrid.current?.dataView?.refresh();
  }
  function clearGrouping() {
    reactGrid.current?.dataView?.setGrouping([]);
  }
  function updateTaxRate() {
    taxRateRef.current = Number(taxRate);
    calculatedColumnsPlugin.clearCache();
    reactGrid.current?.dataView?.refresh();
    reactGrid.current?.slickGrid?.invalidate();
    reactGrid.current?.slickGrid?.render();
  }
  function saveGridState() {
    const state = reactGrid.current?.gridStateService.getCurrentGridState(true);
    if (state) {
      window.sessionStorage.setItem(gridStateStorageKey, JSON.stringify(state));
    }
  }
  function readSavedGridState(): GridOption['presets'] | undefined {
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
  function toggleDarkMode() {
    const nextDarkMode = !isDarkMode;
    setIsDarkMode(nextDarkMode);
    toggleBodyBackground(nextDarkMode);
    const grid = reactGrid.current?.slickGrid;
    grid?.setOptions({ darkMode: nextDarkMode });
    grid?.getContainerNode()?.classList.toggle('slick-dark-mode', nextDarkMode);
    setGridOptions((options) => ({ ...options, darkMode: nextDarkMode }));
  }
  function toggleBodyBackground(darkMode: boolean) {
    document.querySelector('.panel-wm-content')?.classList.toggle('dark-mode', darkMode);
    const demoContainer = document.querySelector<HTMLElement>('#demo-container');
    if (demoContainer) {
      demoContainer.dataset.bsTheme = darkMode ? 'dark' : 'light';
    }
  }
  useEffect(
    () => () => {
      document.querySelector('.panel-wm-content')?.classList.remove('dark-mode');
      document.querySelector<HTMLElement>('#demo-container')?.removeAttribute('data-bs-theme');
    },
    []
  );
  function exportToExcel(exportFxAsFormula = false) {
    excelExportService.exportToExcel({
      filename: exportFxAsFormula ? 'calculated-columns-formulas' : 'calculated-columns-example',
      format: 'xlsx',
      exportFxAsFormula,
    });
  }

  return (
    <div id="demo-container" className="container-fluid">
      <h2>
        Example 60: Calculated Columns
        <button className="btn btn-outline-secondary btn-sm btn-icon" data-test="toggle-dark-mode" onClick={toggleDarkMode}>
          <span className="mdi mdi-theme-light-dark"></span>
          <span>Toggle Light/Dark</span>
        </button>
      </h2>
      <p>
        Calculated values are read-only grid columns. Add, edit, and remove their expressions from a column&apos;s Header Menu; updates to
        source values recalculate the dependent columns.
      </p>
      <div className="calculated-columns-controls mb-2">
        <div className="calculated-columns-controls-group">
          <button className="btn btn-outline-secondary btn-sm" data-test="group-by-category-btn" onClick={groupByCategory}>
            Group by Category
          </button>
          <button className="btn btn-outline-secondary btn-sm" data-test="clear-grouping-btn" onClick={clearGrouping}>
            Clear Grouping
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            data-test="export-calculated-columns-excel-btn"
            onClick={() => exportToExcel()}
          >
            Export to Excel
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            data-test="export-calculated-columns-formulas-btn"
            onClick={() => exportToExcel(true)}
          >
            Export to Excel with Formulas
          </button>
          <button className="btn btn-outline-secondary btn-sm" data-test="rebind-columns-btn" onClick={() => setColumns([...columns])}>
            Rebind Columns
          </button>
          <button className="btn btn-outline-secondary btn-sm" data-test="save-calculated-columns-grid-state-btn" onClick={saveGridState}>
            Save Grid State
          </button>
        </div>
        <div className="calculated-columns-controls-group calculated-columns-tax-rate-controls">
          <label>
            Tax Rate (%):{' '}
            <input
              type="number"
              min="0"
              max="100"
              step="0.25"
              value={taxRate}
              data-test="tax-rate-input"
              onChange={(event) => setTaxRate(event.target.value)}
            />
          </label>
          <button className="btn btn-outline-secondary btn-sm" data-test="update-tax-rate-btn" onClick={updateTaxRate}>
            Update Tax Rate
          </button>
        </div>
      </div>
      <div className="calculated-columns-grid">
        <SlickgridReact
          gridId="grid60"
          columns={columns}
          options={gridOptions}
          dataset={dataset}
          onReactGridCreated={(event) => gridReady(event.detail)}
        />
      </div>
    </div>
  );
}

export default Example60;
