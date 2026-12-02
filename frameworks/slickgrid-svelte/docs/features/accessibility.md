# Accessibility (A11y) in SlickGrid Universal

SlickGrid Universal is committed to providing accessible data grids for all users, including those using assistive technologies. This document outlines the accessibility features, keyboard navigation, ARIA attributes, and best practices for building inclusive grid experiences.

## Accessibility Features

- **Keyboard Navigation**: Full support for navigating the grid using keyboard only (Tab, Arrow keys, Enter, Space, etc.).
- **ARIA Roles & Attributes**: Proper ARIA roles (e.g., `grid`, `row`, `columnheader`, `cell`) and attributes are applied to grid elements for screen reader compatibility.
- **Focus Management**: Logical focus order and visible focus indicators for all interactive elements.
- **Checkbox & Selection**: Accessible checkboxes in header and rows, with correct labeling and keyboard toggling.
- **Column Menus & Plugins**: Menus and plugins are accessible via keyboard and screen readers.
- **Announcements**: Important grid changes (like selection or sorting) are announced to assistive technologies where possible.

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

- The grid root uses `role="grid"`, or `role="treegrid"` when tree data is enabled.
- Rows use `role="row"`.
- Header cells use `role="columnheader"`.
- Data cells use `role="gridcell"`.
- Tree rows expose `aria-level`; parent rows expose `aria-expanded` and lazy-loading
  rows expose `aria-busy`.
- Multi-select grids expose `aria-multiselectable`; selected row/cell state is exposed
  with `aria-selected`, including explicit `false` on visible unselected items when
  multi-selection is enabled.
- Column counts and indexes use visible, rendered column order, so hidden and docked
  columns do not create incorrect announcements.
- Column resize handles are focusable separators. Arrow keys adjust width, and Shift +
  Left/Right performs a 1px adjustment. The step is configurable with
  `keyboardColumnResizeStep`; labels and values use `locales.TEXT_COLUMN_RESIZE`,
  `locales.TEXT_COLUMN_RESIZE_VALUE`, or
  `columnResizeAriaLabelFormatter`.
- Checkboxes and interactive elements have appropriate `aria-checked`, `aria-label`, and `tabindex` attributes.
- Live regions or announcements are used for dynamic updates (where supported).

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
