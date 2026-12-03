#### index
- [Description](#description)
- [Install and Register](#install-and-register)
- [Column Definitions](#column-definitions)
- [Formatting and FormulaService](#formatting-and-formulaservice)
- [Programmatic API](#programmatic-api)
- [Grid Operations](#grid-operations)

### Description
Calculated Columns is an optional external resource that evaluates an expression for each row in Aurelia-Slickgrid. Results are read-only and are not written to the dataset.

### Install and Register
Install `@slickgrid-universal/calculated-columns`, then load its stylesheet after the Aurelia-Slickgrid theme:

```scss
@use '@slickgrid-universal/calculated-columns/dist/styles/sass/slick-calculated-columns.scss';
```

Create one plugin instance per grid and register it in `gridOptions`:

```ts
import { CalculatedColumnsPlugin } from '@slickgrid-universal/calculated-columns';

const calculatedColumns = new CalculatedColumnsPlugin();

this.gridOptions = {
  externalResources: [calculatedColumns],
};
```

Bind the component with Aurelia's grid bindables:

```html
<aurelia-slickgrid grid-id="orderGrid"
                   columns.bind="columns"
                   options.bind="gridOptions"
                   dataset.bind="dataset">
</aurelia-slickgrid>
```

### Column Definitions
Use the common SlickGrid column type with `CalculatedColumnDefinition`:

```ts
import type { Column } from 'aurelia-slickgrid';
import type { CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';

type OrderColumn = Column & CalculatedColumnDefinition;

this.columns = [
  { id: 'quantity', field: 'quantity', name: 'Quantity', type: 'number' },
  { id: 'unitPrice', field: 'unitPrice', name: 'Unit Price', type: 'number' },
  {
    id: 'grossAmount',
    field: 'grossAmount',
    name: 'Gross Amount',
    calculatedExpression: '[quantity] * [unitPrice]',
    calculatedType: 'currency',
  },
] satisfies OrderColumn[];
```

Bracket references resolve same-row column IDs. Chained calculated columns are supported; missing and circular references display `#REF!` and `#CIRCREF!`.

### Formatting and FormulaService
Use `calculatedLocale` and `calculatedCurrency` with `currency` and `percentage` types. Custom SlickGrid formatters remain in control when supplied.

```ts
import { FormulaService } from '@slickgrid-universal/formula-editor';

const formulaService = new FormulaService({
  customFunctions: { TAX_RATE: () => 0.15 },
});

this.gridOptions.externalResources = [calculatedColumns, formulaService];
```

### Programmatic API
```ts
calculatedColumns.openAddCalculatedColumnDialog('quantity');
calculatedColumns.openCalculatedColumnDialog('grossAmount');
calculatedColumns.removeCalculatedColumn('grossAmount');
```

Wrap group totals with `createGroupingAggregator()`:

```ts
calculatedColumns.createGroupingAggregator(new Aggregators.Sum('grossAmount'));
```

If a custom function reads external application state, call `calculatedColumns.clearCache()` before refreshing the grid.

### Grid Operations
Calculated values participate in local sorting, filtering, grouping, clipboard copy, and text, Excel, and PDF export. Grid State persists definitions under `extensions` and restores them through the plugin.

`valueGetter` is a client-side hook. Remote backend sorting and filtering require equivalent server-side expressions.

Excel export writes calculated values by default. To export supported calculations as Excel formulas, enable `exportFxAsFormula` in your grid options:

```ts
const gridOptions = {
  excelExportOptions: { exportFxAsFormula: true },
};
```

Set the option on a column to control it independently. A column setting takes precedence over the grid and per-export settings:

```ts
const columns = [
  {
    id: 'total',
    field: 'total',
    name: 'Total',
    calculatedExpression: '[quantity] * [unitPrice]',
    excelExportOptions: { exportFxAsFormula: true },
  },
];
```

Set it to `false` on a column to export that column as values.

You can also set the option for a single export. This overrides the grid setting:

```ts
// Export formulas for this file
await excelExportService.exportToExcel({ exportFxAsFormula: true });

// Export calculated values for this file
await excelExportService.exportToExcel({ exportFxAsFormula: false });
``` Custom functions, omitted dependencies, and other unsupported expressions export as calculated values.

See [Aurelia Example 60](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/aurelia/src/examples/slickgrid/example60.ts) for a runnable grid with calculated columns, Header Menu commands, grouping, and Excel export. [Vanilla Example 49](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/vanilla/src/examples/example49.ts) demonstrates the same feature in the Vanilla wrapper.
