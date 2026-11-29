# SlickGrid Universal Calculated Columns

Register `new CalculatedColumnsPlugin()` in `gridOptions.externalResources`. It connects calculated values to the grid, marks calculated headers with an ƒx icon, and adds the Header Menu commands when the Header Menu is enabled.

Declare a `calculatedExpression` on a column to provide its initial expression. Set `calculatedType` to `number`, `currency`, `percentage`, or `text` to select the default formatter.

Calculated cells are read-only and skipped during clipboard paste. Use **Edit Calculated Column** in the Header Menu to change the expression.

Set `sortable: true` or `filterable: true` on calculated columns to enable local sorting and filtering by their computed values. Number, currency, and percentage use numeric comparison by default. Percentage filters use the underlying ratio (for example, `0.25` for 25%). Explicit alternate query fields still read the named field. For backend sorting and filtering, provide a corresponding server-side field and configure the backend query to use it.

Group by a calculated column with its field or ID as the DataView grouping getter. To calculate group totals from a calculated column, wrap a row aggregator with the same plugin instance you registered on the grid.

```ts
dataView.setGrouping({
  getter: 'status',
  aggregators: [calculatedColumns.createAggregator(new Aggregators.Sum('profit'))],
});
```

The adapter uses the current expression and passes a copy of the row with the computed field to the aggregator. Use it for grouping configurations that aggregate data rows.

Clipboard copy and text, Excel, and PDF export use the computed value. Existing export options still control whether to use a formatter. For example, with no export formatter applied, an exported percentage is the underlying numeric ratio.

A reference such as `[revenue]` resolves the column with that ID in the current row. Expressions can also reference other calculated columns. The extractor leaves the row object intact and computes fresh results when the grid redraws a row.

Built-in `IF` evaluates the condition and the selected branch. Both branches must have valid syntax. When both plugins are registered, Formula Editor cell and range references can read calculated columns. Calculated Columns reads source values through the grid's value extractor; stored Formula Editor expressions are not evaluated automatically in that direction.

[Vanilla Example 49](../../demos/vanilla/src/examples/example49.ts) shows editable source columns and two calculated columns.

For value evaluation without the plugin, call `createCalculatedColumnValueExtractor` with the column definitions.

The calculated-column dialog styles use SlickGrid theme variables. Load the Sass stylesheet after your SlickGrid theme, or load the matching prebuilt CSS from `dist/styles/css/slick-calculated-columns-<theme>.css`.

```scss
@use '@slickgrid-universal/calculated-columns/dist/styles/sass/slick-calculated-columns.scss';
```
