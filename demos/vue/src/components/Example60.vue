<script setup lang="ts">
import { CalculatedColumnsPlugin, type CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';
import { ExcelExportService } from '@slickgrid-universal/excel-export';
import { FormulaService } from '@slickgrid-universal/formula-editor';
import {
  Aggregators,
  Editors,
  Filters,
  GroupTotalFormatters,
  SlickgridVue,
  type Column,
  type Formatter,
  type GridOption,
  type Grouping,
  type SlickgridVueInstance,
} from 'slickgrid-vue';
import { markRaw, onUnmounted, ref } from 'vue';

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

const calculatedColumnsPlugin = markRaw(new CalculatedColumnsPlugin());
const excelExportService = markRaw(new ExcelExportService());
const isDarkMode = ref(false);
const taxRate = ref(15);
let vueGrid: SlickgridVueInstance | undefined;
const formulaService = markRaw(new FormulaService({ customFunctions: { TAX_RATE: () => taxRate.value / 100 } }));
const columns = ref<OrderColumn[]>([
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
const dataset = ref<OrderRow[]>(
  orderLines.map(([productName, category, quantity, unitPrice], index) => ({
    id: 1001 + index,
    orderId: 1001 + index,
    productName,
    category,
    quantity,
    unitPrice,
  }))
);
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

const savedGridState = readSavedGridState();
const gridOptions = markRaw<GridOption>({
  autoResize: { container: '#demo-container' },
  ...(savedGridState ? { presets: savedGridState } : {}),
  darkMode: isDarkMode.value,
  editable: true,
  enableAutoResize: true,
  enableCellNavigation: true,
  enableExcelCopyBuffer: true,
  enableExcelExport: true,
  enableFiltering: true,
  enableSorting: false,
  externalResources: [calculatedColumnsPlugin, formulaService, excelExportService],
  gridHeight: 500,
});

function gridReady(instance: SlickgridVueInstance) {
  vueGrid = instance;
}
function groupByCategory() {
  vueGrid?.dataView?.setGrouping({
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
  vueGrid?.dataView?.refresh();
}
function clearGrouping() {
  vueGrid?.dataView?.setGrouping([]);
}
function updateTaxRate() {
  calculatedColumnsPlugin.clearCache();
  vueGrid?.dataView?.refresh();
  vueGrid?.slickGrid?.invalidate();
  vueGrid?.slickGrid?.render();
}
function rebindColumns() {
  columns.value = [...columns.value];
}
function saveGridState() {
  const state = vueGrid?.gridStateService.getCurrentGridState(true);
  if (state) {
    window.sessionStorage.setItem(gridStateStorageKey, JSON.stringify(state));
  }
}
function toggleDarkMode() {
  isDarkMode.value = !isDarkMode.value;
  toggleBodyBackground();
  const grid = vueGrid?.slickGrid;
  grid?.setOptions({ darkMode: isDarkMode.value });
  grid?.getContainerNode()?.classList.toggle('slick-dark-mode', isDarkMode.value);
  gridOptions.darkMode = isDarkMode.value;
}
function toggleBodyBackground() {
  document.querySelector('.panel-wm-content')?.classList.toggle('dark-mode', isDarkMode.value);
  const demoContainer = document.querySelector<HTMLElement>('#demo-container');
  if (demoContainer) {
    demoContainer.dataset.bsTheme = isDarkMode.value ? 'dark' : 'light';
  }
}
onUnmounted(() => {
  document.querySelector('.panel-wm-content')?.classList.remove('dark-mode');
  document.querySelector<HTMLElement>('#demo-container')?.removeAttribute('data-bs-theme');
});
function exportToExcel(exportFxAsFormula = false) {
  excelExportService.exportToExcel({
    filename: exportFxAsFormula ? 'calculated-columns-formulas' : 'calculated-columns-example',
    format: 'xlsx',
    exportFxAsFormula,
  });
}
</script>

<template>
  <div id="demo-container" class="container-fluid">
    <h2>
      Example 60: Calculated Columns
      <button class="btn btn-outline-secondary btn-sm btn-icon" data-test="toggle-dark-mode" @click="toggleDarkMode">
        <span class="mdi mdi-theme-light-dark"></span>
        <span>Toggle Light/Dark</span>
      </button>
    </h2>
    <p>
      Calculated values are read-only grid columns. Add, edit, and remove their expressions from a column's Header Menu; updates to source
      values recalculate the dependent columns.
    </p>
    <div class="calculated-columns-controls mb-2">
      <div class="calculated-columns-controls-group">
        <button class="btn btn-outline-secondary btn-sm" data-test="group-by-category-btn" @click="groupByCategory">
          Group by Category
        </button>
        <button class="btn btn-outline-secondary btn-sm" data-test="clear-grouping-btn" @click="clearGrouping">Clear Grouping</button>
        <button class="btn btn-outline-secondary btn-sm" data-test="export-calculated-columns-excel-btn" @click="exportToExcel()">
          Export to Excel
        </button>
        <button class="btn btn-outline-secondary btn-sm" data-test="export-calculated-columns-formulas-btn" @click="exportToExcel(true)">
          Export to Excel with Formulas
        </button>
        <button class="btn btn-outline-secondary btn-sm" data-test="rebind-columns-btn" @click="rebindColumns">Rebind Columns</button>
        <button class="btn btn-outline-secondary btn-sm" data-test="save-calculated-columns-grid-state-btn" @click="saveGridState">
          Save Grid State
        </button>
      </div>
      <div class="calculated-columns-controls-group calculated-columns-tax-rate-controls">
        <label
          >Tax Rate (%): <input v-model.number="taxRate" type="number" min="0" max="100" step="0.25" data-test="tax-rate-input"
        /></label>
        <button class="btn btn-outline-secondary btn-sm" data-test="update-tax-rate-btn" @click="updateTaxRate">Update Tax Rate</button>
      </div>
    </div>
    <div class="calculated-columns-grid">
      <slickgrid-vue
        grid-id="grid60"
        :columns="columns"
        :options="gridOptions"
        :dataset="dataset"
        @onVueGridCreated="gridReady($event.detail)"
      ></slickgrid-vue>
    </div>
  </div>
</template>

<style lang="scss">
.calculated-columns-controls {
  display: flex;
  align-items: center;
  column-gap: 50px;
}

.calculated-columns-controls-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.calculated-columns-tax-rate-controls label {
  margin: 0;
}

.calculated-columns-total-value {
  font-weight: 700;
}

.calculated-columns-total-value--high {
  color: var(--color-alt-warning, #d97706);
}

@media (max-width: 700px) {
  .calculated-columns-controls {
    flex-wrap: wrap;
  }
}
</style>
