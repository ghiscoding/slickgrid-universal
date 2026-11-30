## Calculated Columns

Calculated Columns is an optional external resource for Slickgrid-React. It evaluates one same-row expression per calculated column without writing the result to the dataset.

### Install and Register
Install `@slickgrid-universal/calculated-columns` and load the styles after the SlickGrid theme:

```scss
@use '@slickgrid-universal/calculated-columns/dist/styles/sass/slick-calculated-columns.scss';
```

Keep the plugin instance stable across React renders. Register it with the grid's external resources:

```tsx
import { useMemo } from 'react';
import { SlickgridReact, type Column, type GridOption } from 'slickgrid-react';
import { CalculatedColumnsPlugin, type CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';
import { FormulaService } from '@slickgrid-universal/formula-editor';

type OrderColumn = Column & CalculatedColumnDefinition;

export function OrdersGrid({ dataset }) {
  const calculatedColumns = useMemo(() => new CalculatedColumnsPlugin(), []);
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

  return <SlickgridReact gridId="orders" columns={columns} options={options} dataset={dataset} />;
}
```

### Expressions and Formatting
Bracket references use column IDs and can form chains. Missing references return `#REF!`; cycles return `#CIRCREF!`.

The dialog supports `number`, `currency`, `percentage`, and `text`. Use `calculatedLocale`, `calculatedCurrency`, or a regular column `formatter` for presentation.

To use custom functions, register a `FormulaService` in the same `externalResources` array:

```tsx
const formulaService = useMemo(() => new FormulaService({
  customFunctions: { TAX_RATE: () => 0.15 },
}), []);
const options: GridOption = {
  externalResources: [calculatedColumns, formulaService],
};
```

### Programmatic API
```tsx
calculatedColumns.openAddCalculatedColumnDialog('quantity');
calculatedColumns.openCalculatedColumnDialog('grossAmount');
calculatedColumns.removeCalculatedColumn('grossAmount');

dataView.setGrouping({
  getter: 'category',
  aggregators: [calculatedColumns.createGroupingAggregator(new Aggregators.Sum('grossAmount'))],
});
```

### Grid State and Backend Data
Calculated values support client-side sorting, filtering, grouping, clipboard copy, and exports. Grid State stores definitions under `extensions`; pass that state back in `options.presets`.

If a custom function reads external application state, call `calculatedColumns.clearCache()` before refreshing the grid.

`valueGetter` is local. For remote sorting or filtering, calculate equivalent fields on the server.

See [React Example 60](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/react/src/examples/slickgrid/Example60.tsx) for a runnable grid with calculated columns, Header Menu commands, grouping, and Excel export. [Vanilla Example 49](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/vanilla/src/examples/example49.ts) demonstrates the same feature in the Vanilla wrapper.
