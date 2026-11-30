# Calculated Columns (Vanilla)

Calculated Columns is an optional plugin that evaluates one expression for each row. The result is displayed as a read-only column and is not written into the row data. Add, edit, and remove calculated columns from the column Header Menu; Add and Edit open a SlickGrid-styled dialog.

## Install and register

Install `@slickgrid-universal/calculated-columns` and register an instance as an external resource. Load its stylesheet after the SlickGrid theme:

```scss
@use '@slickgrid-universal/calculated-columns/dist/styles/sass/slick-calculated-columns.scss';
```

```ts
import { CalculatedColumnsPlugin } from '@slickgrid-universal/calculated-columns';

const calculatedColumns = new CalculatedColumnsPlugin();

const gridOptions = {
  externalResources: [calculatedColumns],
  // other SlickGrid options
};
```

## Declare calculated columns

Use `calculatedExpression` on a column definition. Bracket references resolve to the same-row value for a column ID (or its `field` when the ID is the field). Expressions can reference other calculated columns, so they can form a chain.

```ts
import type { Column } from '@slickgrid-universal/common';
import type { CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';

type OrderColumn = Column & CalculatedColumnDefinition;

const columns: OrderColumn[] = [
  { id: 'quantity', field: 'quantity', name: 'Quantity', type: 'number' },
  { id: 'unitPrice', field: 'unitPrice', name: 'Unit Price', type: 'number' },
  {
    id: 'grossAmount',
    field: 'grossAmount',
    name: 'Gross Amount',
    calculatedExpression: '[quantity] * [unitPrice]',
    calculatedType: 'currency',
  },
  {
    id: 'taxAmount',
    field: 'taxAmount',
    name: 'Tax Amount',
    calculatedExpression: '[grossAmount] * TAX_RATE()',
    calculatedType: 'currency',
  },
  {
    id: 'totalAmount',
    field: 'totalAmount',
    name: 'Total Amount',
    calculatedExpression: '[grossAmount] + [taxAmount]',
    calculatedType: 'currency',
  },
];
```

Expressions use the Formula Editor formula engine's operators and built-in functions, without a leading `=`. The built-in `IF` evaluates only the selected branch. A missing reference displays `#REF!`; a circular reference displays `#CIRCREF!`. Invalid syntax is rejected by the dialog, while a syntactically valid missing reference can be saved and corrected later.

## Types, formatting, and FormulaService functions

The dialog offers `number`, `currency`, `percentage`, and `text` result types. Currency and percentage values use `calculatedLocale` (default `en-US`); currency uses `calculatedCurrency` (default `USD`). For example:

```ts
{
  id: 'margin',
  field: 'margin',
  name: 'Margin',
  calculatedExpression: '[profit] / [revenue]',
  calculatedType: 'percentage',
  calculatedLocale: 'de-DE',
}
```

Column definitions can also use the regular SlickGrid `formatter` option. A custom formatter is retained when the expression is edited in the dialog. Register a `FormulaService` alongside the plugin to use its custom functions in expressions:

```ts
import { FormulaService } from '@slickgrid-universal/formula-editor';

const formulaService = new FormulaService({
  customFunctions: {
    TAX_RATE: () => 0.15,
  },
});

gridOptions.externalResources = [calculatedColumns, formulaService];
```

The dialog's function picker lists built-in functions. Custom FormulaService functions can be evaluated in expressions, but are not currently added to that picker or autocomplete.

Calculated values are cached within each microtask. If a custom function reads external application state without changing a source field, clear the plugin cache before refreshing the grid:

```ts
taxRate = 0.2;
calculatedColumns.clearCache();
dataView.refresh();
grid.invalidate();
```

## Restrict column references

Pass `isColumnReferenceable` to the plugin to hide columns from the Columns picker and autocomplete, and reject those references if a user types them directly. The callback receives the candidate source column, the calculated column being edited (when editing), and the grid:

```ts
const calculatedColumns = new CalculatedColumnsPlugin({
  isColumnReferenceable: ({ column }) => column.field !== 'internalCost',
});
```

The callback is checked when the dialog opens and when the expression is saved. It applies to existing source and calculated columns. Unknown references remain editable so users can correct them later; this restriction is not applied to programmatically declared expressions.

## Handle removal of referenced columns

Removing a calculated column that other calculated expressions directly reference proceeds silently by default. To add app-specific confirmation, configure `onBeforeRemoveCalculatedColumn`; its callback receives the column, its direct dependents, and the grid. Return `false` to cancel removal. If removal proceeds, the dependent expressions remain and display `#REF!` until corrected.

```ts
const calculatedColumns = new CalculatedColumnsPlugin({
  onBeforeRemoveCalculatedColumn: ({ column, dependentColumns }) =>
    window.confirm(`Remove ${column.id}? It is referenced by ${dependentColumns.map(({ id }) => id).join(', ')}.`),
});
```

## Programmatic dialog and grouping APIs

The plugin exposes dialog methods for applications that want to open the editor outside the Header Menu:

```ts
calculatedColumns.openAddCalculatedColumnDialog();
calculatedColumns.openAddCalculatedColumnDialog('quantity'); // insert after this column
calculatedColumns.openCalculatedColumnDialog('grossAmount');
calculatedColumns.removeCalculatedColumn('grossAmount');
```

The Edit and Remove methods only act on existing calculated columns. Add without a source column appends the new column. The Header Menu remains the normal user workflow.

To include calculated values in a DataView group aggregation, wrap the aggregator with `createGroupingAggregator`:

```ts
dataView.setGrouping({
  getter: 'category',
  aggregators: [calculatedColumns.createGroupingAggregator(new Aggregators.Sum('grossAmount'))],
});
```

## Header icon and label

Calculated headers show an Fx icon by default. `calculatedHeaderIcon` hides it, `calculatedHeaderIconColor` sets its color, and `calculatedHeaderRenderer` can replace the label or return `{ showIcon: false }` to hide the icon while keeping the current label. The renderer only changes content inside the label; SlickGrid continues to manage sorting and menu controls.

## Sorting, filtering, state, and export

Calculated values participate in client-side sorting, filtering, and grouping. The plugin also supplies a value getter to clipboard and text, Excel, and PDF export, so exports read computed values rather than expecting a field in the source row. Excel cells remain numeric; use the column's `excelExportOptions.style.format` when the workbook needs a currency or percentage number format.

Grid State captures the calculated definitions and restores them through the registered plugin. Keep source IDs stable so saved expressions continue to resolve.

For remote data, the plugin does not add calculated fields to server requests. If the backend performs sorting or filtering, implement the equivalent expression there or provide the calculated data from the backend.

## Current API scope

Custom column formatters, FormulaService functions, locale, currency, header rendering, grouping adapters, Grid State, programmatic dialogs/removal, reference restrictions, and the optional `onBeforeRemoveCalculatedColumn` callback are supported. The dialog type list is fixed to the four built-in types. These are differences from the broader AG Grid Calculated Columns API. See [AG Grid's Calculated Columns guide](https://www.ag-grid.com/react-data-grid/calculated-columns/) and [API reference](https://www.ag-grid.com/react-data-grid/calculated-columns-api/) for comparison.

## Demo

See [Vanilla Example 49](https://ghiscoding.github.io/slickgrid-universal/#/example49), which demonstrates calculated amount columns, a FormulaService custom function, grouping, filtering, runtime dialog operations, and Excel export.
