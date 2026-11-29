# Calculated Columns Progress

Handoff for development of `@slickgrid-universal/calculated-columns` on `feat/calculated-columns`, draft PR #2963. This PR is stacked on Formula Editor PR #2716. Keep this file current with feature changes and validation.

## Current implementation

- An optional external resource registers a value extractor, calculated-header icon and Header Menu commands. Example 49 demonstrates declared columns and runtime add, edit and remove.
- Same-row `[columnId]` references can chain calculated columns. The evaluator returns errors for missing and circular references and uses `@slickgrid-universal/formula-engine`, extracted from the Formula Editor.
- The dialog includes title, number/currency/percentage/text formatting, expression input and column/function/operator pickers. Styles use SlickGrid theme variables.
- Validation at the last stable checkpoint: 17 Vanilla Cypress tests passed. Focused formula-engine, formula-editor, calculated-columns and Excel-export Vitest tests passed with 100% statement and line coverage. Check current CI and rerun after changes.

## Remaining work

- [ ] Make calculated values work consistently across client-side sorting, filtering, grouping, aggregations, clipboard and text, Excel and PDF export. Trace existing extraction paths and add integration coverage. Decide and document backend behavior.
- [ ] Audit expression evaluation and Formula Editor integration. Verify lazy `IF`, custom functions, strings, dates, missing references, cycles, deep chains, and formulas that reference calculated columns in both directions. Address performance and cache invalidation for edits, data refreshes and column updates.
- [x] Suppress configured cell editors and clipboard paste writes for calculated columns. Use the Header Menu to edit formulas. Unit coverage verifies edit cancellation, paste writes to source cells, formula recalculation, and restoration of column settings.
- [ ] Run the Example 49 browser regressions for double-click, Enter, and a paste range spanning a source column and two calculated columns. The paste check inspects the underlying row as well as the displayed values.
- [ ] Audit paste and undo when the changed range contains only source columns. The copy manager refreshes destination cells individually, so dependent calculated cells outside that range may need a row refresh.
- [ ] Improve expression editing and validation. Evaluate inline autocomplete, token highlighting, error messages, unknown functions, invalid syntax, cycles and picker keyboard interaction against the AG Grid reference. Define when invalid expressions may be saved.
- [ ] Design public options and lifecycle APIs, including configurable labels, available types, custom functions and formatters, reference restrictions, events and programmatic column operations. Avoid hard-coded locale and currency assumptions.
- [ ] Persist and restore calculated column definitions and order through grid state and presets. Verify rename, removal, hidden columns, reordered columns and dependent references.
- [ ] Check Angular, React, Vue and Aurelia integration, add corresponding examples and serial Cypress coverage, and document registration, styles, APIs and feature interactions for each framework.
- [ ] Validate themes, dark mode, accessibility, keyboard operation and multiple grids. Test initialization, disposal, reinitialization and changing columns after plugin registration.
- [ ] Audit package build, dependencies, release and bundle size. Confirm all existing Formula Editor exports and behavior remain compatible after the shared-engine extraction.
- [ ] Before marking complete, run targeted tests with 100% statement and line coverage for each changed production file, applicable Cypress suites, TypeScript, lint, formatting and dependency-cycle checks. Update this file with results.
- [ ] When done with all tasks, replicate vanilla example 49 (Calculated Columns) to all framework wrappers

The list above identifies work to investigate and implement. Exact parity and public API choices remain to be decided as the feature develops.

## References

- [AG Grid Calculated Columns](https://www.ag-grid.com/react-data-grid/calculated-columns/)
- [AG Grid Calculated Columns API and state](https://www.ag-grid.com/react-data-grid/calculated-columns-api/)
- [AG Grid validation and restrictions](https://www.ag-grid.com/react-data-grid/calculated-columns-validation/)
- [Formula Editor progress](./formula-editor-progress.md)
