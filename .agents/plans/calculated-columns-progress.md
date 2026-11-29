# Calculated Columns Progress

Handoff for development of `@slickgrid-universal/calculated-columns` on `feat/calculated-columns`, draft PR #2963. This PR is stacked on Formula Editor PR #2716. Keep this file current with feature changes and validation.

## Current implementation

- An optional external resource registers a value extractor, calculated-header icon and Header Menu commands. Example 49 demonstrates declared columns and runtime add, edit and remove.
- Same-row `[columnId]` references can chain calculated columns. The evaluator returns errors for missing and circular references and uses `@slickgrid-universal/formula-engine`, extracted from the Formula Editor.
- The dialog includes title, number/currency/percentage/text formatting, expression input and column/function/operator pickers. Invalid syntax is rejected accessibly; unresolved references can be saved and corrected from the grid. The expression mirror highlights references and operators, and the accessible autocomplete suggests columns and functions while preserving normal textarea editing. Styles use SlickGrid theme variables.
- Latest validation: 34 Example 49 Vanilla Cypress tests and 56 focused Calculated Columns unit/theme tests passed. Package source coverage is 100% for statements and lines. Package TypeScript, OXLint, and `git diff --check` passed.

## Delivery checklist

Use this checklist for the rest of the feature. Mark completed items and record their verification in the commit that delivers them.

- [x] Ship the optional packages, Vanilla Example 49, calculated headers, and Header Menu commands and dialog.
- [x] Suppress configured cell editors and clipboard paste writes for calculated columns. Keep formula editing in the Header Menu and restore caller settings on disposal. Covered by focused unit tests in `cecaeab6a`.
- [x] Refresh displayed formulas outside a source-only paste range on paste and undo. All 9 Calculated Columns unit tests passed with 100% statement and line coverage for the plugin, including chained formulas and cleanup on disposal.
- [x] Run and confirm Example 49 browser regressions for double-click, Enter, mixed paste ranges, and source-only paste with undo. All 19 Cypress tests passed.
- [x] Integrate calculated values into client-side sorting and filtering. The package README documents backend field requirements. All 187 focused tests passed with 100% statement and line coverage for the changed services and plugin.
- [x] Integrate calculated values into DataView grouping and row aggregations. Grouping uses the existing value extractor, and calculated totals use the optional plugin's aggregator adapter. All 11 focused tests passed with 100% statement and line coverage for the plugin.
- [x] Integrate calculated values into clipboard copy and text, Excel, and PDF export through the existing column value getter. Computed cells are read live. All 957 focused tests passed with 100% statement and line coverage for the changed implementations.
- [x] Audit evaluation and Formula Editor interoperability. Cover lazy `IF`, custom functions, strings, dates, missing references, cycles, deep chains, references between features, and performance during edits and data or column updates. All 17 focused Calculated Columns tests pass with 100% statement and line coverage for the plugin and evaluator; a local Node 24 benchmark completed 50,000 chained calculated-value reads over 10,000 rows in 709 ms.
  - [x] Verify lazy `IF`, FormulaService custom functions, string and date values, live source edits, deep chains and cycles, and Formula Editor references to calculated columns. The original 218 integration tests passed earlier; 17 focused Calculated Columns tests now pass with 100% statement and line coverage for the plugin and evaluator.
  - [x] Resolve Formula Editor formula cells as source values when Calculated Columns references them, through the registered FormulaService and without adding a package dependency or Common code. All 16 focused tests passed; the changed plugin has 100% statement and line coverage.
- [x] Move Add, Edit, and Remove under a "Calculated Columns" Header Menu submenu between Pinning and Resize. Keep all actions visible, disable Edit/Remove on source columns, and use the header's Fx SVG for the submenu root. All 19 Example 49 Cypress tests passed; the plugin unit tests pass with 100% statement and line coverage.
- [x] Expand Vanilla Example 49 to 20 sample orders with distinct Order, Product, and Amount columns. Use the default filters for Order ID and Product Name, a category multi-select from the fixture values, and numeric filters for calculated Gross, Tax, and Total Amount values through the existing FilterService.
- [x] Verify calculated-column icons, dialog, and pickers across all nine SlickGrid theme variants. The Fx icons use `currentColor`, and the dialog and pickers use the shared SlickGrid menu, form, and focus tokens. All 18 focused Sass theme-matrix checks pass; Example 49 Cypress coverage exercises the Header Menu and dialog flow in the Salesforce theme.
- [x] Verify themes, dark mode, accessibility, keyboard operation, multiple grids, and lifecycle behavior with changing column definitions. Theme-matrix and focused plugin tests cover dialog styling, focus controls, multiple simultaneous grids, replacing columns, and disposal cleanup. The package has 100% statement and line coverage; all 34 Example 49 Cypress tests pass.
- [x] Verify Calculated Columns dark-mode Sass tokens across all nine theme variants and add the Example 48-style toggle to Vanilla Example 49. The dialog uses shared dark menu, text, divider, and form tokens plus native dark control styling. All 27 Sass theme checks and Example 49 Cypress coverage for toggling the grid and dialog pass.
- [x] Remove horizontal scrolling from all three dialog pickers. Keep vertical scrolling and truncate long option labels with ellipses; updated picker overflow and button sizing in the package stylesheet.
- [x] Add Category Grouping and Clear Grouping controls to Vanilla Example 49. Group totals include Quantity and calculated Gross, Tax, and Total Amount through the plugin aggregator adapter. Cypress coverage checks the Beverages totals and clearing groups; all 34 Example 49 Cypress tests pass.
- [x] Add a Tax Rate input to Example 49 and use it in the Tax Amount expression through the FormulaService custom function `TAX_RATE()`. Updating the rate refreshes calculated cells and group totals. Cypress coverage checks row and group totals at a changed rate; all 34 Example 49 Cypress tests pass.
- [x] Configure calculated-column header presentation with per-column Fx visibility and color options plus a renderer scoped to the header label, preserving SlickGrid menu and sort controls. The renderer can also hide or show the Fx icon and optionally keep the current label. Example 49 colors the Total Amount label using the theme primary color. The 55 focused unit and theme tests pass with 100% statement and line coverage.
- [x] Verify IF conditions with comparisons between calculated columns; a focused evaluator test covers the `IF([margin] >= 0.25, "Healthy", "Review")` pattern. Example 49 includes a Budget Status column using `IF([totalAmount] > 200, "Over Budget", "Within Budget")`; Total Amount values are bold and values over $200 are orange. Cypress coverage checks both examples; all 34 Example 49 tests and 8 focused evaluator tests pass.
- [x] Complete expression editing and validation. Invalid syntax is rejected while unresolved references remain editable; the dialog includes accessible inline errors, expression highlighting, autocomplete, and keyboard-operable pickers. Example 49 passes all 34 Cypress tests.
  - [x] Reject syntactically invalid expressions with an accessible inline error while allowing unresolved references to be saved and corrected from the grid. Plugin unit and Cypress coverage exercise rejection, correction, and the retained calculated value.
  - [x] Highlight column references and operators in an aria-hidden mirror, excluding quoted text and synchronizing textarea scrolling. Focused plugin coverage remains at 100% statements and lines; theme and Example 49 Cypress checks pass.
  - [x] Suggest available columns and built-in functions as the user types, with listbox semantics, keyboard and pointer selection, caret-aware insertion, quoted-text exclusion, and self-reference filtering. The 55 focused tests pass with 100% statement and line coverage; Example 49 passes 34 Cypress tests.
  - [x] Verify keyboard operation for all three expression pickers: Enter opens each picker and activates its focused option; Escape closes the picker and returns focus to its summary. Example 49 passes all 34 Cypress tests.
- [ ] Complete public options and APIs for labels, types, locale and currency, custom functions and formatters, reference restrictions, events, and programmatic column operations. Per-column `calculatedLocale` and `calculatedCurrency` options now customize currency and percentage formatting; 56 focused tests pass with 100% statement and line coverage. The remaining API surface still needs review.
- [ ] Persist and restore definitions and order through grid state and presets. Cover rename, removal, hidden and reordered columns, and dependent references.
- [ ] Verify that the header menu commands and modal dialog has all the necessary localization and translation keys necessary.
- [ ] Verify that Excel export (maybe other export services too) work as intended with this new feature. I assume in Excel export, we'll probably have to do something similar to what we've done with cell formula editor plugin to retain the formulas.
- [ ] Verify against Ag-Grid feature and documentation.
- [ ] Port Example 49 to Angular, React, Vue, Aurelia, and Svelte. Add serial Cypress coverage for each wrapper.
- [ ] Publish Calculated Columns documentation for Vanilla, Angular, React, Vue, Aurelia, and Svelte. Add it to each documentation index and cover installation, registration, styling, Header Menu commands, expressions and types, supported grid operations, and backend limitations.
- [ ] Verify package builds, release metadata, dependency cycles and bundle size, and Formula Editor compatibility. Run final coverage, Cypress, TypeScript, lint, and formatting checks.

## References

- [AG Grid Calculated Columns](https://www.ag-grid.com/react-data-grid/calculated-columns/)
- [AG Grid Calculated Columns API and state](https://www.ag-grid.com/react-data-grid/calculated-columns-api/)
- [AG Grid validation and restrictions](https://www.ag-grid.com/react-data-grid/calculated-columns-validation/)
- [Formula Editor progress](./formula-editor-progress.md)
