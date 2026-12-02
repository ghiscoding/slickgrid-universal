# Accessibility (A11y) in SlickGrid Universal

SlickGrid Universal is committed to providing accessible data grids for all users, including those using assistive technologies. This document outlines the accessibility features, keyboard navigation, ARIA attributes, and best practices for building inclusive grid experiences.

## Accessibility Features

- **Keyboard Navigation**: Navigate cells, selections, headers, filters, resize handles, editors, and menus without a pointer.
- **ARIA Roles & Attributes**: `grid`/`treegrid`, rows, headers, cells, counts, indexes, names, selection, and tree state are exposed.
- **Focus Management**: Arrow navigation focuses the active `gridcell`; explicit sentinels retain Tab/Shift+Tab handoffs at the grid boundary.
- **Checkbox & Selection**: Accessible checkboxes in header and rows, with correct labeling and keyboard toggling.
- **Column Menus & Plugins**: Menus and plugins are accessible via keyboard and screen readers.

## Focus Outline Styling

The a11y focus outline can be customized using the SASS variable `$slick-focus-outline-color` or its CSS equivalent `--slick-focus-outline-color` (CSS custom property). This allows you to style the focus indicator to match your application's design.

**Note:** Header filters have their own box shadow styling and are styled separately.

## Keyboard Navigation

| Key | Action |
| --- | --- |
| Tab / Shift+Tab | Move through headers, menu buttons, resize handles, filters, and across grid boundaries |
| Arrow keys | Move the active cell when cell navigation is enabled |
| Home / End | Move to the first/last cell in the row |
| Ctrl+Home / Ctrl+End | Move to the first/last cell in the grid |
| Ctrl+ArrowLeft / Ctrl+ArrowRight | Move to the first/last cell in the row |
| Ctrl+ArrowUp / Ctrl+ArrowDown | Move to the first/last row in the current column |
| Page Up / Page Down | Move by one viewport |
| F2 | Activate the active cell editor when editable |
| F6 | Focus the current column header |
| Enter | Activate/commit an editor, open a Cell Menu, or toggle a row checkbox when applicable |
| Space / Enter on a selector | Toggle the row checkbox; Enter/Space on Select All toggles all rows |
| Context Menu / Shift+F10 | Open the Cell Menu when the column defines one; otherwise open the Context Menu |
| Left / Right on a resize handle | Resize a column; Shift uses a 1px step |

> **Note** cell navigation within the grid requires the grid option `enableCellNavigation: true` to be set.

### Range Selection

Range shortcuts apply when the Hybrid/Cell Selection Model is active:

| Key | Action |
| --- | --- |
| Shift+Arrow keys | Extend or contract the cell range |
| Shift+Home / Shift+End | Extend to the first/last cell in the row |
| Ctrl+Shift+ArrowLeft / Right | Extend to the first/last cell in the row |
| Ctrl+Shift+ArrowUp / Down | Extend to the first/last data row |
| Ctrl+Shift+Home / End | Extend to the first/last grid cell |
| Shift+Page Up / Page Down | Extend the range by a viewport |
| Ctrl+A | Select all selectable data cells without moving the active cell |

In row-selection mode, Shift+ArrowUp/ArrowDown extends the contiguous selected rows.

### Headers, Menus, and Specialized Cells

- Tab reaches sortable column headers, header menu buttons, resize handles, the Grid
  Menu button, and filter controls. Enter or Space sorts when focus is on a sortable
  column header. Enter or Space on a header/menu button opens that control.
- In an open Grid, Header, Cell, or Context menu, Up/Down moves between enabled
  items. Enter or Space activates an item; Right opens a submenu; Left closes a
  submenu; Escape closes the current menu/submenu. Tab is contained by the open menu.
- On a tree parent, Right expands, Left collapses, and Space toggles. In a read-only
  tree grid, Enter also toggles. Group rows use Right/Left/Space for the same
  expand/collapse interaction.

### Checkbox Selector and Tree Data

- With the checkbox selector enabled, Space or Enter toggles the row checkbox when the
  selector cell is active. Use `checkboxSelector.rowSelectAriaLabel` and
  `checkboxSelector.selectAllAriaLabel` to override the localized accessible names.
  Defaults use `TEXT_SELECT_ROW` / `TEXT_SELECT_ALL_ROWS` from `locales` or the translation service.
- With tree data, Right Arrow expands a collapsed parent, Left Arrow collapses an
  expanded parent, and Space toggles a parent. Enter also toggles a parent when the grid
  is read-only; editable grids retain Enter for editor activation/commit. These keys are
  ignored while an editor is active.
- Tree accessible labels (e.g. `Task 1, level 1, collapsed`) use the rendered cell text and
  `locales.TEXT_TREE_LEVEL`, `TEXT_TREE_EXPANDED`, and `TEXT_TREE_COLLAPSED`.

## ARIA Roles & Attributes

- The grid root uses `role="grid"`, or `role="treegrid"` when tree data is enabled.
- Name a grid with `gridOptions.ariaLabel`, or reference one or more visible labels
  with `gridOptions.ariaLabelledBy` (for example, `ariaLabelledBy: 'orders-title'`).
  `aria-labelledby` takes precedence when both are supplied.
- Rows use `role="row"`.
- Header cells use `role="columnheader"`.
- Data cells use `role="gridcell"`.
- Tree/group rows expose `aria-level`; parent/group rows expose `aria-expanded`.
  Lazy-loading tree rows expose `aria-busy`. The focused tree/group cell receives a
  localized state label, while the visual toggle icon is decorative.
- Multi-select grids expose `aria-multiselectable`; selected row/cell state is exposed
  with `aria-selected`, including explicit `false` on visible unselected items when
  multi-selection is enabled.
- Column counts and indexes use visible, rendered column order, so hidden and docked
  columns do not create incorrect announcements.
- Column resize handles are focusable separators. Arrow keys adjust width, and Shift +
  Left/Right performs a 1px adjustment. The step is configurable with
  `keyboardColumnResizeStep`; labels use `locales.TEXT_COLUMN_RESIZE` or
  `columnResizeAriaLabelFormatter`, and `aria-valuenow` exposes the pixel width.
  Keyboard resizing follows the same rules as dragging the handle (min/max width, force-fit,
  RTL, and resize events).
- Checkboxes and interactive elements have appropriate `aria-checked`, `aria-label`, and `tabindex` attributes.

## Known Limits and Application Responsibilities

- The core grid does not currently create a broad live region for selection counts,
  sort/filter results, or dataset updates. A screen reader may announce native
  focus/state changes, but applications that require action summaries should provide
  an explicit, opt-in live region.
- Screen-reader speech and command behavior vary by browser and assistive technology.
  Applications should verify the exact screen readers, browser versions, Scan Mode
  behavior, and custom formatters/editors they support.
- Forced-color/high-contrast presentation is owned by the host application and user
  theme; the core package does not ship a separate forced-colors theme.

### Application-owned forced-colors styling

Use the browser's forced-color system values rather than fixed light/dark palette
colors. The following application stylesheet is a starting point; adapt the
`.my-grid` selector to your grid host and review every custom formatter, editor, and
icon. Cell/Context menus may be appended to `body` or a top-layer container, so scope
the menu selectors with your application shell class.

```scss
@media (forced-colors: active) {
  .my-grid {
    .slick-cell.active,
    .slick-header-column:focus-visible,
    .slick-resizable-handle:focus-visible {
      outline: 2px solid Highlight;
      outline-offset: -2px;
      box-shadow: none;
    }

    .slick-cell.selected,
    .slick-row[aria-selected='true'] .slick-cell,
    .slick-range-decorator {
      outline: 1px solid Highlight;
      outline-offset: -1px;
    }

    .slick-cell.active.selected,
    .slick-row[aria-selected='true'] .slick-cell.active {
      outline: 3px double Highlight;
      outline-offset: -3px;
    }

    .slick-cell-checkboxsel .icon-checkbox-container {
      background-color: Canvas;
      border: 1px solid CanvasText;
    }

    // Masked icons need their resolved system color preserved.
    .slick-tree-toggle,
    .slick-group-toggle,
    .slick-cell-checkboxsel .sgi {
      forced-color-adjust: none;
      color: CanvasText;
    }

    .slick-drag-replace-handle {
      forced-color-adjust: none;
      background-color: Highlight;
      border: 1px solid HighlightText;
    }
  }

  body.my-app {
    :where(.slick-cell-menu, .slick-context-menu, .slick-grid-menu, .slick-header-menu) {
      forced-color-adjust: none;
      background: Canvas;
      border: 1px solid CanvasText;
      color: CanvasText;
      box-shadow: none;

      .slick-menu-item:focus {
        background: Highlight;
        border-color: Highlight;
        color: HighlightText;
        outline: 2px solid HighlightText;
        outline-offset: -2px;
      }

      .slick-menu-item-disabled {
        color: GrayText;
      }
    }
  }
}
```

`forced-color-adjust: none` is deliberately limited to custom/masked elements whose
visibility depends on an explicit system color. Do not apply it to the whole
document. Test against the operating system's actual light and dark high-contrast
palettes, including hover/focus, selected/unselected checkboxes, menus, tree toggles,
resize handles, and application-specific custom UI.

## Best Practices

- Ensure all custom cell editors and plugins are keyboard accessible.
- Use semantic HTML and ARIA attributes for any custom controls.
- Test with screen readers (NVDA, JAWS, VoiceOver) and keyboard-only navigation.
- Avoid using color alone to convey information; provide text or icon alternatives.
- Keep focus indicators visible and clear.

## Framework Notes

- All framework wrappers (Angular, React, Vue, Aurelia, and Svelte) inherit these accessibility features.
- If you extend or customize the grid, follow the same accessibility patterns.

## Resources

- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM: ARIA Landmarks and Roles](https://webaim.org/techniques/aria/)
- [MDN: ARIA roles](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles)

---

If you have suggestions or find accessibility issues, please open an issue or pull request to help us improve!
