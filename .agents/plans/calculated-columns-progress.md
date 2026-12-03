# Calculated Columns Progress

Handoff for development of `@slickgrid-universal/calculated-columns` on `feat/calculated-columns`, draft PR #2963. This PR is stacked on Formula Editor PR #2716. Keep this file current with feature changes and validation.

## Current implementation

- An optional external resource registers a value extractor, calculated-header icon and Header Menu commands. Example 49 demonstrates declared columns and runtime add, edit and remove.
- Same-row `[columnId]` references can chain calculated columns. The evaluator returns errors for missing and circular references and uses `@slickgrid-universal/formula-engine`, extracted from the Formula Editor.
- The dialog includes title, number/currency/percentage/text formatting, expression input and column/function/operator pickers. Invalid syntax is rejected accessibly; unresolved references can be saved and corrected from the grid. Renaming a calculated column clears stale `nameKey` and Column Picker label metadata. Optional `isColumnReferenceable` callback restrictions apply to the Columns picker, autocomplete, and manually entered references. The expression mirror highlights references and operators, and the accessible autocomplete suggests columns and functions while preserving normal textarea editing. Styles use SlickGrid theme variables.
- Latest recorded full Example 49 run: 35 Vanilla Cypress tests passed. The current focused Calculated Columns plugin spec passes 35 tests with 100% statement and line coverage; package TypeScript and `git diff --check` pass.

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
- [x] Verify Calculated Columns dark-mode Sass tokens across all nine theme variants, add the Example 48-style toggle to Vanilla Example 49, and make wrapper Example 60 toggles update both SlickGrid's `darkMode` option and the route-level theme. The dialog uses shared dark menu, text, divider, and form tokens plus native dark control styling. Cypress coverage asserts the route, grid, and dialog all enter dark mode.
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
- [x] Define the current public API and intentionally deferred extensions. The API includes per-column `calculatedLocale` and `calculatedCurrency`, FormulaService custom-function evaluation, custom SlickGrid formatters, grouping and Grid State adapters, programmatic Add/Edit dialogs and removal, `isColumnReferenceable`, and cancellable removal through `onBeforeRemoveCalculatedColumn`. Configurable dialog types/pickers, custom-function picker suggestions, per-column UI locks, broad lifecycle events, and general custom validation remain deferred; see the AG Grid comparison and scope section in the Calculated Columns guide.
- [x] Persist and restore calculated definitions through GridState extensions and presets. The plugin contributes current definitions and restores or replaces them before preset column layout; the existing GridState column list carries visibility and order, while removed definitions are absent from the saved snapshot and dependent expressions retain stable column IDs. The Calculated Columns round-trip tests and all 77 GridState service tests pass; changed production files have 100% statement and line coverage. Runtime preset restore is now verified during plugin initialization; see completed C1.
- [x] Verify localization keys for the Header Menu and modal dialog. Header Menu commands and dialog titles, fields, types, picker controls, accessibility labels, and syntax errors use translation keys with English fallbacks. English and French entries are included in Angular and Aurelia locale resources; 58 focused tests and all 34 Example 49 Cypress tests pass.
- [x] Verify Excel, text, and PDF export with calculated columns. The shared export cell reader evaluates each column's value getter, so calculated values export as values; Excel's provider hook remains for native Formula Editor formulas. Example 49 has a manual Excel export button and currency number formats for Unit Price and calculated monetary columns. Cypress verifies calculated Gross, Tax, and Total values remain numeric and Budget Status remains text.
- [x] Compare with current AG Grid Calculated Columns behavior and record deliberate differences in the Vanilla guide. Core same-row expressions, read-only cells, Header Menu Add/Edit/Remove, dialog editing, locale/currency formatting, reference restrictions, Grid State, client sorting/filtering, grouping, and value export are covered. Keep `#REF!` for a missing reference even though a manual AG Grid check displayed `#PARSE!` after removing a referenced column: a missing target is an invalid reference, while parse errors remain for invalid syntax. Keep removal silent by default with an opt-in cancellable callback; defer configurable types/pickers, broad validation/lifecycle APIs, per-column UI locks, extra menu surfaces, Tree Data, and formula-to-Excel export until concrete SlickGrid use cases justify them.
- [x] Port the Calculated Columns demo to Angular, React, Vue, Aurelia, and Svelte as Example 60, with serial Cypress coverage for each wrapper. Svelte also adds the missing Formula Editor Example 59 so numbering matches the other wrappers.
- [x] Publish Calculated Columns documentation for Vanilla, Angular, React, Vue, Aurelia, and Svelte. All six guides and five framework TOC entries include wrapper-native registration examples, supported operations, Grid State, backend limitations, and links to each wrapper's runnable demo.
- [ ] Verify package builds, release metadata, dependency cycles and bundle size, and Formula Editor compatibility. Run final coverage, Cypress, TypeScript, lint, and formatting checks.
  - user says this seems irrelevant since CI runs after every 3 commits with full unit test line coverage as well.

### Audit follow-ups (2026-11-29)

See [Audit 2026-11-29](#audit-2026-11-29) for evidence. Ordered by impact.

- [x] **C1 (High)** Restore preset definitions at runtime during plugin initialization. `init()` now calls the plugin's `create()` hook with the live grid options and columns before any wrapper applies `presets.columns`, prepares the restored definitions, and calls `grid.setColumns()` only when columns changed. Focused unit coverage verifies an existing definition is replaced and a removed calculated definition is reintroduced. The Vanilla reload regression passes under R9; wrapper rebinding coverage remains R10.
- [x] **P1/P2 (High)** Memoize calculated values per item and column. Cache hits re-read and compare primitive/date source dependencies to preserve live export values, while mutable object inputs bypass caching. The cache clears on the next microtask and is invalidated by cell, row, row-count, and column changes. Sorting 10k rows fell from 666 ms to 87 ms for arithmetic and 1,887 ms to 131 ms for `IF`, at a cost of about 337 gzip bytes; no Common change was needed. Focused coverage is 100% statements and lines.
- [x] **P1/P3 (High)** Compile lazy `IF` calls and validate their argument syntax once per calculated expression. Formula Parser now accepts a small generated-function overlay, so neither Formula Editor nor Calculated Columns copies the full function registry for `IF`. Dynamic custom-function lookup remains per uncached read so FormulaService overrides can change immediately.
- [x] **P4 (Medium)** Add a direct fast path for non-calculated columns in the grid-wide extractor. Ordinary and Formula Editor cells now bypass the calculated evaluator and never call `getEvaluatedCellValue()` through this plugin; FormulaService is consulted only while resolving expression dependencies. A caller-provided extractor is preserved.
- [x] **C2 (Medium)** Match SlickGrid's default source lookup with `Reflect.get(item, field)`, including inherited getters on class-instance rows. The standalone extractor and plugin source resolver both use it. Focused tests cover source fast-path calls and prototype values.
- [x] **P6 (Low, Common affects everyone)** Inline `valueGetter` handling in `SortService.sortComparer` so ordinary sorts no longer allocate a closure per comparison. All 76 SortService tests pass with 100% statement/function/line coverage.
- [x] **P5 (Low)** Maintain an ID/field map of calculated columns during `prepareColumns()`. Aggregation now performs a map lookup per row and follows column replacements without calling `grid.getColumns()`. The focused test verifies the no-scan path and a replacement with a distinct field alias; the plugin retains 100% statement/function/line coverage.
- [x] **D1 (DRY)** Move lazy-`IF` compilation and registration into `formula-engine`. Formula Editor and Calculated Columns now share the compiler/registrar; the duplicate FormulaService method and both lazy patterns were removed. Calculated Columns precomputes its lazy plan during expression compilation.
- [x] **D2 (DRY)** Add `normalizeFormulaOperators()` to `formula-engine` for the `<>` to `!=` and `=` to `==` rewrite. Calculated Columns syntax validation/compilation and Formula Editor validation/evaluation now share it.
- [x] **D3 (DRY)** Use one quote-aware reference scanner for compilation, expression syntax validation, and restricted-reference checks. The scanner preserves quoted bracket text, returns referenced IDs plus transformed text, and supports the repeated-reference compile mapping. 42 focused evaluator/plugin tests retain 100% statement/function/line coverage.
- [x] **D4 (DRY or size)** Share one `ReadonlyMap` of built-in formula functions. Formula Editor uses it directly when no custom overrides exist; Calculated Columns reuses it for syntax validation and every extractor, while dynamic custom functions stay in isolated per-plugin maps. The direct constant avoids a helper-wrapper bundle cost; final measured delta versus the prior compile pass is about +15 gzip bytes for Calculated Columns and +39 for Formula Editor. 184 focused tests retain 100% statements and lines, and custom override removal restores built-ins.
- [x] **D5 to D7 (DRY)** Centralize column labels in `getColumnLabel()`, reuse `getReferenceableColumns()` for both the picker and autocomplete, and add `createGroupingAggregator()` to match FormulaService. `createAggregator()` remains as a backward-compatible alias. Vanilla docs/demo use the aligned name.
- [x] **D8 (Cleanup)** Remove the redundant `presets` cast; `GridOption.presets` is already typed as `GridState` with `extensions`. `GridStateService` now narrows with `ExternalResource & Required<Pick<ExternalResource, 'getGridState'>>` instead of inventing a second structural type. The 77 GridState and 30 plugin tests pass, with TypeScript and OXLint clean.
- [x] **C3 (Low)** Restore and remove Header Menu wrappers for columns no longer present during `prepareColumns()`. The caller's formatter is now also tracked with editor/type settings, so a removed calculated column releases its generated formatter immediately instead of retaining generated state until disposal. Focused replacement tests verify both the menu map and formatter cleanup.
- [x] **C4 (Test)** Make `calculated-columns-themes.spec.ts` work on Windows. `@use 'C:/…'` was parsed as a URL scheme ("Can't find stylesheet to import"). The test now uses a stylesheet path relative to its virtual Sass entry URL; all 27 theme tests pass on Windows.
- [x] **C5 (Coverage)** Exclude Formula Editor's two re-export-only compatibility files and Formula Engine's type-only callback file from V8 coverage. Their executable engine implementations remain included. The focused formula run passes 139 tests, and none of the three 0% shims remains in the coverage report.
- [x] **C6 (Types)** Move production type and interface declarations out of implementation modules. Calculated Columns keeps public types in `src/interfaces/` and evaluator/cache/plugin helper types in a non-exported internal module; Formula Engine exposes its smaller public type set from a single `src/interfaces.ts` file. Both packages export their public types from the package root, while existing Formula Engine subpath type exports remain available. All 64 Calculated Columns package tests and TypeScript pass.
- [x] **C7 (Dead code)** Remove Formula Editor's obsolete `parseFormulaFunctionArguments` re-export after consumers moved to Formula Engine. The test imports the engine directly. `pnpm fallow:dead-code` reports no issues.
- [x] **Docs** Document `Column.valueGetter` and `GridState.extensions` / `ExternalResource.getGridState` in the Vanilla and Angular, Aurelia, React, Svelte, and Vue Grid State guides. The docs distinguish local read operations from backend sorting/filtering and assign extension restoration to the owning resource.

### Re-audit follow-ups (2026-11-29)

See [Re-audit 2026-11-29](#re-audit-2026-11-29) for evidence. Each item marked "Reproduced" was confirmed with a temporary Vitest spec, which was then deleted.

- [x] **R1 (Medium, i18n)** Translate the Header Menu submenu. Reproduced: with `enableTranslate` and a TranslaterService, the "Calculated Columns" root item and its Add, Edit, and Remove items keep their English titles. `SlickHeaderMenu` translates `titleKey` only on `column.header.menu.commandItems` (`translateMenuItemsFromTitleKey`), not on items returned by `commandListBuilder`. `buildCommandList()` now translates the root and child titles at menu-open time through the same helper as the dialog, including `translationNamespace` and `TEXT_*` locale fallback. The focused regression test passes with 100% statement and line coverage for the plugin.
- [x] **R2 (Medium)** Clear stale title metadata when Edit changes a calculated-column title. Reproduced: renaming a column with `nameKey: 'TOTAL'` to "Grand Total" keeps `nameKey`, so a language change, `translateColumnHeaders()`, and translated export headers (`getExportColumnHeaders`) bring back the old translated title. `saveCalculatedColumn()` now clears both `nameKey` and `columnPickerLabel` only when the title changes; expression-only edits retain them. The focused regression test passes with 100% statement and line coverage for the plugin.
- [x] **R3 (Medium)** Exclude internal or hidden-from-UI columns from expression choices. Reproduced: `_checkbox_selector` appeared as a referenceable column. The Columns picker and autocomplete now exclude columns marked `excludeFromColumnPicker` or `excludeFromHeaderMenu`, while manually entered references still resolve. `prepareColumns()` also skips Header Menu wrapping for `excludeFromHeaderMenu` columns and restores an existing wrapper if that flag changes at runtime. The focused regression test passes with 100% statement and line coverage for the plugin.
- [x] **R4 (Medium, security and consistency)** Keep calculated titles as plain text after GridState restore. Add and Edit store the title as a text-only `<span>`, but `getGridState()` saves it as a string and `create()` previously restored that string. `applyHtmlToElement` could then render it as HTML in the header. `create()` now converts restored string names into text-only elements using the same helper as Add/Edit, so markup remains literal even after reload. The preset regression test verifies no `<b>` element is created, while GridState serialization remains plain text.
- [x] **R5 (Low)** Prevent generated column IDs from silently rebinding stale references. Reproduced: after restoring `calculated-1` and `calculated-3`, where `calculated-3` references the removed `[calculated-2]` and shows `#REF!`, the next Add created `calculated-2` and changed the dependent value. Add now reserves existing IDs and fields plus reference IDs from all existing expressions and the expression being added. The focused test verifies the dependent remains `#REF!` and the new column cannot generate an ID it references itself.
- [x] **R6 (Low, API)** Expose public cache invalidation. Reproduced: when a custom function reads app state (`TAX_RATE()`) and that state changes after a read in the same task, the cached value stays stale because the cache revalidates only source columns and callback identity. `CalculatedColumnsPlugin.clearCache()` now clears the protected evaluator cache safely before or after initialization. The focused test verifies same-task external state remains cached until callers explicitly invalidate, and the Vanilla, Angular, Aurelia, React, Svelte, and Vue guides document calling it before refresh when custom functions read external state. Example 49 clears it when the tax rate changes.
- [x] **R7 (Low, UX)** Add optional `onBeforeRemoveCalculatedColumn` for removals with direct formula dependents. The callback receives the removed column, its dependent calculated columns (matched by ID or field), and the grid; returning `false` cancels removal. With no callback, removal remains silent and dependents display `#REF!`. Focused tests cover cancellation, field references, and default behavior.
- [x] **R8 (Low, perf)** Resolve custom functions only when FormulaService's registry version changes, precompile nested `IF` branch plans, and cache every newly evaluated calculated-column result with its own source dependencies. A 5,000-row display-pass benchmark reduced custom-function lookups from 10,006 to 2 on the first run and 0 on subsequent runs; median runtime was 78 ms, within the earlier 74–81 ms baseline range, so total runtime was effectively unchanged for this workload. Focused tests cover registry refreshes, nested branch plans, chained result reuse, and cache invalidation when a source changes.
  - The earlier P1/P2 sort and filter timings remain historical; this benchmark covers calculated-column display reads.
- [x] **R9 (Vanilla test)** Add an Example 49 reload/preset Cypress regression for C1: add a column, save GridState, reload, and verify order, visibility, and values. Following intermittent CI failures, isolate the test with a fresh page on every retry and assert restored headers and values instead of internal GridState fields or generated column IDs. The user confirmed the updated test passes locally; CI confirmation remains pending.
- [x] **R10 (Wrapper test)** Add Calculated Columns Example 60 demos and copy the complete Vanilla Example 49 Cypress spec into Angular, React, Vue, Aurelia, and Svelte. Each wrapper spec keeps the same scenarios and changes only the route and heading assertion; all use the single grid's generic container selector. The matching Formula Editor Example 59 specs use the same full suite as Vanilla, including Svelte. Framework docs link to their runnable examples.

## Audit 2026-11-29

Scope: only the Calculated Columns PR (#2963) diff against `feat/cell-formula-plugin` (`ffac4351a`), including the `formula-engine` extraction and changes to `packages/common`. The Formula Editor feature was audited previously.

### Common package changes: necessary and generic

All changes are additive, contain no Calculated Columns–specific logic, and add only a few hundred bytes to Common:

| Change | Verdict |
| --- | --- |
| `Column.valueGetter` + Sort/Filter/formatter-export/copy managers | Needed because Common cannot depend on an optional package. Backend `queryField*` paths are preserved. Document it as a public API, and see P6. |
| `SlickDataView` skips the formatted-data cache when `valueGetter` is set | Needed because computed values depend on other fields. Grids without the plugin are unaffected. |
| `GridState.extensions` + `ExternalResource.getGridState` + `GridStateService` | Generic and reusable by other plugins. Saving works; restore is now handled by the plugin's `init()` (C1 complete). |
| `slickCellExternalCopyManager` `val != null` branch | Needed so a calculated `0` is copied. |

### Bundle size (esbuild, minified, Common and Binding external)

| Entry | Minified | Gzip |
| --- | --- | --- |
| `formula-engine` | 14.1 KB | 5.2 KB |
| `calculated-columns` (including engine) | 41.9 KB | 13.3 KB |
| `formula-editor` (including engine) | 77.9 KB | 23.8 KB |

The engine extraction removed about 560 lines from `formula.service.ts` without duplicating code, and the Formula Editor's `formula-errors` and `formula-functions` modules are thin re-exports. Shared lazy-`IF`, operator, and registry exports add about 306 gzip bytes to Calculated Columns and 240 gzip bytes to Formula Editor versus the original standalone bundles because each feature carries the shared engine implementation. A consumer loading both features downloads that engine implementation once.

### Performance (Node 24, built `dist`, 10k rows)

| Scenario | Result |
| --- | --- |
| `[qty] * [price]` | 23.5 ms / 10k reads |
| Three-column chain | 49.2 ms / 10k reads |
| `IF([g] > 50, "Over", "Under")` | 84.9 ms / 10k reads |
| `ROUND(SUM(...) * 1.15, 2)` | 42.8 ms / 10k reads |
| Sort 10k rows, arithmetic (about 236k reads) | 666 ms live, compared with 37 ms using precomputed keys |
| Sort 10k rows, `IF` | 1,887 ms live, compared with 80 ms using precomputed keys |

The completed source-validated cache changes the measured arithmetic sort to 87 ms and the `IF` sort to 131 ms. The completed compile/DRY pass removes per-read lazy-`IF` scanning, syntax validation, and full registry copying; 10k first reads of `IF` complete in 77.9 ms. Parser tokenization on each uncached cell and dynamic custom-function lookup remain.

### Validation run during audit

- `pnpm exec vitest run --config test/vitest.config.mts packages/calculated-columns/src/__tests__/calculated-columns-themes.spec.ts`: 27 tests passed on Windows after fixing C4. The other three focused files previously passed with 51 tests.
- Memoization: 37 focused Calculated Columns tests pass with 100% statement and line coverage for `calculated-columns.ts` and `calculated-columns-plugin.ts`. Package build and TypeScript pass. Re-measured bundle: 41.1 KB minified / 13.0 KB gzip, including Formula Engine (+337 gzip bytes from memoization).
- Coverage configuration: 139 Formula Engine/Editor tests pass. V8 no longer reports the three re-export/type-only shims as 0%; the Formula Engine implementation files remain in coverage.
- Formula compile/DRY: 270 Formula Engine, Formula Editor, and Calculated Columns tests pass. Formula Parser and Syntax, Formula Editor, and the changed Calculated Columns production files have 100% statement and line coverage. TypeScript, package builds, OXLint, and Prettier pass.
- Source extraction fast path: 40 focused evaluator/plugin tests pass with 100% statement, function, and line coverage for the changed production files. Ordinary cells bypass FormulaService, while calculated dependencies still resolve Formula Editor values.
- Common sort allocation: 76 SortService tests pass with 100% statement, function, and line coverage. Formula range coverage passes, and Fallow dead-code reports no issues.

## Re-audit 2026-11-29

Scope: an independent review of the audit above and its follow-ups (C1 to C7, P1 to P6, D1 to D8, Docs) at `a8ac616a2`. I read the full `calculated-columns` and `formula-engine` sources, the Common diff since `ffac4351a`, and the relevant Common consumers.

### Previous findings verified

| Item | Result |
| --- | --- |
| C1 preset restore | Confirmed. `init()` calls `create()` on the live columns and calls `setColumns()` only when they changed. External resources never receive a second `create()` call, because `ExtensionService` calls `create()` only for built-in extensions. In Vanilla, the grid columns and `sharedService.allColumns` are the same array, so `applyColumnLayout()` finds restored columns. The Vanilla regression passes (R9); the full wrapper Example 60 specs now cover matching runtime column and preset behavior (R10). |
| P1/P2 memoization | Confirmed correct. Cache entries revalidate primitive and date source values, treat mutable object values as cache misses, and clear on the next microtask and on row, row-count, cell, and column changes. Lazy `IF` records only evaluated sources, which is enough because a branch change requires a condition-source change. Custom functions that read external state are not revalidated (R6). |
| Deep chains and cycles | Confirmed. Deferred evaluation at depth 64 keeps pending columns in `visiting`, so cycles longer than the depth limit still resolve to `#CIRCREF!`. |
| P3/D1 to D4 sharing | Confirmed. One quote-aware scanner, `normalizeFormulaOperators()`, the shared lazy-`IF` compiler, and `FORMULA_BUILT_IN_FUNCTIONS` are used throughout. Neither package uses `eval` or `new Function`. The dialog uses `innerHTML` only for a static template. |
| P4/C2 fast path | Confirmed. Non-calculated columns bypass the evaluator and use `Reflect.get` or the caller's extractor. |
| P5/C3 lifecycle | Confirmed. The calculated lookup map is rebuilt in `prepareColumns()`. Removed columns release their menu builders and caller options, and generated formatters are removed on disposal. |
| P6 and Common changes | Confirmed generic and additive. Sort, filter, the copy managers, the export cell reader (`formatCellOutput`), resize-by-content, and grouping (`getGroupingValue`) all read calculated values. `updateCell()` indexes all columns, hidden ones included, so the paste refresh targets the correct cells. |
| C4 to C7, D8 | Confirmed. The theme spec runs on Windows, the interfaces live in `src/interfaces/`, and TypeScript and OXLint are clean. |
| Bundle and performance numbers | Not re-measured. |

### New findings

R1 to R10 are listed under [Re-audit follow-ups](#re-audit-follow-ups-2026-11-29). R1, R2, R3, R5, and R6 were reproduced with a temporary spec, since deleted. R4 follows from reading `applyHtmlToElement` alongside the plugin's save and restore code; R7 has since been implemented and covered. R8 to R10 have been addressed in the follow-up implementation; wrapper Cypress execution remains for CI confirmation.

### Validation run during re-audit

- `pnpm exec vitest run --config test/vitest.config.mts packages/calculated-columns packages/formula-engine packages/formula-editor packages/common/src/services/__tests__/{sort,filter,gridState}.service.spec.ts --coverage.enabled`: 13 files and 529 tests passed. `calculated-columns` and `formula-engine` have 100% statement, function, and line coverage and 96.86% branch coverage.
- `tsc --noEmit -p packages/calculated-columns/tsconfig.json` and `tsc --noEmit -p packages/formula-engine/tsconfig.json`: pass.
- `oxlint packages/calculated-columns/src packages/formula-engine/src`: pass.
- Cypress Example 49's reload/preset regression passes (R9, user-run).

## References

- [AG Grid Calculated Columns](https://www.ag-grid.com/react-data-grid/calculated-columns/)
- [AG Grid Calculated Columns API and state](https://www.ag-grid.com/react-data-grid/calculated-columns-api/)
- [AG Grid validation and restrictions](https://www.ag-grid.com/react-data-grid/calculated-columns-validation/)
- [Formula Editor progress](./formula-editor-progress.md)

## Stacked PR audit · 2026-11-30

Reviewed Formula Editor #2716 at `6daf7303e` (then named `formula-plugin`) and Calculated Columns #2963 at `ae8f2975e`. The following are open follow-ups to the earlier audit.

### Correctness before further optimization

- [x] **R11 (high) Preserve dependencies on memo hits inside a calculation.** Reproduced through the standalone extractor. With x=1, A=[x]+1, B=[x]+2 and Total=[A]+[B], reading Total yields 5. Change x to 10 in the same turn and read B. It returned 3 instead of 12. Implementation is complete. Regression coverage verifies shared source dependencies and cached intermediates.
- [x] **R12 (high) Snapshot mutable Dates when recording dependencies.** A custom MILLIS([x]) returning x.getTime() yielded 1, then still yielded 1 after x.setTime(2) in the same turn. Clearing the cache produced 2. Implementation now clones Date values in dependency snapshots and compares both type and timestamp. Added regression coverage for in-place mutation and Date-to-number replacement.
- [x] **R13 (medium) Reserve synthetic IF names case-insensitively in Formula Engine.** With a registered __CALCULATED_IF_0 returning 10, `IF(TRUE,1,2)+__calculated_if_0()` returned 2 instead of 11. The parser folds identifiers to uppercase, while the shared compiler reserved source spellings verbatim. The compiler now normalizes occupied names, with mixed-case coverage in Formula Engine and both feature packages.

### Production size, reuse and runtime

Measured source entry points before the fix pass with esbuild 0.28.2, minified browser ESM, Common and Binding external, and Formula Engine resolved to source. Sizes are bytes, compressed independently using gzip -n. The combined entry exports both packages in one build.

| Public entry | Minified JS | Gzip |
| --- | ---: | ---: |
| Formula Editor on PR #2716 | 77,343 | 23,426 |
| Formula Editor on PR #2963 | 78,259 | 23,759 |
| Formula Engine | 15,717 | 5,946 |
| Calculated Columns | 44,515 | 14,107 |
| Calculated extractor only, imported through package root | 18,056 | 6,948 |
| Formula Editor and Calculated Columns together | 108,366 | 32,169 |

The shared engine adds 333 gzip bytes to the editor-only build across PR tips. Adding Calculated Columns to the current editor costs 8,410 gzip bytes in the combined build. Keep the shared engine and independent optional packages. Existing default-theme CSS artifacts measure another 1,118 bytes gzip for Formula Editor and 2,069 for Calculated Columns. CSS was measured from local dist without rebuilding.

- [x] **R14 (small, low-risk hot-path reduction)** Skip lazy-function map allocation when an expression has no eligible lazy IF calls. For lazy IF calls, register callbacks directly into one copy of the custom-function map. Reuse the parser empty references map. Exact source bundle comparison saves 20 minified bytes and 5 gzip bytes. A Node 24 benchmark over 100,000 rows showed arithmetic at 294.9 ms before and 292.4 ms after, and IF at 520.4 ms before and 476.5 ms after, using the median of seven warmed runs. The three focused specs pass 163 tests.
- [x] **R15 (bundle isolation)** Added the `@slickgrid-universal/calculated-columns/value-extractor` package subpath for the standalone evaluator and documented it. Node self-reference import and evaluation passed. In an esbuild consumer comparison, importing the extractor from the package root retained Common and Binding imports and measured 18,146 minified bytes / 6,954 gzip bytes. The subpath omitted both imports and measured 17,947 minified bytes / 6,840 gzip bytes.
- [x] **R16 (Formula Editor, wide grids)** Formula Editor now builds the column ID list only when a formula contains stable `REF(COLUMN(...))` syntax outside quoted text. A FormulaService regression verifies ordinary and quoted text formulas skip enumeration while stable references still resolve after a simple formula. On a 5,000-column grid, 5,000 direct formula evaluations took 302.0 ms with the prior column scan and 26.8 ms with the change. The Formula Editor source bundle changed from 78,884 to 79,031 minified bytes and from 23,826 to 23,762 gzip bytes. Its focused spec passes 123 tests.
- [x] **R17 (calculated sort) — reverted 2026-12-01.** A sort-pass `WeakMap` cache in `SortService` evaluated each `valueGetter` once per row, improving a 10k-row arithmetic sort from 112.4 ms to 62.9 ms. The 2026-12-01 audit removed it, because it added 395 minified / 120 gzip bytes to `common` for every user while only helping optional Calculated Columns sorts, which the plugin memo cache already accelerates. SortService again reads `valueGetter` inline.

Fix pass 2026-11-30: implemented R11–R17 with regression coverage or package-entry smoke validation. Focused specs pass 163 tests for R11–R14, 123 Formula Editor tests for R16 and 77 SortService tests for R17. All listed findings are complete.

Validation from the preceding audit: 458 tests passed across 13 focused Vitest files in Calculated Columns, Formula Engine, Formula Editor and Excel Export. R11–R13 were separately reproduced against a fresh source bundle. Browser interactions, wrapper Cypress suites, full coverage and end-user application bundle sizes were outside that measurement.

### Final audit follow-up · 2026-11-30

Reviewed Formula Editor #2716 at `6daf7303e` and Calculated Columns #2963 at `e90e4886d`. The current checkout passed 541 tests across 14 focused Vitest files. Browser timing, Cypress, and a separate test run on the first branch were not included.

- [x] **R18 (P1, Calculated Columns)** Preserve tagged literal values in cached intermediate results and unwrap at the public extractor boundary. With `A = "#REF!"` and `B = [A]&"x"`, B now returns `#REF!x` regardless of read order. Regression coverage includes both read orders and actual errors. The focused spec passes 19 tests with 100% statement and line coverage for `calculated-columns.ts`; package TypeScript and Prettier checks pass.
- [x] **R19 (P2, Formula Editor)** Calculate visible-column positions once per drag and reuse each source series calculation. Regression coverage includes leftward fills over hidden columns and numeric and mixed series. A 5,000-column numeric fill measured 75.6 ms before and 4.3 ms after, median of seven warmed Node 24 runs. The focused drag-fill spec passes 17 tests with 100% statement and line coverage. TypeScript, lint and Prettier pass. The editor source bundle increased by 31 minified bytes and 10 gzip bytes using the final audit settings.
- [x] **R20 (P3, Formula Editor)** Reuse the exported-column index lookup for direct A1 references, with standalone and missing-column fallbacks, and remove the duplicate leading-dollar check. Keep row-number parsing to preserve behavior for very large row numbers. Regression coverage includes reordered and omitted columns, absolute references and both lookup paths. The FormulaService spec passes 124 tests with 100% statement and line coverage; TypeScript, lint and Prettier pass. The editor source bundle increased by 20 minified bytes and 15 gzip bytes using the final audit settings.
- [x] **R21 (P3, Calculated Columns)** Reuse the selected source extractor for ordinary columns and calculated dependencies, wrapping it for row-ID lookup only when Formula Editor is present. Regression coverage checks custom extractors, provider integration, missing IDs and standalone row-ID access. The plugin spec passes 39 tests with 100% statement and line coverage; TypeScript, lint and Prettier pass. For 20,000 rows with two calculated reads each, the median of nine warmed Node runs was 63.8 ms before and 63.0 ms after. The minified plugin bundle grew by 1 byte and 15 gzip bytes using the final audit settings.

Final audit source bundle measurements with esbuild 0.28.2, minified ESM, Common and Binding external, CSS excluded: Formula Editor first PR 77,411 bytes / 23,498 gzip; Formula Editor stacked PR 78,524 / 23,893; Calculated Columns plugin 44,825 / 14,217; standalone extractor 17,966 / 6,849. These measurements use the same settings for all entries.

### Shared-package footprint audit · 2026-12-01

Goal: keep both optional features from affecting production size for users who do not install them. Measured with esbuild 0.28.2, minified ESM, all bare imports external, gzip optimal.

| `common` entry | Minified | Gzip |
| --- | ---: | ---: |
| master | 697,725 | 170,908 |
| Before this audit (PR #2963 tip) | 698,696 | 171,223 |
| After this audit | 698,269 | 171,098 |

- [x] **S1** Reverted R17's sort-pass cache in `SortService`, saving 395 minified / 120 gzip bytes. All 76 SortService tests pass with 100% statement and line coverage.
- [x] **S2** Restored `export type * from './interfaces/index.js'` in `common/src/index.ts`. Since the interface index is type-only, this avoids emitting an empty runtime module.
- [x] **S3** Removed the leftover `box-sizing: border-box` from the `input.editor-text` rule in `common` `slick-editors.scss`. It changed every text editor's sizing, while `slick-formula.scss` already sets it for `.formula-editor-input`.
- [x] **S4** Moved the Formula Editor Sass variables from `common/_variables.scss` to `formula-editor/src/styles/_slick-formula-variables.scss`, which is forwarded by `slick-formula.scss` and configurable with `@use ... with (...)`. Dropped 36 unused variables (`ref-cell-*` and tokens 7–10). Compiled CSS is byte-identical for all themes, and `_variables.scss` matches master.
- [x] **D9 (DRY)** Added `isFormulaPositionInString()` to `formula-engine`, replacing the duplicated quoted-text caret checks in the Formula Editor cell editor and the Calculated Columns dialog. The doubled-quote case (`"a""b"` with the caret between the quotes) is now treated as inside the string by both.
- [x] **D10 (DRY)** `rewriteExcelHelperCounta()` reuses `parseFormulaFunctionArguments()` instead of its own argument scanner.

Optional bundles with Common and Binding external and the engine resolved to source: Formula Editor went from 78,532 / 23,924 to 78,264 / 23,832 bytes (minified / gzip); Calculated Columns from 44,628 / 14,142 to 44,570 / 14,114; Formula Engine from 15,751 / 5,927 to 15,897 / 5,985.

The remaining `common` changes are generic and additive: `Column.valueGetter` reads in filter, sort, copy, export and the DataView cache planner; the `GridState.extensions` hook; the `ExcelExportCellProvider` types; and the `enableFormulas` plugin flag mapping. Together, both PRs add 544 minified / 190 gzip bytes to `common`. `excel-export` adds 954 / 285 for its generic cell-provider hooks.

Validation: 100 focused Formula Engine, Formula Range, cell editor and Calculated Columns plugin tests pass, with 100% statement and line coverage for the changed plugin, editor and range files; 76 SortService tests pass with 100% statement and line coverage. TypeScript passes for `common`, `formula-engine`, `formula-editor` and `calculated-columns`; OXLint and Prettier pass on changed files.

### Package manifest audit · 2026-12-01

- [x] All three new package manifests contain the standard `name`, `version`, `description`, ESM entry points, conditional exports, `types`, public publish config, publish files, scripts, MIT license, author/homepage/repository/bugs metadata, and the expected workspace dependencies.
- [x] Formula Editor and Calculated Columns retain `browserslist` and Sass build dependencies because they publish compiled styles. Formula Engine no longer carries that unrelated styles-only field.
- [x] All three package versions now match the repository's current `11.1.0` release line.
- [x] Formula Editor's `tsconfig.json` now references `binding`, matching its runtime dependency.
