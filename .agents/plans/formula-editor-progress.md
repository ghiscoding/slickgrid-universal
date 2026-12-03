# Formula Editor Plugin Progress

Handoff for future AI/dev sessions. Detailed history is in the git log of this file and the `feat/cell-formula-editor` commits (PR #2716).

## Maintenance Rule
- Update this file in the same commit as any formula-editor change.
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
- [x] Shared-package footprint audit (2026-12-01):
  - Removed the leftover `box-sizing` rule from the `common` editor styles.
  - Restored `export type *` for the `common` interfaces.
  - Moved the formula Sass variables to `src/styles/_slick-formula-variables.scss`, dropping 36 unused ones; compiled CSS is identical.
  - Added a shared quoted-text position helper to the engine and reused its argument parser for the Excel `COUNTA` rewrite.
- [x] Package manifest audit (2026-12-01): aligned all three new packages with the `11.1.0` release line, removed the styles-only `browserslist` field from Formula Engine, and added Formula Editor's missing `binding` TypeScript project reference.

  See S1–S4 and D9–D10 in the Calculated Columns progress file.
- [x] Reuse export column indexes for direct A1 reference remapping, retaining standalone and missing-column fallbacks. The FormulaService spec passes 124 tests with 100% statement and line coverage. See R20 in the Calculated Columns progress file.
- [x] Optimize wide horizontal drag-fill by reusing visible-column positions and source series calculations. A 5,000-column fill improved from 75.6 ms to 4.3 ms in a warmed Node benchmark; 17 focused tests pass with 100% statement and line coverage. See R19 in the Calculated Columns progress file.
- [x] Fix cold dependency chains overflowing the call stack (depth-bounded deferral; keeps cycle detection and lazy IF for every formula shape).
- [x] Avoid exponential work when rewriting nested COUNTA calls for Excel export; regression added.
- [x] Reuse row and column lookups across formula cells during Excel export; preserve standalone and grouped export behavior.
- [x] Reuse row coordinates during formula drag-fill and undo, clearing cached data when DataView changes.
- [x] Avoid repeatedly scanning the expression when generating range reference placeholders.
- [x] Consolidate the five Formula Editor Cypress suites while preserving serial order. Vanilla Cypress passed; framework runs remain for CI.
- [x] Add the Svelte wrapper's matching Example 59 for cell Formula Editor, with editable spreadsheet formulas and focused Cypress coverage. Local Svelte diagnostics are blocked by the missing `slickgrid-svelte` workspace link in `node_modules`; verify the spec in CI.
- [x] Share formula string-literal decoding between evaluation and Excel export.
- [x] Final audit: one shared quoted-string pattern and scanner (fixes the Excel `COUNTA` helper rewrite treating `\"` as a string end), the function registry is copied only for lazy `IF`, column ids are reused by nested evaluations, references resolve by column index with one cell key each, sticky-regex tokenizer, and shared parser operand/error helpers. Benchmark of 3,000 formula cells went from about 253 ms to 182 ms.
- [x] Evaluate Calculated Columns as a separate optional package and identify reusable Formula Editor code. The implementation belongs in a second PR stacked on PR #2716.

Calculated Columns work is tracked in [calculated-columns-progress.md](./calculated-columns-progress.md).

## Fast Verification
- `vitest run --config test/vitest.config.mts packages/formula-engine packages/formula-editor packages/excel-export --coverage.enabled --coverage.include='packages/formula-engine/src/**' --coverage.include='packages/formula-editor/src/**'`
- `pnpm exec tsc --noEmit -p packages/formula-editor/tsconfig.json`
- `pnpm cypress:ci --spec test/cypress/e2e/example48.cy.ts` (Vanilla demo served on port 8888)
- `pnpm run fallow:dead-code`
