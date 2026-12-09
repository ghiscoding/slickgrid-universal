var e=`<h3 class="title is-3">
  Example 49 - Calculated Columns
  <span class="d-inline-flex">
    <button class="button is-small" onclick.trigger="toggleDarkMode()" data-test="toggle-dark-mode">
      <span class="mdi mdi-theme-light-dark"></span>
      <span> Toggle Light/Dark</span>
    </button>
  </span>
  <div class="subtitle code-link">
    <a
      class="is-size-5"
      target="_blank"
      href="https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/vanilla/src/examples/example49.ts"
    >
      <span class="mdi mdi-link-variant"></span> code
    </a>
  </div>
</h3>

<p class="content">
  Explore 20 sample orders. Gross Amount (<code>[quantity] * [unitPrice]</code>), Tax Amount (<code>[grossAmount] * TAX_RATE()</code>), and
  Total Amount (<code>[grossAmount] + [taxAmount]</code>) recalculate from each row's source values. Budget Status uses
  <code>IF([totalAmount] &gt; 200, "Over Budget", "Within Budget")</code> to classify each order. Tax Amount uses the rate below through a
  FormulaService custom function. Use the header filters to narrow rows by source or calculated values, and the calculated columns' Header
  Menu commands to add, edit, or remove calculated columns.
</p>

<section class="example49-controls mb-2" aria-label="Calculated columns controls">
  <div class="example49-controls-group">
    <button class="button is-small" onclick.trigger="groupByCategory()" data-test="group-by-category-btn">Group by Category</button>
    <button class="button is-small" onclick.trigger="clearGrouping()" data-test="clear-grouping-btn">Clear Grouping</button>
    <button class="button is-small" onclick.trigger="exportToExcel()" data-test="export-calculated-columns-excel-btn">
      Export to Excel
    </button>
    <button class="button is-small" onclick.trigger="exportToExcel(true)" data-test="export-calculated-columns-formulas-btn">
      Export to Excel with Formulas
    </button>
    <button class="button is-small" onclick.trigger="saveGridState()" data-test="save-calculated-columns-grid-state-btn">
      Save Grid State
    </button>
  </div>
  <div class="example49-controls-group example49-tax-rate-controls">
    <label class="d-inline-flex align-items-center">
      Tax Rate (%):
      <input
        type="number"
        class="input is-small is-narrow ml-1"
        value.bind="taxRate"
        min="0"
        max="100"
        step="0.25"
        data-test="tax-rate-input"
      />
    </label>
    <button class="button is-small" onclick.trigger="updateTaxRate()" data-test="update-tax-rate-btn">Update Tax Rate</button>
  </div>
</section>

<div class="grid49"></div>
`;export{e as default};