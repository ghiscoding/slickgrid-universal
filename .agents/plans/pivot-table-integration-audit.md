# Pivot Table: integration audit and follow-up plan

> **Status:** In progress / draft PR. This is a handoff for resuming Pivot work, not a claim that every behavior below is complete.
>
> **Upstream:** [SlickGrid PR #1334](https://github.com/6pac/SlickGrid/pull/1334). Recheck upstream before porting further changes.
>
> **Primary example:** `demos/vanilla/src/examples/example50.ts` and `example50.html`. The intended interactive model follows upstream `examples/example-pivot-panel.html`; the Access/crosstab and inline examples are references, not additional integration requirements.

## Goals and constraints

- Pivot remains a **separate optional package / external resource**. Applications that do not import it should not pay for its engine or UI. Generic core hooks may support resources without importing Pivot.
- Create a normal grid with the application's `columns`, `gridOptions`, and `dataset`; explicitly register the pivot resources through `externalResources`. Framework wrappers must not require a `SlickPivot.getGridOptions()` wrapper around grid construction.
- Pivot Mode operates on the **same application-owned grid**. Do not reintroduce `SlickPivotTable`, a second grid for the main data, or a wrapper on top of framework wrappers. Preserve the separate sidebar.
- Respect existing grid services, extensions, translations, events, and lifecycle. Full Pivot integration with Grid State and Presets is deferred from the initial release.

## Remaining work

This is the single list of outstanding work. The completed audit below is retained as evidence, and the UI table provides review details. Resolve new findings within the relevant item instead of adding separate checklist entries.

- [x] **Docked header alignment:** Verify supported themes, viewport sizes, horizontal scrolling, leading/trailing pinning, sticky columns, and RTL. Cover hide/show, Clear all Pinning, column and sidebar resizing, and mode switches; compare upstream behavior before proposing a fork patch.
- [x] **Exports:** Example 50 browser checks cover the static Pivot View and source sheet, a native PivotTable and its source cache, and CSV and tab-delimited downloads in Pivot and source modes. LibreOffice Calc 26.8.3.1 opened and refreshed the native PivotTable correctly after a source edit. The user accepted the Calc check for this item; Microsoft Excel itself was not tested.
- [ ] **Source filtering:** Align with the upstream `sourceItems: 'filtered' | 'all'` API after it lands, including filtering across loaded pages, drill-down, write-back, and the documented remote-data limitation. Upstream draft head `246efd6a` did not contain the option as of 2026-12-12.
- [ ] **Final UI and release review:** Review the controls, localization, accessibility, responsiveness, in the UI table below with the user. Update applicable framework documentation and run the full build and required focused coverage, lint, formatting, and integration checks before the draft PR is ready.
- [ ] **Framework integration (last):** Add representative framework examples and E2E coverage; verify initialization, rendering, mode transitions, independent disposal, and host-service ownership across Angular, Aurelia, React, and Vue. Svelte has DOM integration coverage for mode changes, independent disposal, source columns, filter-row visibility, GridMenu ownership, and local pagination; retain it alongside the framework checks.

## Current implementation snapshot

- `SlickPivot` and `SlickPivotFieldList` are separate resources. The latter mounts the sidebar and optional toolbar, status bar, and details dialog around the host grid.
- The generic `ExternalResource.prepareGridOptions` hook prepares pre-header infrastructure before grid creation. Example 50 configures `pivotMode: true` and derives fields from ordinary columns with Pivot-specific overrides. Initial activation is deferred by a microtask so synchronous Vanilla resource initialization can finish. Verify lifecycle and cleanup, including resources registered after grid creation.
- Local DataView sources currently use `getItems()`, so ordinary DataView filtering does not automatically limit pivot inputs. Pivot hides the source filter row while active and restores its prior visibility on exit or disposal.
- Keep the built-in drill-down dialog for now. It creates a separate basic SlickGrid, not a Vanilla bundle or framework wrapper. `details: false` leaves the drill-down event available for application-owned UI.
- GridMenu and ColumnPicker synchronize with generated columns. Example 50 Cypress passed 43 tests, including visibility across layout changes, HeaderMenu sorting, Clear all Pinning, source pinning restoration, source filters, RTL, editor handoff, and exports.
- The default footer now omits computation time. `PivotResult.duration` remains available to a custom status formatter. Toolbar labels and status text are configurable, while automatic integration with Universal's translation service remains to be investigated.
- Vanilla integration tests verify that deferred activation is cancelled when the bundle is disposed, that disposing Pivot restores the source DataView and columns while leaving GridMenu registered, and that DataView additions recompute the pivot and remain available after switching back. Further lifecycle and source-state scenarios remain open.
- Vanilla integration tests also cover adding, updating, deleting, and replacing DataView items while pivoting, deriving a changed source-column caption on the next mode switch, and aborting an in-flight provider request when Pivot is disposed.
- Pivot Mode aborts an in-flight provider request on exit and requests fresh data on re-entry. A Vanilla integration test verifies that an older response cannot replace the newer result.
- Source DataView notifications invalidate the cached result immediately. A Vanilla integration test covers re-enabling Pivot before the delayed source refresh runs.
- Example 50 verifies actual editor interactions: a source edit is committed before Pivot computes, an invalid source edit is cancelled, and a Pivot edit is written back before returning to source mode. A Vanilla bundle test covers an editor mutating the source without a DataView change event.
- The Pivot row model exposes selected Pivot row IDs for Grid State. A Vanilla integration test verifies Pivot selection, source selection restoration, and hidden source-column state through a mode round trip. Pivot and source IDs remain separate.
- Vanilla selection coverage includes source rows being reordered or a selected source record being deleted while Pivot Mode is active.
- Vanilla integration coverage also verifies source column order, width and sort indicators after a mode round trip. ContextMenu usability callbacks receive the displayed Pivot row in Pivot Mode and the source record after returning to ordinary mode. Example 50 Cypress verifies source column pinning restoration and hiding or restoring a Pivot column through GridMenu and ColumnPicker.
- The focused Pivot suite reported 100% line and statement coverage for `slickPivot.ts` after the generated-column visibility fix.
- An isolated esbuild browser bundle of `SlickGrid` using the built common package contained no Pivot inputs. Adding `SlickPivot` and `SlickPivotFieldList` from Pivot source increased minified JavaScript by 189,701 bytes and gzip by 48,535 bytes. This measurement excludes CSS and represents the tested build, not every application's final bundle.
- Excel export uses `excel-builder-vanilla` 5.5 to add a multi-field native PivotTable with a cache sourced from **Source Data**. Unsupported layouts fall back to the static sheets. Example 50 verifies the downloaded workbook structure and CSV and tab-delimited rows in both modes; refresh in desktop Excel remains unverified.

## Upstream feedback and Universal follow-up

### 1. Pre-header preparation and normal grid construction

- [x] Verify `prepareGridOptions` runs before grid creation for resource instances in Vanilla without importing Pivot into core.
- [x] Verify in source that Angular, Aurelia, React, Svelte, Vue, and Vanilla invoke the shared pre-creation hook.
- [x] Verify Pivot startup, generated columns and values, and source-mode restoration through the Svelte wrapper core in a DOM integration test.
- [x] Document pre-header preparation order and verify that Pivot preserves an application-specified height in Vanilla.
- [x] Verify both preparation orders when another Vanilla resource supplies the pre-header height. Confirm the host header groups return after leaving Pivot Mode.
- [x] Correct Pivot JSDoc and the missing-pre-header warning to use ordinary grid options for direct SlickGrid usage.
- [x] Reconsider the fork separately: its plugin is registered after grid creation, so the Universal preparation hook is not a direct upstream patch. The upstream discussion accepts ordinary `createPreHeaderPanel` grid options and leaves dynamic creation as a separate core improvement ([discussion](https://github.com/6pac/SlickGrid/pull/1334#issuecomment-7183983869)).

### 2. Host grid options, columns, and initial layout

- [x] Keep ordinary columns, grid options, and dataset as the primary configuration. Document and test host `pivotOptions` precedence over constructor options.
- [x] Derive field IDs and captions from host columns and allow Pivot-specific field overrides.
- [x] Derive supported numeric, date, boolean, and string types from column definitions and honor explicit Pivot overrides.
- [x] Review and document field inference, date hierarchy and time-zone behavior, calculated fields, formatting precedence, field-list restrictions, getters/setters, and write-back. Verify the combined override behavior in Vanilla integration.
- [x] Verify that replacing Vanilla source columns and data refreshes the field schema, including updated captions, hidden columns, and removed value fields.

### 3. Initialization, pre-header ownership, and teardown

- [x] Remove the manual post-initialization `setPivotMode(true)` call from the initial Vanilla example.
- [x] Verify deferred initial activation, cancellation, and teardown in the Vanilla bundle with the source DataView and GridMenu.
- [x] Verify Vanilla source header groups, original visibility, and configured height return after Pivot Mode ends and after independent Pivot disposal.
- [x] Verify Vanilla pre-header dimensions and service ownership across resource orders and zero-, one-, and multi-level Pivot layouts. Also verify restoration with Draggable Grouping in either the pre-header or top header, including independent disposal.
- [x] Suspend Draggable Grouping controls and the drop zone during Pivot Mode, then restore them on mode exit or independent disposal. Verify both top-header and pre-header ownership in Vanilla integration tests.
- [x] Verify Vanilla resource ordering, mode transitions, independent Pivot disposal, and grid destruction in the bundle integration suite.

### 4. Source rows versus displayed pivot rows

- [x] Verify Vanilla DataView replacement and incremental updates, source selection by ID, active editor commit and cancellation on mode changes, Pivot write-back on mode exit, and drill-down rows. The editor checks include real browser interactions.
- [x] Document source and generated row indices and event context across mode switches in the Pivot package README.
- [x] Verify source and Pivot selections remain separate and restore the source DataView, columns, order, widths, visibility, sorting, pinning, and selection in Vanilla.
- [x] Document generated-header sorting, displayed and source counts, pagination limitations, and event context for source records, Pivot groups, subtotals, and grand totals. Verify aggregate contexts, counts, and source sort isolation in Vanilla integration.
- [x] Hide local host pagination controls during Pivot Mode, restore them without resetting the source page, and forward deferred/programmatic paging to the source DataView. Verify initial activation and disposal in Vanilla and Svelte integration tests.
- [x] Clear write-back history on DataView dataset replacement and reject undo or redo when a recorded source row is no longer current.
- [x] Cancel in-flight results when changing providers, including when switching back to local data.

### 5. Source filters and pivot filters

- [x] Specify the current interaction of source filters, Pivot filters, pagination, and remote/provider data in the Pivot README, including what “all” means for partially loaded datasets. Verify the local filter and pagination behavior in the Vanilla bundle integration test.
- [x] Hide the source filter row during Pivot Mode and restore its prior visibility on exit or disposal. Test filters before, during, and after Pivot Mode.
- [x] Keep literal strings distinct from reserved blank and date keys.
- [x] Apply Select All to all filter matches, including items beyond the display limit.

### 6. Menus, commands, and exports

- [x] Verify in Example 50 that GridMenu hides and restores a generated column and ColumnPicker restores it.
- [x] Verify HeaderMenu hides a generated column and both pickers restore it after a Pivot layout change in Example 50.
- [x] Verify GridMenu and ColumnPicker retain generated columns and restore a hidden column after a language change; source columns are translated on return to source mode (Vanilla bundle integration).
- [x] Document HeaderMenu sorting, pinning and hiding, ContextMenu aggregate context, and a usability rule for record-specific commands.
- [x] Route HeaderMenu sort and clear-sort commands through Pivot sorting while Pivot Mode is active, preserving custom command actions and source-mode sorting.
- [x] Export multi-field native Excel PivotTables with **Source Data** as the refresh source. Keep getter-backed fields separate from raw fields and verify the static fallback.
- [x] Use the active row model for CSV and tab-delimited exports and verify the switch back to source rows.
- [x] Verify the static Pivot View export and source column order in Example 50 Cypress.
- [x] Verify header and cell alignment after Clear all Pinning and source pinning restoration after mode switches in Example 50.
- [x] Repeat Clear all Pinning after horizontal scrolling in both LTR and RTL, checking pinning state and visible header/cell alignment in Example 50.

### 7. Grid State and Presets (deferred)

Full Pivot persistence through Grid State and Presets is deferred from the initial release because demand is uncertain and minimizing package size is a priority. Do not increase the common package for this feature. Applications can use `getSpec()` and `setSpec()` for spec-only persistence; these do not persist the complete Pivot layout.

- [x] Decide what to persist: mode, serializable spec, collapsed groups, and generated column widths and visibility; keep source state separate as described below.
- [x] Document restoring getters, setters, predicates, and custom aggregators from application registries, with a tested serialized-layout example in the Pivot README.

**Ideas for a future implementation:** A versioned Pivot payload could include Pivot Mode; field assignments, value/aggregator IDs, serializable filters, sort, layout and total settings from the spec; collapsed row and column keys; and user widths and visibility keyed by the generated column's semantic identity. Generated column IDs such as `__pv_0` are positional and must not be persisted as stable identities. Pivot row selection, source data, providers, and functions would remain outside this payload. Source columns, sorting, filters, pagination, pinning, and selection would need to remain separate.

A future implementation would need to restore source columns and data, register the application's fields, provider and custom functions, and apply the source state before activating Pivot. It would then restore the Pivot spec and collapse/column state once the result has built its columns. Missing fields and stale keys need handling, and non-serializable functions must be reattached without silently changing filters. Revisit the API and the upstream implementation if demand warrants the feature.

### 8. Docked grouped-header alignment

- [x] Account for the intentional 2px last-header GridMenu resize-handle compensation in the Example 50 geometry assertions.

Example 50 checks pinned and sticky group alignment in LTR and RTL at two viewport widths using all five built grid and Pivot theme stylesheets layered over the demo's Salesforce styles. It also checks visibility changes, column and sidebar resizing, mode switches, and Clear all Pinning. Widths are applied before dock offsets are measured, so RTL flex layout changes do not shift groups after alignment. Upstream PR 1334 measures the group offset but does not synchronize its width; the Universal fix therefore needs its own width-aware handling.

### 9. Acceptance example and integration tests

- [x] Start with ordinary grid data, columns and options; explicitly register resources and mount the separate sidebar. Switch modes without replacing the host grid.
- [x] Exercise source updates, field changes, menus, filters, selection, source-state restoration, and host-owned extension cleanup in Vanilla integration and Example 50 tests.
- [x] Example 50 Cypress and the focused unit, coverage, lint, formatting and typecheck checks pass on CI. A full build and the framework wrapper checks remain open. Meet the repository's changed-file statement/line coverage requirement.

### 10. Drill-down details dialog

- [x] Keep the dialog for now. Excel has a similar Show Details action, although Excel opens a new worksheet.
- [x] Verify `onPivotCellDrillDown` supplies source rows and aggregate context when the default dialog is disabled.
- [x] Document that the dialog grid is separate and basic: it implements sorting, but does not automatically initialize wrapper services, GridMenu, ColumnPicker, or filtering.
- [x] Inherit host direction and row height in the details grid, with explicit details options taking precedence.
- [x] Verify details row limits, value formatting, custom columns, RTL recreation, and close/disposal in the dialog tests.
- [x] Verify provider drill-down and empty results through the Vanilla grid and details dialog.
- [x] Set initial focus on the Close button with the native dialog autofocus attribute. Example 50 Cypress checks the initial focus.
- [x] Verify Escape dismissal and focus restoration to the activated Pivot cell in Example 50 Cypress (headless Chrome).

### 11. Feature size and menu reuse

A minified esbuild browser ESM bundle exporting SlickGrid, SlickPivot and SlickPivotFieldList from their built packages fell from 661,228 to 603,419 bytes (180,007 to 167,968 gzip) by importing FloatEditor directly. The same build with SlickGrid alone was 443,202 bytes (122,891 gzip). These figures exclude CSS and Excel export. Applications already importing the editor registry may see smaller savings.

Example 50 uses the existing Grid Menu for Excel, CSV and text downloads. Dataset selection, provider simulation, write-back, layout snapshots and export settings belong to the demo. Keep layout, totals and group expansion in the optional toolbar, and field assignments and filters in the sidebar. Keep the Pivot field menus local: they render radio choices in labeled groups, support Home and End, and return focus to the invoking pill. The shared grid-menu keyboard helper lacks Home and End and its submenu handling assumes grid-menu markup.

## UI review to do with the user

Do not assume the current controls are all necessary, correctly named, or in their final locations. For each, explain its behavior and decide whether it belongs to the resource, example, or host application. Review defaults, discoverability, accessibility, localization, responsiveness, disabled states, persistence, and overlap with existing grid UI. Preserve the preferred separate sidebar.

| Area | Current controls / information | Review questions |
| --- | --- | --- |
| Demo header | Dataset | Explain datasets, data replacement, and mode/state restoration. |
| Demo header | Grand total row: Sticky / Pinned / None | Explain scrolling, pinning, and interaction with Clear all Pinning. |
| Demo header | Grand total columns: Scroll / Pinned / Sticky | Explain docking, wide pivots, and RTL. |
| Demo header | Edit values | Explain write-back allocation, supported cells, source updates, and why the demo adds units. |
| Demo header | Right to left | Review the demo's bundle recreation and state restoration. |
| Demo header | Simulated server | Clarify this is an asynchronous provider demonstration, not a real backend; review cancellation and drill-down. |
| Demo header | Save layout / Restore layout / Reset layout | Current buttons save an in-memory spec only; review alongside Grid State/Presets. |
| Pivot toolbar | Report Layout: Compact / Outline / Tabular | Demonstrate row layouts, grouping, and labels. |
| Pivot toolbar | Subtotals: top / bottom / none | Explain which groups receive totals. |
| Pivot toolbar | Grand Totals: both / row / column / off | Explain total visibility versus docking. |
| Pivot toolbar | Expand All / Collapse All | Explain affected groups and persistence. |
| Pivot toolbar | Undo / Redo | Explain write-back history, visibility, disabled states, and shortcuts. |
| Pivot toolbar | Field List | Review show/hide, focus, grid resizing, and behavior when Pivot Mode is off. |
| Sidebar | Title, close button, Pivot Mode, search, fields | Review mode-off disabled state, grouping, date levels, captions, and keyboard access. |
| Sidebar | Filters / Columns / Rows / Values and pill menus | Explain assignments, drag/drop, aggregation, filters, settings, keyboard use, and invalid assignments. |
| Sidebar | Defer layout update / Update | Explain pending versus applied layout and mode/close behavior. |
| Sidebar | Resize splitter | Review pointer and keyboard controls, limits, RTL, and resize-service integration. |
| Footer/status | Source counts, pivot row/column counts, loading | Computation time is omitted by default and remains available to custom formatters. Verify accuracy for filters/remote data, localization, optional visibility, and overlap with grid footer/pagination. |
| Grid and menus | Generated headers, group toggles, HeaderMenu, GridMenu, ColumnPicker | Review appropriate commands, hiding/restoring, sorting, pinning, clear pinning, and exports. |
| Details dialog | Double-click, title/count, sorting, close | Review row limit, formatting, basic grid limitations, and replacement via the event. |

The remaining-work list above is the priority order. Defer localization until near the end, including automatic translation of the toolbar, field list, details dialog, and status bar. Maintain 100% line and statement coverage for changed Pivot source files.
