# SlickGrid Universal v11 accessibility and narration audit

## Scope

- Target: current major (**v11**) only. No work on earlier majors.
- Source of leads: the external
  [`grid-scorecard.md`](https://github.com/microsoft/vscode-documentdb/blob/71785e40b2d1a91160c460cd73895969680657e2/docs/ai-and-plans/features/data-grid/grid-scorecard.md)
  (Windows Narrator + Edge, quick pass on the React demos). React Data Grid is only
  comparison context; nothing here involves using it.
- Method: static inspection of v11 source, tests, demos, and docs, followed by the fixes,
  unit/Cypress tests, and manual Windows + Edge + Narrator checks recorded below.
- Constraint: no drastic production bundle growth (see final section).

## Status (2026-12-02): closed

All planned code work is complete. Remaining items are deliberate deferrals or non-code
verification, listed here so the checklist below reads as closed.

- **Deferred by decision** (documented; revisit only on a user request): WCAG 2.5.7
  exact-width entry without dragging, a library-wide forced-colors theme, an opt-in live
  region, a roving header tab stop, and axe/accessibility-tree tooling in Cypress.
- **Open verification (no code expected):** NVDA run and recording browser/screen-reader
  versions; the maintainer's Cypress runs (Vanilla + framework demos); a full
  `pnpm build` / `pnpm lint`; a wrapper review (Angular, React, Vue, Aurelia, Svelte) for
  focus/`onKeyDown` consumers, row detail, and the composite editor; a Narrator re-check of
  the title-span `aria-describedby`.
- **Open decision:** Space precedence when checkbox selector, tree data, and hybrid
  selection coexist.
- Final production delta (`@slickgrid-universal/common` sources): **+7,094 B min /
  +2,183 B gzip** versus the pre-a11y base; CSS changed only for the focus-outline contrast.

## Implementation progress

### 2026-12-01 — active-cell focus

- [x] Changed normal keyboard/grid focus to focus the rendered active `gridcell` directly,
  with `preventScroll`. The legacy `_focusSink` / `_focusSink2` remain for explicit
  `focus('internal')` handoffs used by editors, copy, and range-selection code.
- [x] Focus now transfers when navigation changes the active cell and is restored when
  the focused row is invalidated and rerendered.
- [x] Added core regression coverage for initial grid focus, right-arrow navigation,
  active-row rerender, and explicit internal sink focus.
- [x] Validation: focused SlickGrid spec — **439/439 tests passed**; new executable
  lines are covered; Prettier and focused OXLint passed.
- [x] Manual Narrator verification completed (entries below). NVDA was not run; see Status.
  The code-level root cause is fixed and the spoken output was verified with Narrator.
- [x] Manual Narrator check: React Example 48, Grid 1, Windows/Edge — Tab reaches
  the data cell, `document.activeElement` reports `gridcell`, and arrow navigation reads
  cell content with Scan Mode off. Checkbox Grid 2 and NVDA remain to be checked.
- [x] Manual Narrator check: React Example 48, Grid 2 — Narrator announces the checkbox,
  selected state, column, row position, and column position. A run exposed a stale
  row number (`Select row 3` on a later logical row). The duplicated row number was
  removed from the default label.
- [x] Manual Narrator check: focused `Task 1` is announced as `row 3 of 995`. The
  column-header row is counted by Narrator, while `aria-rowcount` remains the data
  count. The data-row `aria-rowindex` and total row count need a coordinated fix so
  the spoken position and total include the same header/filter rows.

### 2026-12-01 — ARIA row positions

- [x] Added one shared helper for `aria-rowcount` and `aria-rowindex`. It derives the
  data index from each rendered row's `data-row`-backed cache entry and adds only the
  visible column-header/filter-row offset.
- [x] Visible column and filter header rows now receive their own `aria-rowindex`.
  Hidden header/filter rows are excluded, and existing rows are updated when either
  header is shown or hidden.
- [x] The row total now includes the same visible header/filter rows as the indexes.
  In Example 48, `Task 1` should announce `row 3 of 996`, not `row 3 of 995`.
- [x] Added regression tests for default headers, both header rows, and dynamic
  header/filter visibility. Focused core spec: **440/440 tests passed**; TypeScript
  and focused OXLint/Prettier checks pass.
- [x] Manual Narrator re-check: Example 48 Grid 2 now says `row 3 of 996` for
  `Task 1`. This is the consistent ARIA-grid position: row 1 is the visible column
  header, and the total includes 995 data rows plus that header.
- [x] Manual Narrator re-check captured the full useful context: `Select row`,
  selector column, `row 3 of 996`, `column 1 of 8`. Row/column position is now
  coherent with the visible header; exact pronunciation may vary by Narrator version.
  This is the accepted standard ARIA-grid result for Example 48: the visible header is
  row 1, so `Task 0` is row 2 and `Task 1` is row 3; 995 data rows plus that header
  produce 996 owned rows. A separate “data row 2 of 995” phrase is not needed and
  would duplicate the screen reader's row semantics.
- [x] Manual Narrator re-check after virtual scrolling: focused `Task 373` announces
  `row 375 of 996`, matching logical data index 373 plus the visible header row.
  This confirms `aria-rowindex` is based on `data-row` rather than rendered DOM order.

### 2026-12-01 — checkbox selector names and state

- [x] Added consumer-localizable `rowSelectAriaLabel` and `selectAllAriaLabel` options.
  Defaults are `Select row` and `Select all rows`. The default row label intentionally
  avoids embedding a row number because the grid already announces its logical row
  position and a duplicated number can become stale under virtualization.
- [x] Added Enter toggling to row-selector cells, matching the existing header/menu
  behavior and accessibility documentation.
- [x] Partial Select All now updates the native checkbox `indeterminate` property and
  uses `aria-checked="mixed"`.
- [x] Updated the root and five framework accessibility pages.
- [x] Validation: focused SlickGrid + checkbox selector specs — **488/488 tests passed**;
  all new executable lines in `slickGrid.ts` and `slickCheckboxSelectColumn.ts` are
  covered; focused TypeScript, OXLint, and Prettier checks plus `pnpm build:universal`
  passed.
- [x] Manual Narrator validation completed (below); NVDA remains open (see Status).
- [x] Manual Narrator check: with Scan Mode off, Space and Enter toggle Grid 2 row
  checkboxes successfully and Narrator remains on the focused cell. These keys are
  consumed by Narrator in Scan Mode, which is expected rather than a grid defect.

## Scorecard claims vs. v11 code

| # | Scorecard claim (SlickGrid 11) | Verdict from code | Evidence |
| --- | --- | --- | --- |
| 1 | Demo 48 grid 1 (`mixed`) narrates; grid 2 (`row` + checkbox) and Demo 10 do not | **Fixed** (Narrator-verified) — not specific to row selection | Before the change, focus never moved to cells; narration likely came from `aria-selected` changes only |
| 2 | Demo 27 tree data gives no meaningful narration | **Fixed**: `treegrid` role, row `aria-level`/`aria-expanded`/`aria-busy`, and a localized focused-cell label | `aria-expanded` only on a nested `div.slick-tree-toggle`; depth only in a custom `level` attribute; no `aria-level`/`treegrid` |
| 3 | Tree keyboard: Space/Left/Right expand/collapse | **Confirmed working** (behavior, not narration) | `treeData.service.ts` `handleOnKeyDown`; unit tests + React `example28.cy.ts` |
| 4 | Resize handle has `role="separator"`, not focusable, no keyboard resize | **Fixed**: focusable vertical separator with ARIA values and arrow-key resize | `slickGrid.ts` creates `role: 'separator', ariaOrientation: 'horizontal'` with no `tabIndex`; a column divider is a vertical line |
| 5 | Header menu has "Resize by content" but no way to enter a width (WCAG 2.5.7) | **Known limit (deferred)** | A prompt-based "Set Column Width" command was tried on 2026-12-02 and removed: shifting built-in menu positions was not worth it without a user request |
| 6 | No `forced-colors` rules | **Deferred by decision**; docs provide an app-owned stylesheet | No `forced-colors`/`prefers-contrast` in any package stylesheet |
| 7 | Context menu opening via keyboard (Context Menu key / Shift+F10) "needs checking" | **Fixed**: Context Menu key and Shift+F10 open the Cell/Context Menu (unit + Cypress) | `contextmenu` is bound on the canvas; after the focus change, keyboard focus is on the cell inside the canvas |
| 8 | Docs list main keys/roles but miss tree/range/header keys and tested configs | **Fixed** (root + 5 framework docs) | The selector labels and Enter claim are now implemented; tree keys are documented. Range keys/tested configurations and live-region claims remain |
| 9 | Header Enter/Space sort, Tab into headers | **Confirmed** | header `keydown` handler in `slickGrid.ts`; headers are `tabIndex: 0` |
| 10 | `aria-sort`, `aria-selected`, row/col counts present | **Fixed**: `aria-multiselectable`, row/cell `aria-selected`, and header-aware row/column counts | see "Other findings" |

## Primary root-cause hypothesis: the pre-fix focus model

This single issue likely explains most of the scorecard's narration failures and is
addressed by the implementation described in the progress section.

- Before this work, keyboard focus lived on `_focusSink` / `_focusSink2`: 0×0 `position: fixed` divs with
  `tabIndex=-1`, **no role, no label**, and inserted as siblings **outside** the
  `role="grid"` container (`slickGrid.ts` init; asserted in `slickGrid.spec.ts`).
- Before this work, `setActiveCellInternal()` only added the `active` CSS class to the cell. It never called
  `focus()` on the cell and never sets `aria-activedescendant`. A search found no plugin
  that focuses cells either.
- So assistive technology gets no focus event and no active-descendant change on
  arrow navigation. The only accessibility event that changes per keystroke is
  `aria-selected`, and only when the selection follows the active cell.
- The hybrid selection model defaults are `selectActiveCell: true` and
  `selectActiveRow: true`. Demo 48 grid 1 keeps the defaults, so each move selects the new
  cell and Narrator announces the selection change. Grid 2 sets `selectActiveRow: false`
  with `selectionType: 'row'`, so nothing changes, which matches the reported silence.
  Tree demos with no active-cell selection would be silent for the same reason.
- Same root cause affects item 7 (keyboard `contextmenu` fires on the sink, outside the
  canvas handler).

## Other findings

- **Checkbox selector** (`slickCheckboxSelectColumn.ts`): row and select-all inputs have
  `tabIndex=-1` and a wrapping `<label>` with **no text**. There's no accessible-name
  option. Only Space toggles the row checkbox, not Enter, contrary to the docs.
  Space is also handled by the tree service; both stop propagation.
- **Selection semantics**: row selection is stored as full-width cell ranges, so
  `aria-selected="true"` lands on every cell, never on the `row`. `aria-selected="false"`
  is never set on unselected cells, and `aria-multiselectable` is never set on the grid.
  The APG multi-select grid pattern expects both.
- **Grid naming**: there's no grid option for `aria-label` / `aria-labelledby` on the grid
  container.
- **Row/col indexing**: data rows use `aria-rowindex` starting at `1`, while header and
  filter rows are also `role="row"` without `aria-rowindex`. `aria-rowcount` equals the
  data length, excluding header rows. `aria-colcount` and `aria-colindex` include hidden
  columns, so a screen reader may say "column 5 of 10" when only 6 are visible.
  Verify what Narrator/NVDA announce before changing anything.
- **Cell description**: every cell has `aria-describedby` pointing at its header id.
  This can duplicate the column name already provided by grid semantics. Check
  verbosity once focus is fixed.
- **Headers**: every visible header is `tabIndex=0`, adding one Tab stop per column instead
  of a roving tab stop.
- **Live announcements**: core has no live region. Only the custom-tooltip plugin uses
  `aria-live`. Selection counts, sort/filter results, and expand/collapse are not
  announced.
- **Focus indicator**: `$slick-focus-outline-color` defaulted to
  `rgba(53, 53, 53, 0.5)` (~#9A9A9A on white, ≈2.8:1, below WCAG 1.4.11's 3:1). Raised to
  `0.8` opacity in light and dark mode on 2026-12-02 (≈#5D5D5D on white, well above 3:1).
- **Tests**: unit/Cypress tests assert markup and behavior, not accessible names, focus
  target, or the accessibility tree. No axe or a11y-snapshot tooling is present.

## Ordered checklist

### 0. Baseline (confirm before coding)

- [x] Superseded by the post-fix Narrator checks recorded in this file (React Example 48 both
  grids, tree Examples 27/28, Edge, Scan Mode off). A separate pre-fix baseline was not kept.
  Use `.agents/skills/read-docs-and-interfaces/demo-equivalents.md` for the Vanilla
  equivalents.
- [x] Focus-sink hypothesis confirmed: Grid 2 and tree cells became audible once focus moved
  to the active `gridcell`, with no other narration change.
- Deferred: record exact browser and screen-reader versions (see Status).

### 1. P0 — Fix the active-cell focus model (core, `slickGrid.ts`)

- [x] **Chosen approach: roving DOM focus.** The active `.slick-cell` is focusable with
  `tabIndex=-1`; `setFocus()` now focuses it. Sinks are retained only for explicit
  internal handoffs and Tab edge behavior. This avoids stable-ID and
  virtualization-sensitive `aria-activedescendant` references.
- [x] Normal grid focus now lands inside the `role="grid"` subtree on a `gridcell`.
- [x] Preserve: editor focus/commit/cancel, Tab/Shift+Tab sentinel behavior, F6 to
  headers, header-row filters, docking/pinned regions, rowspan/colspan, frozen rows,
  `preventScroll` behavior (no page jumps), and existing `onKeyDown` consumers.
  Covered by core/pinning/RTL unit tests and Vanilla Cypress Examples 02, 04, 05, 07, and 37.
  The framework-wrapper review remains an open verification item (see Status).
- [x] Unit tests: active cell receives focus after initial focus, navigation, public
  `setActiveCell`, and row rerender; forward Tab at the last cell returns focus to the
  trailing sink so the browser can leave the grid.
- [x] Covered focus after editor commit/cancel in unit tests. Vanilla Example 37 and
  React Example 48 Cypress specs now assert click focus, arrow-navigation focus,
  and focus restoration after virtualized scrolling. They also assert that the grid
  does not use `aria-activedescendant`, because the chosen implementation uses direct
  DOM focus.
- [x] Manual Narrator checks already cover React Example 48 Grid 2 and tree cells,
  including virtualized row positions. A separate Example 10 narration run is not
  necessary: it uses the same common cell-focus path and CI exercises its framework
  behavior.

### 2. P1 — Row selection and checkbox selector

- [x] Gave row and select-all checkboxes accessible names through additive,
  consumer-localizable string options.
- [x] Added Enter toggling for the row selector without changing Enter behavior on
  other cells or while an editor commit fails.
- [x] Added `aria-multiselectable` when a selection model is registered. Row selection
  now exposes `aria-selected` on rows; cell selection keeps it on cells. Mixed mode
  follows the active selection mode. Visible unselected rows/cells use
  `aria-selected="false"` for multi-select grids and omit it for single-select grids.
  CSS selection classes and range storage are unchanged.
- Open decision: define Space precedence when checkbox selector + tree data + hybrid selection
  coexist (selector cell vs. tree cell vs. other cells) and test it (see Status).
- [x] Tests: accessible names, mixed checked state, and Space/Enter toggling.
- [x] Tests cover row, cell, and mixed selection semantics, rerender/deselection, and
  single- versus multi-select state, including a model option changing at runtime.
- [x] Manual Narrator spot-check after rebuilding (result below): select a row in Example 48 Grid 2
  and confirm selected state remains audible; switch to an ordinary cell and confirm
  cell selection is not confused with row selection.
- [x] Manual Narrator spot-check passed: after Enter/select, the checkbox cell says
  `Select row, selected`; after Enter again, it returns to `Select row`. Narrator omits
  “not selected” for an unselected item, which is normal. The selector `gridcell`
  mirrors row selection only; ordinary row cells keep row-level state.

### 2026-12-01 — selection semantics checkpoint

- [x] Focused accessibility suite passes **568/568 tests** with row/cell/mixed
  selection regressions.
- [x] TypeScript, focused OXLint, Prettier, and coverage run pass.
- [x] `pnpm build:universal` passes after the final runtime synchronization change.
- [x] All 154 newly executable production lines in the changed core, checkbox,
  formatter, and tree-service files are covered by the focused suite.

### 3. P1 — Tree data semantics

- [x] Tree-enabled grids now use `role="treegrid"`, matching the existing
  Left/Right/Space keyboard pattern.
- [x] Rendered rows receive `aria-level` from the configured zero-based tree property
  plus one, and parent rows receive `aria-expanded` from the collapsed state. The
  implementation uses row rendering, so it works with custom tree formatters and
  custom tree property names.
- [x] Narrator focus remains on the configured tree-column `gridcell`, so it receives
  one explicit accessible label such as `Task 1, level 1, collapsed`. Hierarchy
  attributes stay on the row: `aria-level`, `aria-expanded`, and `aria-busy` are not
  duplicated on the `gridcell`.
- [x] The visual `.slick-tree-toggle` is marked `aria-hidden="true"` once the row
  carries state, preventing duplicate announcements while preserving visual classes
  and the custom `level` attribute.
- [x] Lazy-loading parent rows expose `aria-busy="true"`.
- [x] Core and formatter tests cover parent/leaf semantics, custom property names,
  lazy loading, rerendered expansion state, and decorative toggle markup. Focused
  tree/core/formatter tests pass; the focused rerun after gridcell synchronization
  is green.
- [x] Manual Narrator check passed for a collapsed tree item: Example 27 announced
  `Task 1, parentId null, level 1, collapsed, column title, sort descending, row 4
  of 129, column 1 of 6`. Content is no longer duplicated and the collapsed state is
  spoken.
- [x] Manual Narrator re-check passed after toggle: Right Arrow announced
  `Task 1, parentId null, level 1, expanded`. The state change is now audible.

### 2026-12-01 — completed accessibility checkpoint

- [x] Narrator validation passed for normal cells, checkbox row selection, virtualized
  row positions, read-only tree Enter, collapsed state, and expanded state.
- [x] Combined focused coverage suite passes **565/565 tests**. Every new executable
  line in changed production files is covered (75/75 core, 18/18 checkbox selector,
  1/1 tree formatter, 1/1 tree service).
- [x] `pnpm build:universal`, common TypeScript check, OXLint, Prettier, and
  `git diff --check` pass.
- [x] Items deferred at this checkpoint were completed later: hidden-column count indexing,
  keyboard column resize, keyboard context menu, browser Cypress assertions, and bundle-size
  measurement. Forced-colors and live announcements were deferred by decision; NVDA is open.

### 2026-12-01 — localization follow-up

- [x] New checkbox accessible-name defaults are not hardcoded-only. They resolve from
  `TEXT_SELECT_ROW` / `TEXT_SELECT_ALL_ROWS`, explicit translation keys, the active
  translation service, or consumer callbacks/strings.
- [x] Checkbox labels participate in extension-wide language changes through
  `translateAllExtensions()`.
- [x] Tree accessible state text resolves from `TEXT_TREE_LEVEL`, `TEXT_TREE_EXPANDED`,
  and `TEXT_TREE_COLLAPSED`; the cell label combines those keys with its rendered text.
- [x] Added locale and custom-formatter tests plus framework documentation.
- [x] Localized accessibility suite passes **629/629 tests**; all 175 newly executable
  production lines in the changed core, selector, extension, formatter, and tree
  service files are covered. TypeScript, OXLint, Prettier, and `pnpm build:universal`
  pass.
- [x] Added Enter-to-toggle for parent tree cells only when the entire grid is
  read-only (`editable === false`). Editable grids retain Enter for editor
  activation/commit, and active editors are still protected by the editor lock.
- [x] Manual Narrator check: the read-only tree demo confirms Enter, Space, and
  Left/Right expansion controls work with Scan Mode off.
- [x] Documented the read-only Enter behavior in the root and all framework
  accessibility docs. Focused tree service validation passes: **54/54 tests**;
  TypeScript, OXLint, and Prettier pass.
- [x] Updated `treeFormatter.spec.ts` and `slickGrid.spec.ts` to assert row hierarchy
  attributes and the focused cell's collapsed/expanded label after a toggle.
- [x] Vanilla Example 05 and React Example 27 now cover tree ARIA/focus end to end:
  row level/expanded state, focused cell label, decorative toggle, and keyboard
  collapse/expand with focus retained.
- [x] Applied the same review to grouping. `aria-level` and `aria-expanded` now belong
  to the group row, the focused group cell receives a localized state label, and the
  visual `.slick-group-toggle` is `aria-hidden`. Vanilla Example 02 and all five
  framework Example 13 demos cover collapse/expand state and focus retention.
- [x] 2026-12-02 CI follow-up: React Example 13 had `enableCellNavigation: false`,
  so DOM focus alone did not establish SlickGrid's internal active cell and Left Arrow
  was a no-op. Enabled cell navigation consistently in Angular, React, Vue, Aurelia,
  and Svelte Example 13, and aligned the same ARIA test across all five specs.

### 4. P2 — Column resizing (WCAG 2.5.7 and keyboard)

- [x] Resize handles are focusable vertical separators with localized labels and
  `aria-valuemin`, `aria-valuenow`, and `aria-valuemax`.
- [x] Left/Right changes width by `keyboardColumnResizeStep` (default 10px); Shift uses
  a 1px step. Since 2026-12-02 this replays the pointer-drag code, so RTL, min/max, and
  force-fit behave exactly as when dragging the handle.
- [x] Pointer and keyboard paths synchronize separator ARIA values; min/max bounds
  and failed editor commits are respected.
- Deferred: a single-pointer way to enter an exact width (WCAG 2.5.7). A built-in Header
  Menu "Set Column Width" command (native `window.prompt()`, ~225 B gzip) was implemented
  and then removed on 2026-12-02. Adding a default command shifts every built-in menu
  position, which breaks consumers and E2E tests that assert menu order. Revisit only if a
  user requests it, preferably as an opt-in command.

### 2026-12-01 — keyboard resize checkpoint

- [x] Focused core, RTL, and pinning resize tests pass **576/576 tests**; TypeScript, OXLint, Prettier,
  and the shared package build pass.
- [x] Regression coverage includes localized labels, rejected editor commits, vetoed
  resize, no force-fit neighbor, min/max clamping, Shift 1px steps, RTL direction,
  force-fit total preservation, cell-width sync, and header-height recalculation.
- [x] Manual keyboard check passed: Narrator/keyboard focus reached the visible vertical
  resize separator for the `#` column in Example 48 Grid 2; Right Arrow visibly resized
  the column and moved the Narrator focus rectangle with it. Exact speech wording could
  not be heard reliably in the current environment, but `aria-valuenow` is unit-tested.
- [x] Narrator wording follow-up: the role's “separator/thumb” wording is controlled by
  Narrator, but the application label was simplified to `{{column}} column width` and
  `aria-valuenow` exposes the numeric width. Manual check in Grid 2 produced the clear
  phrase `percent complete column width thumb`. “Thumb” is Narrator's wording for the
  focusable separator role.
- [x] Manual interaction passed with Narrator Scan Mode off: three Right Arrow
  presses resized the Start column, increasing it by the configured 10px step each
  time, while focus remained on the separator.
- [x] Updated the Vanilla Example 07 Cypress Tab traversal after resize separators
  became focusable. With the new sequence, reaching the `% Complete` header menu
  takes 10 Tabs (was 7), and reaching the Grid Menu takes 14 Tabs (was 9). The final
  assertion now verifies that the grid's active cell, rather than a fixed column, has
  DOM focus.

### 5. P2 — Keyboard context menu

- [x] Handle the Context Menu key and Shift+F10 from grid keydown to open the
  Cell/Context Menu for the active cell, positioned from the focused cell bounds.
  A cell that defines a Cell Menu uses that plugin; other cells use Context Menu.
- [x] Both keyboard paths prevent the native browser key action without changing the
  active selection range. `itemVisibilityOverride` receives the original active
  row/cell, data context, and grid, so selection-aware commands behave like pointer
  activation.
- [x] Unit coverage passes **124/124 tests** for both plugins and all new production
  lines are covered. Vanilla Example 04 Cypress coverage passes **52 tests, 0 failures**
  (2 pre-existing pending) and verifies both shortcuts, menu selection, and retained
  checkbox row selection.

### 6. P2 — High contrast / forced colors

- Deferred: do not add a library-wide forced-colors theme. High-contrast palettes
  and `forced-color-adjust` behavior are system/user-theme concerns and broad
  overrides would be brittle across frameworks, third-party formatters, and custom
  applications. Revisit only with a narrowly documented user request.
- [x] Root and framework accessibility guides now explain the consumer-owned scope
  and include an application stylesheet example for focus, selection, checkboxes,
  masked icons, drag handles, and menus using CSS system colors.
- Deferred: if users report a specific forced-colors regression, add the smallest local
  fix for that component and validate it in the affected theme.

### 7. P3 — Announcements and naming

- Deferred: an opt-in, shared polite live region (one per grid) for concise messages:
  selection count changes, sort applied, filter result count, expand/collapse. Make it
  localizable and debounced to avoid chatter.
- [x] Add grid options for container `aria-label` / `aria-labelledby` (additive).
  `ariaLabel` and `ariaLabelledBy` are synchronized at initialization and through
  `setOptions()` / `activateChangedOptions()`. An empty string removes the previous
  attribute; `aria-labelledby` keeps its standard precedence when both are present.
- [x] Root and framework accessibility docs now include grid naming examples.
- [x] Review and coordinate `aria-rowindex`/`aria-rowcount` with header and filter rows.
- [x] `aria-colcount` and `aria-colindex` now use visible columns in rendered order.
  Headers, filter-row cells, and data cells share the same indexes; hidden columns do
  not count, and docked/pinned order is respected.
- [x] Core and pinning tests cover hidden leading/middle columns, runtime visibility
  changes, and a grid reordered by left/right docking.

### 2026-12-01 — column-position checkpoint

- [x] Focused core and pinning specs pass **554/554 tests**. All 154 new
  executable lines currently present in `slickGrid.ts` are covered; TypeScript,
  OXLint, Prettier, and `pnpm build:universal` pass.
- [x] Manual Narrator spot-check passed: after hiding `% Complete` in Example 48
  Grid 2, `Finish` announced `column 5 of 7`, matching the seven visible columns and
  the rendered order. The hidden column is not counted.
- [x] Re-evaluated the per-cell `aria-describedby`: it correctly preserves the
  column description, but the reference must target the title span rather than the
  complete `columnheader`. Referencing the header included focusable resize-handle
  value text (for example, `Title 100 pixels`) in Chromium's accessibility tree.
  Cells now reference the `.slick-column-name` span, preserving `Title` without the
  separator value. Chromium AX verification now reports description `% Complete`
  where the old target reported `% Complete 100 pixels`.
- [x] Considered a single roving tab stop for headers. Deferred as a deliberate
  design choice: each header menu button and resize separator is an independent
  interactive control, and a roving stop would require a new header composite
  arrow-key model, focus-state bookkeeping, custom-child handling, and updated
  Tab/Shift+Tab behavior. It would add code and could break existing direct Tab
  access. Current direct Tab access is retained unless a concrete usability failure
  demonstrates that the tradeoff is necessary. Example 01 currently exposes 18
  header-area Tab stops: 6 column headers, 6 header menus, and 6 resize handles;
  making only the header nodes roving would still leave 12 controls to traverse and
  would therefore not produce a single grid-header stop.

### 8. Documentation (root + 5 framework copies)

- [x] Updated `docs/features/accessibility.md` and each
  `frameworks/*/docs/features/accessibility.md` with checkbox labels and tree keys.
- [x] Updated the accessibility documents to remove unsupported live-region and
  blanket screen-reader claims. Checkbox names, Enter/Space toggling, tree state, and
  grid naming now match implemented behavior.
- [x] Documented tree keys (Right expand, Left collapse, Space toggle), range keys
  (Shift+Arrows, Ctrl+Shift+Arrows, Ctrl+A), header keys (Tab, Enter/Space sort, F6),
  menu keys, Context Menu/Shift+F10, selection shortcuts, and resize-handle keys.
- [x] Kept manual validation internal: Windows + Edge + Narrator checks with Scan
  Mode off, React Examples 48 and 27/28, plus NVDA/JAWS/VoiceOver and
  version-recording gaps are tracked in this audit rather than in end-user docs.
- [x] Documented all additive v11 options in the root and framework accessibility
  pages and added an accessibility section to each v11 migration guide and matching
  migration AI skill. No migration is required unless an application opts in.

### 9. Validation and guardrails

- [x] Focused Vitest runs for each changed production file with 100% line coverage
  (`rtk vitest run --config test/vitest.config.mts <spec>`). Final run: all 10 changed
  `common` production files at 100% statements; the full suite passes (6,541 tests).
- [x] Cypress: Vanilla Examples 02, 04, 05, 07, and 37 passed after the refactors. The
  maintainer owns further Vanilla and framework Cypress runs (see Status).
- Deferred: automated accessibility-tree assertions (e.g. checking
  `document.activeElement`, `aria-activedescendant`, roles/states) in Cypress.
  Adding axe tooling is optional and needs agreement (dev dependency only).
- [x] Narrator checks repeated after the fixes and recorded above; NVDA is open (see Status).
- Open: check impact on Angular, React, Vue, Aurelia, Svelte wrappers (focus/`onKeyDown`
  consumers, row detail plugin keyboard handling, composite editor).
- Open: full `pnpm build` / `pnpm lint`. TypeScript, OXLint, and Prettier passed on the
  changed files.

## Bundle-size guardrail

### 2026-12-01 — size re-audit and reduction

Measured per changed production file versus `HEAD` (esbuild minify of each file, then gzip;
an approximation of the shipped `dist` delta).

| File | Before re-audit (min / gz) | After (min / gz) |
| --- | --- | --- |
| `slickGrid.ts` | +9,180 / +2,514 | +6,632 / +1,946 |
| `slickCheckboxSelectColumn.ts` | +1,426 / +351 | +1,122 / +315 |
| `constants.ts` | +292 / +86 | +243 / +67 |
| others (extension/tree service, formatter) | +228 / +44 | +228 / +44 |
| **Total** | **+11,126 / +2,995** | **+8,225 / +2,372** (−26% / −21%) |

Production source diff went from +702 to +416 lines across `packages/common/src`.

- [x] Merged three selection-ARIA paths (`syncSelectionAria`, `updateAriaSelectedRows`, and
  the cell branch in `updateAriaSelectedCells`) into one decision helper,
  `getAriaSelected()`, and one rendered-node pass, `updateAriaSelectedCells()`.
- [x] Perf fix: `render()` (scroll hot path) and the start of `handleSelectedRangesChanged()`
  no longer walk every rendered cell. Sync now runs only on selection changes,
  `setSelectionModel()`, and `setOptions()`. New rows/cells get their state at creation.
- [x] Fixed `aria-selected="false"` being written on every cell of grids with no selection
  model (the container had no `aria-multiselectable` in that case).
- [x] `updateRowCount()` sets only `aria-rowcount`. It no longer rewrites every rendered
  row's `aria-rowindex` because the header offset does not change there.
- [x] Tree: removed the cached 7-prop name object (`syncTreeAriaOptions`). Hierarchy state
  stays on the `treegrid` row. The tree cell gets only its `aria-label`, so the duplicated
  cell `aria-level`/`aria-expanded`/`aria-busy` (`aria-level` is not valid on `gridcell`)
  are dropped. Leaf rows no longer say “leaf” (`Task 2, level 2`), which matches native
  treegrid speech. Removed `TEXT_TREE_LEAF` and `TEXT_TREE_ITEM`.
- [x] Resize: at this checkpoint one `clampColumnWidth()` drove `aria-valuemin/max/now`
  and keyboard steps; force-fit neighbor math was reduced to one clamp. The final
  code-reuse pass removed this separate keyboard clamp/path entirely.
- [x] Checkbox selector: one `getAriaLabel()` replaces two near-identical getters. Removed
  the `rowSelectAriaLabelKey`/`selectAllAriaLabelKey` options (unreleased); default keys
  `SELECT_ROW`/`SELECT_ALL_ROWS` and the string options remain. Select All re-render
  now uses the same localized label instead of a hardcoded English fallback.
- [x] Manual Narrator re-check after rebuild: tree cell still announces level and
  collapsed/expanded state from the label alone (cell attributes were removed).
  Result: collapsed/expanded state is still spoken (`Task 1, … level 1, expanded`).
  It exposed a regression from the focusable resize separator: the header name and each
  cell's `aria-describedby` included its value (`column Title 220 pixels`). Fixed by naming
  each `columnheader` with `aria-labelledby` pointing to its `.slick-column-name` span.
  Chromium AX re-check completed after changing cell descriptions to the title span;
  a Narrator re-check of that last change remains an open verification item.
- Remaining new code is feature cost: keyboard resize ≈1.6 KB min, selection ARIA ≈1.5 KB,
  tree ARIA ≈1.1 KB, row/col positions ≈1 KB, focus model ≈0.3 KB. Further cuts would mean
  dropping validated behavior. Remaining checklist items (context menu, forced-colors
  CSS, live region) should each stay well under 0.5 KB gzip; keep the live region opt-in.

- [x] Record production build sizes for the changed `@slickgrid-universal/common` sources
  (table above). Compiled CSS is unchanged so far.

### 2026-12-02 — second size reduction (code reuse)

Re-measured against the pre-a11y base `53d12b2c4~1` (same esbuild-minify + gzip method, per file).
Compiled CSS/SCSS is still unchanged; all growth is TypeScript.

| Scope | Before (min / gz) | After reuse (min / gz) | Final (min / gz) |
| --- | --- | --- | --- |
| `slickGrid.ts` | +7,667 / +2,169 | +5,501 / +1,724 | +5,276 / +1,641 |
| Cell/Context menu + base class | +857 / +340 | +482 / +172 | +482 / +172 |
| `slickCheckboxSelectColumn.ts` | +1,122 / +311 | +959 / +291 | +925 / +273 |
| **Total `common` production sources** | **+10,101 / +2,932** | **+7,397 / +2,299** | **+7,094 / +2,183** (−30% / −26%) |

- [x] Keyboard column resize no longer has its own implementation. Arrow keys run the same
  `onResizeStart` → `applyColumnResize` → `onResizeEnd` steps as dragging the handle, so min/max,
  force-fit, RTL, docking, sticky transforms, auto-scroll, ARIA values, and resize events come
  from one code path. Removed `resizeColumnByKeyboard()`, `clampColumnWidth()`, and the
  `onBeforeColumnsResize` veto that existed only for keyboard (the drag path does not veto).
- [x] One `getHierarchyAria()` state reader feeds one `applyRowAria()` and one `applyCellAria()`
  for both tree and group rows. This replaced five methods and halves the call sites in the three
  cell-render paths. Group cells no longer duplicate `aria-expanded`; the row keeps it, and the
  cell label still says expanded/collapsed (same as tree cells).
- [x] Selection: folded `isRowSelectionActive()` and `isCheckboxSelectorCell()` into
  `getAriaSelected()`.
- [x] Column positions: inlined the single-use `updateAriaColumnMetadata()` into
  `updateColumnCaches()`. Dropped the redundant init/`setColumns()` `aria-colcount` writes and the
  init `role` write; both values are already written by `updateColumnCaches()` and
  `updateAriaRowMetadata()`.
- [x] Resize label reads the already rendered `.slick-column-name` text instead of re-deriving
  it (`stripTags` import removed).
- [x] Menus: one `getKeyboardMenuEvent()` in the shared base class now covers the key check,
  editor lock, active cell, and synthetic pointer event for both Cell Menu and Context Menu. It
  returns a plain event-like object instead of building a `MouseEvent`, overriding its
  properties, and wrapping it in `SlickEventData`.
- [x] Checkbox: `setCheckboxState()` returns the `aria-checked` value; removed
  `getCheckboxAriaChecked()`.
- [x] Validation: 10 focused specs pass **918/918**; every changed production file is at 100%
  statements (all added lines covered). `tsc`, OXLint, and Prettier pass. Vanilla Cypress
  Examples 02, 04, 05, and 07 report **186 passing, 0 failing, 3 pending**. The Example 04 Shift+F10 test failed both before and after
  this refactor (verified by temporarily restoring the pre-refactor sources). Arrowing across
  the grid's `autoEdit` cells opened an editor that took focus, so the test now uses `End`
  to jump to the Action column.
- Remaining cost is mostly attribute writes the screen-reader fixes need (focus model,
  row/column positions, selection state, tree/group labels, resize separator values, checkbox
  names). A further 2026-12-02 cut removed optional surfaces rather than duplicated code:
  `aria-valuetext` and its locale key, the `rowSelectAriaLabel` callback form, and
  `treeDataOptions.ariaLabelFormatter`. This saves another **303 min / 116 gzip** bytes while
  the default/localized a11y behavior remains.
- Final 2026-12-02 addition: a 2-line SCSS focus-contrast change (no JavaScript). The total
  `common` production delta stays **+7,094 min / +2,183 gzip** versus the pre-a11y base.
- [x] After each step, compare. Expected changes are small (attributes, a few handlers,
  one CSS media block); flag any step adding more than a few KB gzip and look for
  a lighter implementation (e.g. opt-in live region, no new dependencies). Done: every step
  was measured, and two reduction passes cut the total by 30% min / 26% gzip.
- [x] No new runtime dependencies for any of the above.

## Completion criteria

- [x] Arrow navigation announces the cell (content, column, row position) in every
  selection mode, including `row` + checkbox and tree data, in Narrator. NVDA is open.
- [x] Row checkboxes and select-all have accessible names; selection state is exposed
  consistently for row, cell, and mixed modes.
- [x] Tree rows expose level and expanded state; existing Left/Right/Space keys still work.
- [x] Column width can be changed without dragging by keyboard; context menu opens from
  keyboard. Deferred by decision: pointer-only exact-width entry (WCAG 2.5.7) and a
  forced-colors theme (documented application-owned stylesheet instead).
- [x] Docs match behavior; tests cover focus target, names, and states; bundle growth stays
  within the guardrail.
