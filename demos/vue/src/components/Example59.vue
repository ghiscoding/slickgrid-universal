<script setup lang="ts">
import { ExcelExportService } from '@slickgrid-universal/excel-export';
import { FormulaService, type FormulaCustomFunctionParams, type FormulaStoreSnapshot } from '@slickgrid-universal/formula-editor';
import { TextExportService } from '@slickgrid-universal/text-export';
import '@slickgrid-universal/formula-editor/dist/styles/css/slick-formula-salesforce.css';
import {
  Aggregators,
  Editors,
  Formatters,
  GroupTotalFormatters,
  SlickgridVue,
  type Column,
  type ExcelGroupValueParserArgs,
  type Formatter,
  type GridOption,
  type GridState,
  type Grouping,
  type SlickGrid,
  type SlickgridVueInstance,
  type SlickGroupTotals,
} from 'slickgrid-vue';
import { markRaw, onUnmounted, ref } from 'vue';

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
const shouldRestore = sessionStorage.getItem(restoreKey) === '1';
sessionStorage.removeItem(restoreKey);
const savedText = shouldRestore ? sessionStorage.getItem(stateKey) : null;
const saved: SavedFormulaDemoState | undefined = savedText ? JSON.parse(savedText) : undefined;
const taxRate = ref(7.5);
const isDarkMode = ref(false);
const isDataGrouped = ref(false);
const editorMode = ref('formula');
const showFallback = ref(false);
let headerResetTimer: ReturnType<typeof setTimeout> | undefined;
let vueGrid: SlickgridVueInstance;
let fallbackGrid: SlickgridVueInstance | undefined;

function customSum({ values }: FormulaCustomFunctionParams): number {
  return values.reduce<number>((total, value) => {
    const number = Number(value);
    return total + (Number.isFinite(number) ? number : 0);
  }, 0);
}
// The wrapper stores options in Vue refs. Keep external resource instances out of Vue's deep proxies
// so the controls and the grid operate on the same service and its Map-backed formula store.
const formulaService = markRaw(
  new FormulaService({
    customFunctions: { CUSTOMSUM: { func: customSum } },
    excelCustomFunctions: [{ name: 'CUSTOMSUM', args: ['values'], body: 'SUM(values)' }],
  })
);
const excelExportService = markRaw(new ExcelExportService());
const textExportService = markRaw(new TextExportService());
const fallbackFormulaService = markRaw(new FormulaService());
const customEditableInputFormatter: Formatter = (_row, _cell, value, columnDef, _dataContext, grid: SlickGrid) => {
  const options = grid.getOptions();
  const editable = options.editable && !!(columnDef.editor || columnDef.editorClass || (columnDef.allowFormula && options.enableFormulas));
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
const columns = ref<Column<GroceryItem>[]>([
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
      valueParserCallback: excelGroupCellParser,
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
      valueParserCallback: excelGroupCellParser,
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
      valueParserCallback: excelGroupCellParser,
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
      valueParserCallback: excelGroupCellParser,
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
      valueParserCallback: excelGroupCellParser,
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
]);

const gridOptions = ref<GridOption>({
  autoAddCustomEditorFormatter: customEditableInputFormatter,
  darkMode: isDarkMode.value,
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
  externalResources: [excelExportService, textExportService, formulaService],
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
      const lastCellMerge = isDataGrouped.value ? 'I1' : 'H1';
      sheet.mergeCells('A1', lastCellMerge);
      sheet.data.push([{ value: customTitle, metadata: { style: excelFormat.id } }]);
    },
  },
  enableSelection: true,
  selectionOptions: {
    selectionType: 'mixed',
  },
});
function excelGroupCellParser(totals: SlickGroupTotals, { columnDef, excelFormatId, dataRowIdx }: ExcelGroupValueParserArgs) {
  const colOffset = 0;
  const rowOffset = 3;
  const priceIdx = vueGrid?.slickGrid?.getColumnIndex('price') || 0;
  const qtyIdx = vueGrid?.slickGrid?.getColumnIndex('qty') || 0;
  const taxesIdx = vueGrid?.slickGrid?.getColumnIndex('taxes') || 0;
  const subTotalIdx = vueGrid?.slickGrid?.getColumnIndex('subTotal') || 0;
  const totalIdx = vueGrid?.slickGrid?.getColumnIndex('total') || 0;
  const groupItemCount = totals?.group?.count || 0;

  const excelPriceCol = `${String.fromCharCode('A'.charCodeAt(0) + priceIdx - colOffset)}`;
  const excelQtyCol = `${String.fromCharCode('A'.charCodeAt(0) + qtyIdx - colOffset)}`;
  const excelSubTotalCol = `${String.fromCharCode('A'.charCodeAt(0) + subTotalIdx - colOffset)}`;
  const excelTaxesCol = `${String.fromCharCode('A'.charCodeAt(0) + taxesIdx - colOffset)}`;
  const excelTotalCol = `${String.fromCharCode('A'.charCodeAt(0) + totalIdx - colOffset)}`;

  let excelCol = '';
  switch (columnDef.id) {
    case 'price':
      excelCol = excelPriceCol;
      break;
    case 'qty':
      excelCol = excelQtyCol;
      break;
    case 'subTotal':
      excelCol = excelSubTotalCol;
      break;
    case 'taxes':
      excelCol = excelTaxesCol;
      break;
    case 'total':
      excelCol = excelTotalCol;
      break;
  }
  return {
    value: `SUM(${excelCol}${dataRowIdx + rowOffset - groupItemCount}:${excelCol}${dataRowIdx + rowOffset - 1})`,
    metadata: { type: 'formula', style: excelFormatId },
  };
}

function createDataset() {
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

const dataset = ref<GroceryItem[]>(saved?.dataset ?? createDataset());
if (saved) {
  gridOptions.value.presets = saved.gridState;
}

const fallbackColumns = ref<Column[]>([
  { id: 'value', name: 'Value', field: 'value', width: 150 },
  { id: 'total', name: 'Formula', field: 'total', width: 200, allowFormula: true },
]);
const fallbackDataset = ref([
  { id: 1, value: 2, total: '=SUM(A1:A3)' },
  { id: 2, value: 3, total: '' },
  { id: 3, value: 4, total: '' },
]);
const fallbackOptions = ref<GridOption>({
  autoEdit: false,
  darkMode: isDarkMode.value,
  editable: true,
  enableCellNavigation: true,
  enableFormulas: true,
  enableSelection: false,
  externalResources: [fallbackFormulaService],
  gridHeight: 180,
  gridWidth: 400,
});

function invalidateAll() {
  vueGrid?.dataView?.refresh();
  vueGrid?.slickGrid?.invalidate();
  vueGrid?.slickGrid?.render();
}
function vueGridReady(instance: SlickgridVueInstance) {
  vueGrid = instance;
  if (saved) {
    formulaService.setFormulaStoreSnapshot(saved.formulas);
  } else {
    formulaService.syncFormulasFromDataset();
  }
  invalidateAll();
}
function fallbackGridReady(instance: SlickgridVueInstance) {
  fallbackGrid = instance;
  fallbackFormulaService.syncFormulasFromDataset();
  instance.slickGrid?.invalidate();
  instance.slickGrid?.render();
}
function beforeEdit(event: Event, args: { column?: Column<GroceryItem> }) {
  clearTimeout(headerResetTimer);
  if (args.column?.id === 'subTotal' && editorMode.value === 'readonly') {
    event.preventDefault();
    return;
  }
  if (args.column?.allowFormula) {
    formulaService.enableExcelHeaderPrefix();
  } else {
    formulaService.clearFormulaReferenceHighlights();
    formulaService.disableExcelHeaderPrefix();
  }
}
function beforeEditorDestroy() {
  formulaService.clearFormulaReferenceHighlights();
  clearTimeout(headerResetTimer);
  headerResetTimer = setTimeout(() => formulaService.disableExcelHeaderPrefix(), 0);
}
function cellChanged() {
  formulaService.clearFormulaReferenceHighlights();
  formulaService.disableExcelHeaderPrefix();
  invalidateAll();
}
function cellClicked(args: { cell?: number }) {
  const column = args.cell === undefined ? undefined : vueGrid?.slickGrid?.getColumns()[args.cell];
  if (!column?.allowFormula) {
    formulaService.clearFormulaReferenceHighlights();
    formulaService.disableExcelHeaderPrefix();
  }
}
function setSubTotalEditorMode() {
  const original = columns.value.find((column) => column.id === 'subTotal');
  if (!original || !vueGrid?.slickGrid) {
    return;
  }
  const textEditor = editorMode.value === 'text' ? Editors.text : undefined;
  vueGrid.slickGrid.setColumns(
    vueGrid.slickGrid.getColumns().map((column) =>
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
  invalidateAll();
}
function loadDefaultFormulas() {
  const items = (vueGrid?.dataView?.getItems() as GroceryItem[] | undefined) ?? dataset.value;
  items.forEach((item, index) => {
    const row = index + 1;
    item.subTotal = `=C${row}*D${row}`;
    item.taxes = `=IF(F${row}=TRUE,E${row}*${taxRate.value / 100},0)`;
    item.total = `=E${row}+G${row}`;
    item.customSum = `=CUSTOMSUM(C${row}:D${row})`;
  });
  formulaService.syncFormulasFromDataset();
}
function updateTaxRate() {
  if (isDataGrouped.value) {
    groupByTaxable();
  }
  loadDefaultFormulas();
  invalidateAll();
}
function groupByTaxable() {
  isDataGrouped.value = true;
  vueGrid?.dataView?.setGrouping({
    getter: 'taxable',
    formatter: (group) =>
      `Taxable: <span class="mdi ${group.value ? 'mdi-check-box-outline' : 'mdi-checkbox-blank-outline'}"></span> <span>(${group.count} items)</span>`,
    comparer: (a, b) => Number(b.value) - Number(a.value),
    aggregators: [
      new Aggregators.Sum('price'),
      new Aggregators.Sum('qty'),
      formulaService.createGroupingAggregator(new Aggregators.Sum('subTotal')),
      formulaService.createGroupingAggregator(new Aggregators.Sum('taxes')),
      formulaService.createGroupingAggregator(new Aggregators.Sum('total')),
    ],
    aggregateCollapsed: false,
    lazyTotalsCalculation: false,
  } as Grouping);
  vueGrid?.dataView?.refresh();
}
function clearGrouping() {
  isDataGrouped.value = false;
  vueGrid?.dataView?.setGrouping([]);
  formulaService.disableExcelHeaderPrefix();
}
function saveGridAndFormulas() {
  const state: SavedFormulaDemoState = {
    gridState: vueGrid.gridStateService.getCurrentGridState(true),
    formulas: formulaService.getFormulaStoreSnapshot(),
    dataset: (vueGrid.dataView?.getItems() as GroceryItem[] | undefined) ?? dataset.value,
  };
  sessionStorage.setItem(stateKey, JSON.stringify(state));
}
function restoreGridAndFormulas() {
  if (sessionStorage.getItem(stateKey)) {
    sessionStorage.setItem(restoreKey, '1');
    location.reload();
  }
}
function toggleDarkMode() {
  isDarkMode.value = !isDarkMode.value;
  document.body.setAttribute('data-theme', isDarkMode.value ? 'dark' : 'light');
  document.querySelector('.panel-wm-content')?.classList.toggle('dark-mode', isDarkMode.value);
  vueGrid?.slickGrid?.setOptions({ darkMode: isDarkMode.value });
  fallbackGrid?.slickGrid?.setOptions({ darkMode: isDarkMode.value });
  fallbackOptions.value.darkMode = isDarkMode.value;
}
function exportCsv() {
  textExportService.exportToFile({
    filename: 'grocery-formula-values',
    format: 'csv',
    exportWithFormatter: true,
    sanitizeDataExport: true,
  });
}
async function exportPortable() {
  const items = (vueGrid.dataView?.getItems() as GroceryItem[] | undefined) ?? dataset.value;
  const backups = new Map<number, string>();
  for (const item of items) {
    const formula = formulaService.getFormula(item.id, 'customSum');
    if (typeof formula !== 'string' || !formula.toUpperCase().includes('CUSTOMSUM(')) {
      continue;
    }
    const value = formulaService.getEvaluatedCellValue(item.id, 'customSum', item.customSum, item.customSum);
    backups.set(item.id, formula);
    item.customSum = value as number | string;
    formulaService.removeFormula(item.id, 'customSum');
  }
  try {
    await excelExportService.exportToExcel();
  } finally {
    for (const item of items) {
      const formula = backups.get(item.id);
      if (formula) {
        item.customSum = formula;
        formulaService.setFormula(item.id, 'customSum', formula);
      }
    }
    if (backups.size) {
      invalidateAll();
    }
  }
}
function registerCustomSum() {
  formulaService.registerCustomFunction('CUSTOMSUM', { func: customSum });
}
function removeCustomSum() {
  formulaService.unregisterCustomFunction('CUSTOMSUM');
}
onUnmounted(() => {
  clearTimeout(headerResetTimer);
  document.body.setAttribute('data-theme', 'light');
  document.querySelector('.panel-wm-content')?.classList.remove('dark-mode');
});
</script>
<template>
  <div id="demo-container" class="container-fluid">
    <h2>
      Example 59: Formula Editor
      <button class="btn btn-outline-secondary btn-sm btn-icon" data-test="toggle-dark-mode" @click="toggleDarkMode()">
        <span class="mdi mdi-theme-light-dark"></span>
        <span>Toggle Light/Dark</span>
      </button>
    </h2>
    <p>Edit a formula cell to use reference picking, colored highlights, autocomplete and drag-fill.</p>
    <div class="mb-2">
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="export-excel-btn" @click="excelExportService.exportToExcel()">
        Export to Excel
      </button>
      <button
        class="btn btn-outline-secondary btn-sm me-1"
        data-test="export-excel-hidden-btn"
        @click="excelExportService.exportToExcel({ includeHidden: true })"
      >
        Export Including Hidden Columns
      </button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="export-csv-btn" @click="exportCsv()">Export CSV Values</button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="export-excel-portable-btn" @click="exportPortable()">
        Export Portable Values
      </button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="group-by-btn" @click="groupByTaxable()">Group by Taxable</button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="clear-grouping-btn" @click="clearGrouping()">Clear grouping</button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="reload-formulas-btn" @click="loadDefaultFormulas()">
        Load Default Formulas
      </button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="clear-formulas-btn" @click="formulaService.clearFormulas()">
        Clear Formula Store
      </button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="register-customsum-btn" @click="registerCustomSum()">
        Register CUSTOMSUM
      </button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="remove-customsum-btn" @click="removeCustomSum()">
        Remove CUSTOMSUM
      </button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="save-formula-state-btn" @click="saveGridAndFormulas()">
        Save Grid and Formulas
      </button>
      <button class="btn btn-outline-secondary btn-sm me-1" data-test="restore-formula-state-btn" @click="restoreGridAndFormulas()">
        Restore Grid and Formulas
      </button>
      <label
        >Tax Rate (%): <input v-model.number="taxRate" class="formula-demo-control" type="number" step="0.25" data-test="taxrate"
      /></label>
      <button class="btn btn-outline-secondary btn-sm" data-test="update-btn" @click="updateTaxRate()">Update</button>
    </div>
    <div class="mb-2">
      <label
        >Sub-Total editor:
        <select v-model="editorMode" class="formula-demo-control" data-test="formula-editor-mode" @change="setSubTotalEditorMode()">
          <option value="formula">Formula editor</option>
          <option value="text">Text editor</option>
          <option value="readonly">Read-only</option>
        </select></label
      >
    </div>
    <div class="grid59">
      <slickgrid-vue
        grid-id="grid59"
        v-model:columns="columns"
        v-model:options="gridOptions"
        v-model:dataset="dataset"
        @onVueGridCreated="vueGridReady($event.detail)"
        @onBeforeEditCell="beforeEdit($event.detail.eventData, $event.detail.args)"
        @onBeforeCellEditorDestroy="beforeEditorDestroy()"
        @onCellChange="cellChanged()"
        @onClick="cellClicked($event.detail.args)"
      />
    </div>
    <section class="mt-4">
      <button class="btn btn-outline-secondary btn-sm" data-test="show-selection-fallback-btn" @click="showFallback = true">
        Show formula grid without selection
      </button>
      <div class="formula-fallback-grid">
        <slickgrid-vue
          v-if="showFallback"
          grid-id="formula-fallback"
          v-model:columns="fallbackColumns"
          v-model:options="fallbackOptions"
          v-model:dataset="fallbackDataset"
          @onVueGridCreated="fallbackGridReady($event.detail)"
        />
      </div>
    </section>
  </div>
</template>
<style lang="scss">
.grid59 {
  --example59-sub-total-color: rgb(33, 80, 115);
  --example59-taxes-color: rgb(198, 89, 17);
  --example59-total-color: rgb(0, 90, 158);

  .text-sub-total {
    font-style: italic;
    color: var(--example59-sub-total-color);
  }
  .text-taxes {
    font-style: italic;
    color: var(--example59-taxes-color);
  }
  .text-total {
    font-weight: bold;
    color: var(--example59-total-color);
  }
}

body[data-theme='dark'] .grid59,
.dark-mode .grid59,
.slick-dark-mode .grid59 {
  --example59-sub-total-color: #93c5fd;
  --example59-taxes-color: #fdba74;
  --example59-total-color: #60a5fa;
}

body[data-theme='dark'] .formula-demo-control,
.dark-mode .formula-demo-control {
  color-scheme: dark;
  color: #f3f4f6;
  background-color: #333333;
  border: 1px solid #6b7280;
}

body[data-theme='dark'] .formula-demo-control option,
.dark-mode .formula-demo-control option {
  color: #f3f4f6;
  background-color: #333333;
}
</style>
