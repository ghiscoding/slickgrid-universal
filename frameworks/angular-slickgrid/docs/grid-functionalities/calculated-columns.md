#### index
- [Description](#description)
- [Install and Register](#install-and-register)
- [Column Definitions](#column-definitions)
- [Formatting and FormulaService](#formatting-and-formulaservice)
- [Programmatic API](#programmatic-api)
- [Grid Operations](#grid-operations)

### Description
Calculated Columns is an optional external resource that evaluates an expression for each row in Angular-Slickgrid. Results are read-only and are not written to the dataset.

### Install and Register
Install `@slickgrid-universal/calculated-columns`, then load its stylesheet after the Angular-Slickgrid theme:

```scss
@use '@slickgrid-universal/calculated-columns/dist/styles/sass/slick-calculated-columns.scss';
```

Create one plugin instance per grid and register it through `GridOption.externalResources`:

```ts
import { CalculatedColumnsPlugin } from '@slickgrid-universal/calculated-columns';

const calculatedColumns = new CalculatedColumnsPlugin();

this.gridOptions = {
  externalResources: [calculatedColumns],
};
```

Bind the component as usual:

```html
<angular-slickgrid [columns]="columns" [options]="gridOptions" [dataset]="dataset"></angular-slickgrid>
```

### Column Definitions
Add the calculated fields to the typed Angular column definitions:

```ts
import type { Column } from 'angular-slickgrid';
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

Bracket references use same-row column IDs. Calculated columns can reference other calculated columns; cycles return `#CIRCREF!` and missing references return `#REF!`.

### Formatting and FormulaService
Use `calculatedType`, `calculatedLocale`, and `calculatedCurrency` for built-in number formatting. A regular `Column.formatter` takes precedence and remains attached when the expression is edited.

Register `FormulaService` in the same `externalResources` array to use custom functions:

```ts
import { FormulaService } from '@slickgrid-universal/formula-editor';

const formulaService = new FormulaService({
  customFunctions: { TAX_RATE: () => 0.15 },
});

this.gridOptions.externalResources = [calculatedColumns, formulaService];
```

### Programmatic API
Keep the plugin instance to open the dialog or manage definitions outside the Header Menu:

```ts
calculatedColumns.openAddCalculatedColumnDialog('quantity');
calculatedColumns.openCalculatedColumnDialog('grossAmount');
calculatedColumns.removeCalculatedColumn('grossAmount');
```

Use `createGroupingAggregator()` for DataView group totals:

```ts
calculatedColumns.createGroupingAggregator(new Aggregators.Sum('grossAmount'));
```

If a custom function reads external application state, call `calculatedColumns.clearCache()` before refreshing the grid so cached values are recalculated.

### Grid Operations
Calculated values support client-side sorting, filtering, grouping, clipboard copy, and text, Excel, and PDF export. The plugin supplies a `Column.valueGetter`; it does not mutate the dataset.

Grid State saves calculated definitions under `presets.extensions` and restores them through the registered plugin. Keep column IDs stable. Remote sorting and filtering are not calculated client-side; the backend must implement the same expression.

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

See [Angular Example 60](https://github.com/ghiscoding/slickgrid-universal/blob/master/frameworks/angular-slickgrid/src/demos/examples/example60.component.ts) for a runnable grid with calculated columns, Header Menu commands, grouping, and Excel export. [Vanilla Example 49](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/vanilla/src/examples/example49.ts) demonstrates the same feature in the Vanilla wrapper.
