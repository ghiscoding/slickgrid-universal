## Calculated Columns

Calculated Columns is an optional external resource for Slickgrid-Svelte. It evaluates same-row expressions without writing computed values into the dataset.

### Install and Register
Install `@slickgrid-universal/calculated-columns` and load its styles after the SlickGrid theme:

```scss
@use '@slickgrid-universal/calculated-columns/dist/styles/sass/slick-calculated-columns.scss';
```

Declare a stable plugin instance in the Svelte component:

```svelte
<script lang="ts">
  import { SlickgridSvelte, type Column, type GridOption } from 'slickgrid-svelte';
  import { CalculatedColumnsPlugin, type CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';
  import { FormulaService } from '@slickgrid-universal/formula-editor';

  type OrderColumn = Column & CalculatedColumnDefinition;

  const calculatedColumns = new CalculatedColumnsPlugin();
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
  ];
  const options: GridOption = {
    externalResources: [calculatedColumns],
  };
  let { dataset } = $props<{ dataset: any[] }>();
</script>

<SlickgridSvelte gridId="orders" {columns} {options} {dataset} />
```

### Expressions and Formatting
Bracket references use stable column IDs and can reference other calculated columns. Missing references display `#REF!`; cycles display `#CIRCREF!`.

Use `calculatedType`, `calculatedLocale`, and `calculatedCurrency` for built-in formatting. A custom SlickGrid `formatter` remains in effect when the expression changes.

Register `FormulaService` alongside the plugin for custom formula functions:

```ts
const options: GridOption = {
  externalResources: [
    calculatedColumns,
    new FormulaService({ customFunctions: { TAX_RATE: () => 0.15 } }),
  ],
};
```

### Programmatic API
```ts
calculatedColumns.openAddCalculatedColumnDialog('quantity');
calculatedColumns.openCalculatedColumnDialog('grossAmount');
calculatedColumns.removeCalculatedColumn('grossAmount');
```

Use `createGroupingAggregator()` when grouping calculated totals.

### Local and Remote Operations
Calculated values work with local sorting, filtering, grouping, clipboard copy, and exports. Grid State restores definitions through `options.presets.extensions`.

If a custom function reads external application state, call `calculatedColumns.clearCache()` before refreshing the grid.

Remote sorting/filtering must calculate the expression in the backend because `valueGetter` only runs in the browser.

See [Svelte Example 60](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/svelte/src/Example60.svelte) for a runnable grid with calculated columns, Header Menu commands, grouping, and Excel export. [Vanilla Example 49](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/vanilla/src/examples/example49.ts) demonstrates the same feature in the Vanilla wrapper.
