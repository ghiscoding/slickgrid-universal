# SlickGrid Universal Calculated Columns

Register `new CalculatedColumnsPlugin()` in `gridOptions.externalResources`. It connects calculated values to the grid, marks calculated headers with an ƒx icon, and adds the Header Menu commands when the Header Menu is enabled.

Declare a `calculatedExpression` on a column to provide its initial expression. Set `calculatedType` to `number`, `currency`, `percentage`, or `text` to select the default formatter.

Calculated cells are read-only and skipped during clipboard paste. Use **Edit Calculated Column** in the Header Menu to change the expression.

A reference such as `[revenue]` resolves the column with that ID in the current row. Expressions can also reference other calculated columns. The extractor leaves the row object intact and computes fresh results when the grid redraws a row.

[Vanilla Example 49](../../demos/vanilla/src/examples/example49.ts) shows editable source columns and two calculated columns.

For value evaluation without the plugin, call `createCalculatedColumnValueExtractor` with the column definitions.

The calculated-column dialog styles use SlickGrid theme variables. Load the Sass stylesheet after your SlickGrid theme, or load the matching prebuilt CSS from `dist/styles/css/slick-calculated-columns-<theme>.css`.

```scss
@use '@slickgrid-universal/calculated-columns/dist/styles/sass/slick-calculated-columns.scss';
```
