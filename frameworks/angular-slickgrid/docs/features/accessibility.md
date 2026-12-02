# Accessibility (A11y) in Angular SlickGrid Universal

Angular SlickGrid Universal inherits all core accessibility features from the main package. This includes keyboard navigation, ARIA roles, focus management, and accessible plugins.

## Accessibility Features

- Keyboard navigation (Tab, Arrow keys, Enter, Space, etc.)
- ARIA roles and attributes for grid, rows, headers, and cells
- Focus indicators and logical tab order
- Accessible checkboxes and selection
- Announcements for important grid changes

## Focus Outline Styling

The a11y focus outline can be customized using the SASS variable `$slick-focus-outline-color` or its CSS equivalent `--slick-focus-outline-color` (CSS custom property). This allows you to style the focus indicator to match your application's design.

**Note:** Header filters have their own box shadow styling and are styled separately.

## Keyboard Navigation

| Key                | Action                                      |
|--------------------|---------------------------------------------|
| Tab / Shift+Tab    | Move focus between grid and other controls  |
| Arrow Keys         | Navigate between cells                      |
| Left / Right on a resize handle | Resize a column (Shift for a 1px step) |
| Enter              | Activate cell/editor or toggle checkbox     |
| Space              | Toggle selection (checkbox)                 |
| Home / End         | Jump to first/last cell in row              |
| Ctrl+Home/End      | Jump to first/last cell in grid             |
| Page Up / Down     | Scroll grid by page                         |

> **Note** cell navigation within the grid requires the grid option `enableCellNavigation: true` to be set.

### Checkbox Selector and Tree Data

- With the checkbox selector enabled, Space or Enter toggles the row checkbox when the
  selector cell is active. Use `checkboxSelector.rowSelectAriaLabel` and
  `checkboxSelector.selectAllAriaLabel` to override the localized accessible names.
  Defaults use `TEXT_SELECT_ROW` / `TEXT_SELECT_ALL_ROWS` from `locales` or the translation service.
- With tree data, Right Arrow expands a collapsed parent, Left Arrow collapses an
  expanded parent, and Space toggles a parent. Enter also toggles a parent when the grid
  is read-only; editable grids retain Enter for editor activation/commit. These keys are
  ignored while an editor is active.
- Tree accessible labels (e.g. `Task 1, level 1, collapsed`) use `locales.TEXT_TREE_LEVEL`,
  `TEXT_TREE_EXPANDED`, and `TEXT_TREE_COLLAPSED`. For full translation-service control,
  provide `treeDataOptions.ariaLabelFormatter`.

## ARIA Roles & Attributes

- `role="grid"` on the grid root, or `role="treegrid"` when tree data is enabled
- `role="row"` on rows
- `role="columnheader"` on header cells
- `role="gridcell"` on data cells
- `aria-level` on tree rows; `aria-expanded` on parent rows; `aria-busy` on lazy-loading rows
- `aria-multiselectable` on multi-select grids and `aria-selected` on selected rows/cells
- visible rendered column order for `aria-colcount` / `aria-colindex`
- focusable column resize separators with keyboard resizing; use
  `keyboardColumnResizeStep`, `TEXT_COLUMN_RESIZE`, `TEXT_COLUMN_RESIZE_VALUE`, or
  `columnResizeAriaLabelFormatter`
- Proper `aria-checked`, `aria-label`, and `tabindex` on interactive elements

## Best Practices

- Ensure custom editors and plugins are accessible
- Use semantic HTML and ARIA for custom controls
- Test with screen readers and keyboard navigation
- Avoid color-only cues; provide text or icons
- Keep focus indicators visible

## Notes

- All Angular-specific features and wrappers follow these accessibility patterns.
- For custom Angular components, follow the same a11y guidelines.

---

For suggestions or issues, please open an issue or PR.