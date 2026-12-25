<script lang="ts">
  import { ExcelExportService } from '@slickgrid-universal/excel-export';
  import { FormulaService, type FormulaCustomFunctionParams, type FormulaStoreSnapshot } from '@slickgrid-universal/formula-editor';
  import { TextExportService } from '@slickgrid-universal/text-export';
  import '@slickgrid-universal/formula-editor/dist/styles/css/slick-formula-salesforce.css';
  import {
    Aggregators,
    Editors,
    Formatters,
    GroupTotalFormatters,
    SlickgridSvelte,
    type Column,
    type ExcelGroupValueParserArgs,
    type Formatter,
    type GridOption,
    type GridState,
    type Grouping,
    type SlickGrid,
    type SlickgridSvelteInstance,
    type SlickGroupTotals,
  } from 'slickgrid-svelte';
  import { onDestroy, untrack } from 'svelte';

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
  let taxRate = $state(7.5);
  let isDarkMode = $state(false);
  let isDataGrouped = false;
  let editorMode = $state('formula');
  let showFallback = $state(false);
  let headerResetTimer: ReturnType<typeof setTimeout> | undefined;
  let svelteGrid!: SlickgridSvelteInstance;
  let fallbackGrid: SlickgridSvelteInstance | undefined;

  function customSum({ values }: FormulaCustomFunctionParams): number {
    return values.reduce<number>((total, value) => {
      const number = Number(value);
      return total + (Number.isFinite(number) ? number : 0);
    }, 0);
  }

  const formulaService = new FormulaService({
    customFunctions: { CUSTOMSUM: { func: customSum } },
    excelCustomFunctions: [{ name: 'CUSTOMSUM', args: ['values'], body: 'SUM(values)' }],
  });
  const excelExportService = new ExcelExportService();
  const textExportService = new TextExportService();
  const fallbackFormulaService = new FormulaService();
  const customEditableInputFormatter: Formatter = (_row, _cell, value, columnDef, _dataContext, grid: SlickGrid) => {
    const options = grid.getOptions();
    const editable =
      options.editable && !!(columnDef.editor || columnDef.editorClass || (columnDef.allowFormula && options.enableFormulas));
    value = value === null || value === undefined ? '' : value;
    const element = document.createElement('div');
    element.className = 'editing-field';
    if (value instanceof HTMLElement) {
      element.appendChild(value);
    } else {
      element.textContent = value;
    }
    return editable ? element : value;
  };

  const columns: Column<GroceryItem>[] = [
    {
      id: 'sel',
      name: '#',
      field: 'id',
      headerCssClass: 'header-centered',
      cssClass: 'cell-unselectable',
      excludeFromExport: true,
      maxWidth: 30,
    },
    { id: 'name', name: 'Name', field: 'name', sortable: true, width: 140, filterable: true, excelExportOptions: { width: 18 } },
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
      excelExportOptions: { style: { font: { outline: false, italic: true, color: 'FF215073' }, format: '$0.00' }, width: 12 },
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
      exportWithFormatter: false,
      formatter: Formatters.checkmarkMaterial,
      excelExportOptions: {
        style: { alignment: { horizontal: 'center' } },
        valueParserCallback: (value, { excelFormatId }) => ({
          value: String(value).toLowerCase() === 'true',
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
      excelExportOptions: { style: { font: { outline: false, italic: true, color: 'FFC65911' }, format: '$0.00' }, width: 12 },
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
      excelExportOptions: { style: { font: { outline: false, bold: true, color: 'FF005A9E' }, format: '$0.00' }, width: 12 },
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
      excelExportOptions: { style: { font: { outline: false, bold: true, color: 'FF6A1B9A' }, format: '$0.00' }, width: 14 },
    },
  ];

  const gridOptions: GridOption = {
    autoAddCustomEditorFormatter: customEditableInputFormatter,
    darkMode: untrack(() => isDarkMode),
    gridHeight: 470,
    gridWidth: 1080,
    enableCellNavigation: true,
    autoEdit: false,
    autoCommitEdit: true,
    editable: true,
    rowHeight: 38,
    formatterOptions: { maxDecimal: 2, minDecimal: 2 },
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
        const format = workbook.getStyleSheet().createFormat({
          font: { size: 18, fontName: 'Calibri', bold: true, color: 'FFFFFFFF' },
          alignment: { wrapText: true, horizontal: 'center' },
          fill: { type: 'pattern', patternType: 'solid', fgColor: 'FF203764' },
        });
        sheet.setRowInstructions(0, { height: 40 });
        sheet.mergeCells('A1', isDataGrouped ? 'I1' : 'H1');
        sheet.data.push([{ value: 'Grocery Shopping List (Formula Editor)', metadata: { style: format.id } }]);
      },
    },
    enableSelection: true,
    selectionOptions: { selectionType: 'mixed' },
    ...(saved ? { presets: saved.gridState } : {}),
  };

  function excelGroupCellParser(totals: SlickGroupTotals, { columnDef, excelFormatId, dataRowIdx }: ExcelGroupValueParserArgs) {
    const rowOffset = 3;
    const priceIndex = svelteGrid?.slickGrid?.getColumnIndex('price') || 0;
    const qtyIndex = svelteGrid?.slickGrid?.getColumnIndex('qty') || 0;
    const taxesIndex = svelteGrid?.slickGrid?.getColumnIndex('taxes') || 0;
    const subTotalIndex = svelteGrid?.slickGrid?.getColumnIndex('subTotal') || 0;
    const totalIndex = svelteGrid?.slickGrid?.getColumnIndex('total') || 0;
    const groupItemCount = totals?.group?.count || 0;
    const columnLetter = (index: number) => String.fromCharCode('A'.charCodeAt(0) + index);
    const excelColumns: Record<string, string> = {
      price: columnLetter(priceIndex),
      qty: columnLetter(qtyIndex),
      subTotal: columnLetter(subTotalIndex),
      taxes: columnLetter(taxesIndex),
      total: columnLetter(totalIndex),
    };
    const excelColumn = excelColumns[String(columnDef.id)] ?? '';
    return {
      value: `SUM(${excelColumn}${dataRowIdx + rowOffset - groupItemCount}:${excelColumn}${dataRowIdx + rowOffset - 1})`,
      metadata: { type: 'formula', style: excelFormatId },
    };
  }

  function createDataset(): GroceryItem[] {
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

  const dataset: GroceryItem[] = saved?.dataset ?? createDataset();
  const fallbackColumns: Column[] = [
    { id: 'value', name: 'Value', field: 'value', width: 150 },
    { id: 'total', name: 'Formula', field: 'total', width: 200, allowFormula: true },
  ];
  const fallbackDataset = [
    { id: 1, value: 2, total: '=SUM(A1:A3)' },
    { id: 2, value: 3, total: '' },
    { id: 3, value: 4, total: '' },
  ];
  const fallbackOptions: GridOption = {
    autoEdit: false,
    darkMode: untrack(() => isDarkMode),
    editable: true,
    enableCellNavigation: true,
    enableFormulas: true,
    enableSelection: false,
    externalResources: [fallbackFormulaService],
    gridHeight: 180,
    gridWidth: 400,
  };

  onDestroy(() => {
    clearTimeout(headerResetTimer);
    document.body.setAttribute('data-theme', 'light');
    document.querySelector('.panel-wm-content')?.classList.remove('dark-mode');
  });

  function invalidateAll() {
    svelteGrid?.dataView?.refresh();
    svelteGrid?.slickGrid?.invalidate();
    svelteGrid?.slickGrid?.render();
  }
  function gridReady(instance: SlickgridSvelteInstance) {
    svelteGrid = instance;
    if (saved) {
      formulaService.setFormulaStoreSnapshot(saved.formulas);
    } else {
      formulaService.syncFormulasFromDataset();
    }
    invalidateAll();
  }
  function fallbackGridReady(instance: SlickgridSvelteInstance) {
    fallbackGrid = instance;
    fallbackFormulaService.syncFormulasFromDataset();
    instance.slickGrid?.invalidate();
    instance.slickGrid?.render();
  }
  function beforeEdit(event: Event, args: { column?: Column<GroceryItem> }) {
    clearTimeout(headerResetTimer);
    if (args.column?.id === 'subTotal' && editorMode === 'readonly') {
      event.preventDefault();
      return false;
    }
    if (args.column?.allowFormula) {
      formulaService.enableExcelHeaderPrefix();
    } else {
      formulaService.clearFormulaReferenceHighlights();
      formulaService.disableExcelHeaderPrefix();
    }
    return true;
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
    const column = args.cell === undefined ? undefined : svelteGrid?.slickGrid?.getColumns()[args.cell];
    if (!column?.allowFormula) {
      formulaService.clearFormulaReferenceHighlights();
      formulaService.disableExcelHeaderPrefix();
    }
  }
  function setSubTotalEditorMode() {
    const original = columns.find((column) => column.id === 'subTotal');
    if (!original || !svelteGrid?.slickGrid) {
      return;
    }
    const textEditor = editorMode === 'text' ? Editors.text : undefined;
    svelteGrid.slickGrid.setColumns(
      svelteGrid.slickGrid.getColumns().map((column) =>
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
    const items = (svelteGrid?.dataView?.getItems() as GroceryItem[] | undefined) ?? dataset;
    items.forEach((item, index) => {
      const row = index + 1;
      item.subTotal = `=C${row}*D${row}`;
      item.taxes = `=IF(F${row}=TRUE,E${row}*${taxRate / 100},0)`;
      item.total = `=E${row}+G${row}`;
      item.customSum = `=CUSTOMSUM(C${row}:D${row})`;
    });
    formulaService.syncFormulasFromDataset();
    invalidateAll();
  }
  function updateTaxRate() {
    if (isDataGrouped) {
      groupByTaxable();
    }
    loadDefaultFormulas();
  }
  function groupByTaxable() {
    isDataGrouped = true;
    svelteGrid?.dataView?.setGrouping({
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
    svelteGrid?.dataView?.refresh();
  }
  function clearGrouping() {
    isDataGrouped = false;
    svelteGrid?.dataView?.setGrouping([]);
    formulaService.disableExcelHeaderPrefix();
  }
  function saveGridAndFormulas() {
    if (!svelteGrid) {
      return;
    }
    const state: SavedFormulaDemoState = {
      gridState: svelteGrid.gridStateService.getCurrentGridState(true),
      formulas: formulaService.getFormulaStoreSnapshot(),
      dataset: (svelteGrid.dataView?.getItems() as GroceryItem[] | undefined) ?? dataset,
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
    isDarkMode = !isDarkMode;
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    document.querySelector('.panel-wm-content')?.classList.toggle('dark-mode', isDarkMode);
    svelteGrid?.slickGrid?.setOptions({ darkMode: isDarkMode });
    fallbackGrid?.slickGrid?.setOptions({ darkMode: isDarkMode });
    fallbackOptions.darkMode = isDarkMode;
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
    const items = (svelteGrid?.dataView?.getItems() as GroceryItem[] | undefined) ?? dataset;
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
  function setTaxRate(value: number) {
    taxRate = value;
  }
  function setEditorMode(value: string) {
    editorMode = value;
    setSubTotalEditorMode();
  }
</script>

<svelte:head>
  <title>Example 59: Formula Editor</title>
</svelte:head>

<div id="demo-container" class="container-fluid">
  <h2>
    Example 59: Formula Editor
    <button class="btn btn-outline-secondary btn-sm btn-icon" data-test="toggle-dark-mode" onclick={toggleDarkMode}>
      <span class="mdi mdi-theme-light-dark"></span>
      <span>Toggle Light/Dark</span>
    </button>
  </h2>
  <p>Edit a formula cell to use reference picking, colored highlights, autocomplete and drag-fill.</p>
  <div class="mb-2">
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="export-excel-btn" onclick={() => excelExportService.exportToExcel()}>
      Export to Excel
    </button>
    <button
      class="btn btn-outline-secondary btn-sm me-1"
      data-test="export-excel-hidden-btn"
      onclick={() => excelExportService.exportToExcel({ includeHidden: true })}
    >
      Export Including Hidden Columns
    </button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="export-csv-btn" onclick={exportCsv}>Export CSV Values</button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="export-excel-portable-btn" onclick={exportPortable}>
      Export Portable Values
    </button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="group-by-btn" onclick={groupByTaxable}>Group by Taxable</button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="clear-grouping-btn" onclick={clearGrouping}>Clear grouping</button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="reload-formulas-btn" onclick={loadDefaultFormulas}>
      Load Default Formulas
    </button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="clear-formulas-btn" onclick={() => formulaService.clearFormulas()}>
      Clear Formula Store
    </button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="register-customsum-btn" onclick={registerCustomSum}>
      Register CUSTOMSUM
    </button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="remove-customsum-btn" onclick={removeCustomSum}>
      Remove CUSTOMSUM
    </button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="save-formula-state-btn" onclick={saveGridAndFormulas}>
      Save Grid and Formulas
    </button>
    <button class="btn btn-outline-secondary btn-sm me-1" data-test="restore-formula-state-btn" onclick={restoreGridAndFormulas}>
      Restore Grid and Formulas
    </button>
    <label>
      Tax Rate (%):
      <input
        class="formula-demo-control"
        type="number"
        step="0.25"
        value={taxRate}
        data-test="taxrate"
        onchange={(event) => setTaxRate(Number(event.currentTarget.value))}
      />
    </label>
    <button class="btn btn-outline-secondary btn-sm" data-test="update-btn" onclick={updateTaxRate}>Update</button>
  </div>
  <div class="mb-2">
    <label>
      Sub-Total editor:
      <select
        class="formula-demo-control"
        value={editorMode}
        data-test="formula-editor-mode"
        onchange={(event) => setEditorMode(event.currentTarget.value)}
      >
        <option value="formula">Formula editor</option>
        <option value="text">Text editor</option>
        <option value="readonly">Read-only</option>
      </select>
    </label>
  </div>
  <div class="grid59">
    <SlickgridSvelte
      gridId="grid59"
      {columns}
      options={gridOptions}
      {dataset}
      onSvelteGridCreated={gridReady}
      onBeforeEditCell={(event) => beforeEdit(event.detail.eventData, event.detail.args)}
      onBeforeCellEditorDestroy={beforeEditorDestroy}
      onCellChange={cellChanged}
      onClick={(event) => cellClicked(event.detail.args)}
    ></SlickgridSvelte>
  </div>
  <section class="mt-4">
    <button class="btn btn-outline-secondary btn-sm" data-test="show-selection-fallback-btn" onclick={() => (showFallback = true)}>
      Show formula grid without selection
    </button>
    <div class="formula-fallback-grid">
      {#if showFallback}
        <SlickgridSvelte
          gridId="formula-fallback"
          columns={fallbackColumns}
          options={fallbackOptions}
          dataset={fallbackDataset}
          onSvelteGridCreated={fallbackGridReady}
        ></SlickgridSvelte>
      {/if}
    </div>
  </section>
</div>

<style>
  :global(.grid59) {
    --example59-sub-total-color: rgb(33, 80, 115);
    --example59-taxes-color: rgb(198, 89, 17);
    --example59-total-color: rgb(0, 90, 158);
  }
  :global(body[data-theme='dark'] .grid59),
  :global(.dark-mode .grid59),
  :global(.slick-dark-mode .grid59) {
    --example59-sub-total-color: #93c5fd;
    --example59-taxes-color: #fdba74;
    --example59-total-color: #60a5fa;
  }
  :global(body[data-theme='dark'] .formula-demo-control),
  :global(.dark-mode .formula-demo-control) {
    color-scheme: dark;
    color: #f3f4f6;
    background-color: #333333;
    border: 1px solid #6b7280;
  }
  :global(body[data-theme='dark'] .formula-demo-control option),
  :global(.dark-mode .formula-demo-control option) {
    color: #f3f4f6;
    background-color: #333333;
  }
  :global(.grid59 .text-sub-total) {
    color: var(--example59-sub-total-color);
    font-style: italic;
  }
  :global(.grid59 .text-taxes) {
    color: var(--example59-taxes-color);
    font-style: italic;
  }
  :global(.grid59 .text-total) {
    color: var(--example59-total-color);
    font-weight: bold;
  }
</style>
