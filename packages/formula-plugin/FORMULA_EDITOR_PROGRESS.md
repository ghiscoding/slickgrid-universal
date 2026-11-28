# Formula Editor Plugin Progress

Handoff for future AI/dev sessions. Detailed history is in the git log of this file and the `feat/cell-formula-plugin` commits (PR #2716).

## Maintenance Rule
- Update this file in the same commit as any formula-plugin change.
- Keep it short and factual: what changed, why, how it was validated, and any new constraints.

## Current Status (2026-11-21)
- Target scope: AG Grid / Syncfusion formula parity, not an Excel equivalent. Grouping support is kept intentionally (AG Grid lists it as unsupported).
- Every documented AG Grid Formula Editor behavior is covered: default editor for `allowFormula` columns, custom-editor opt-out, selection-model fallback, opt-in `validateFormulas`, error tooltips and `formulaDataSource`. Range handles are covered by range-endpoint dragging rather than visible handles.
- Functions: all AG Grid functions plus the Syncfusion set (`ABS`, `ROUND`, `MOD`, `SQRT`, `RANDOM`/`RAN`, `CONCATENATE`) and `NA`. `SUMPRODUCT` and Excel-style `SUMIF` resizing were removed; mismatched `SUMIF` ranges return `#VALUE!`.
- Size: about 5,020 production source lines; bundle about 74 KB minified / 22 KB gzipped, excluding `@slickgrid-universal/*`.
- Performance (5,000 rows): init about 70 ms and a full evaluation pass about 50 ms. Deep dependency chains defer nested cells past 64 levels to an explicit stack, so they cannot overflow the call stack.
- Security: formula text is rendered only through DOM text APIs, there is no dynamic code evaluation, reference expansion is bounded, highlight dictionaries use null-prototype objects, and formulas the grid cannot parse (for example DDE payloads with `|`) are exported to Excel as text.
- Validation: unit tests at 100% statement/line coverage (Codecov patch and project 100%). Framework Cypress suites (Vanilla Example 48, framework Example 59) run in CI.

## Scope Decisions
- Kept: grouping (grouped references, `createGroupingAggregator`, grouped Excel export with the Formula References helper sheet), wildcard criteria, `NA()`, `#NUM!`/`#NULL!`/`#N/A`, Excel 1900 date serials.
- Removed: `SUMPRODUCT`, `SUMIF` sum-range resizing, unused `renderFormulaReferenceHighlights`/`extractExcelReferences`, the `debug` editor param, and `hasFormula`/`getFormula` from the export provider contract. Formula-specific Excel export logic (row/column lookups, grouped row positions, the Formula References helper sheet, workbook names/functions) lives in `FormulaService` through generic `ExcelExportCellProvider` hooks, so `excel-export` stays small for grids without formulas.
- Rejected: whole-row reference picking (needs a row-number column first), whole-column drag-handle expansion, double-click fill, colored resize handles, a strict selection-prerequisite mode, and replacing the contenteditable autocomplete.

## Key Constraints
- Full range visuals need `enableSelection: true` with `selectionOptions.selectionType` set to `'cell'` or `'mixed'`; otherwise highlights fall back to CSS classes and a one-time warning is logged.
- Formulas are stored as stable `REF(COLUMN("id"),ROW("id"))` references; the editor shows A1 references based on displayed rows (grouping, filtering and paging).
- Row caches last one synchronous pass and clear on DataView events, so in-place dataset mutations need the usual `dataView.refresh()`.
- Use `autoEdit: false` when combining formula editing and drag-fill.
- `formulaDataSource` does not persist absolute-reference (`$`) markers; use formula snapshots when they matter.

## Open Work
- [x] Fix cold dependency chains overflowing the call stack (depth-bounded deferral; keeps cycle detection and lazy IF for every formula shape).
- [x] Avoid exponential work when rewriting nested COUNTA calls for Excel export; regression added.
- [x] Reuse row and column lookups across formula cells during Excel export; preserve standalone and grouped export behavior.
- [x] Reuse row coordinates during formula drag-fill and undo, clearing cached data when DataView changes.
- [x] Avoid repeatedly scanning the expression when generating range reference placeholders.
- [x] Consolidate the five Formula Editor Cypress suites while preserving serial order. Vanilla Cypress passed; framework runs remain for CI.
- [x] Share formula string-literal decoding between evaluation and Excel export.
- [x] Final audit: one shared quoted-string pattern and scanner (fixes the Excel `COUNTA` helper rewrite treating `\"` as a string end), the function registry is copied only for lazy `IF`, column ids are reused by nested evaluations, references resolve by column index with one cell key each, sticky-regex tokenizer, and shared parser operand/error helpers. Benchmark of 3,000 formula cells went from about 253 ms to 182 ms.
- [x] Evaluate Calculated Columns as a separate optional package and identify reusable Formula Editor code. The implementation belongs in a second PR stacked on PR #2716.
- [x] Extract the expression parser, function registry, error codes, and quoted-string helpers into `@slickgrid-universal/formula-engine`. Formula Editor keeps its public exports and per-cell reference resolution. The focused Vitest run passed 371 tests with 100% statement and line coverage across both formula packages.
- [x] Add Vanilla Example 49 with editable Revenue and Cost inputs, chained Profit and Margin expressions, Header Menu commands, and a dialog with formatting options and expression pickers.
- [x] Move the Header Menu commands, modal, header icon, and value extractor wiring into `CalculatedColumnsPlugin`. Example 49 registers the plugin and supplies its column definitions.

## Calculated Columns Handoff

- Base `feat/calculated-columns` on `feat/cell-formula-plugin`. Open the second PR against `feat/cell-formula-plugin` and use GitHub's **Create stack** option to link it to PR #2716. GitHub automatically rebases the remaining stack when the bottom PR merges. [Creating stacked pull requests](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-stacked-pull-requests)
- Add `@slickgrid-universal/calculated-columns` as an external resource. A column definition such as `{ id: 'profit', name: 'Profit', calculatedExpression: '[revenue] - [cost]' }` defines a read-only value for each row without storing it in the row item. Support references to other calculated columns, cycle and missing-column errors, and adding, editing, and removing definitions through the header menu. [AG Grid Calculated Columns](https://www.ag-grid.com/react-data-grid/calculated-columns/)
- Extract the tokenizer, expression parser, function registry, error codes, and quoted-string helpers into a shared optional package such as `@slickgrid-universal/formula-engine`. Both feature packages can use that engine independently. Preserve existing Formula Editor exports, function behavior, and lazy `IF` evaluation. Each feature resolves its own references. The Formula Editor owns A1 and stable row references, range picking, drag-fill, and Excel formula translation. Calculated Columns owns same-row `[columnId]` references and its column dialog.
- Resolve calculated values before formatting. SlickGrid's `dataItemColumnValueExtractor` covers rendering and some core paths, while client-side sorting, filtering, and exports also read row fields directly. Trace those paths so they see the same typed result. Verify that changing a source cell or a column expression refreshes dependent values.

## Fast Verification
- `vitest run --config test/vitest.config.mts packages/formula-engine packages/formula-plugin packages/excel-export --coverage.enabled --coverage.include='packages/formula-engine/src/**' --coverage.include='packages/formula-plugin/src/**'`
- `pnpm exec tsc --noEmit -p packages/formula-plugin/tsconfig.json`
- `pnpm cypress:ci --spec test/cypress/e2e/example48.cy.ts` (Vanilla demo served on port 8888)
- `pnpm run fallow:dead-code`
