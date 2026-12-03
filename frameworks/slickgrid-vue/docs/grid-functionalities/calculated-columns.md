#### index
- [Description](#description)
- [Install and Register](#install-and-register)
- [Column Definitions](#column-definitions)
- [Formatting and FormulaService](#formatting-and-formulaservice)
- [Programmatic API](#programmatic-api)
- [Grid Operations](#grid-operations)

### Description
Calculated Columns is an optional external resource for Slickgrid-Vue. It evaluates same-row expressions without adding calculated values to the source objects.

### Install and Register
Install `@slickgrid-universal/calculated-columns` and load the stylesheet after the SlickGrid theme:

```scss
@use '@slickgrid-universal/calculated-columns/dist/styles/sass/slick-calculated-columns.scss';
```

Create one plugin per grid and add it to `GridOption.externalResources`:

```vue
<script setup lang="ts">
import { ref } from 'vue';
import type { Column, GridOption } from 'slickgrid-vue';
import { CalculatedColumnsPlugin, type CalculatedColumnDefinition } from '@slickgrid-universal/calculated-columns';

type OrderColumn = Column & CalculatedColumnDefinition;

const calculatedColumns = new CalculatedColumnsPlugin();
const columns = ref<OrderColumn[]>([]);
const options: GridOption = {
  externalResources: [calculatedColumns],
};
</script>

<template>
  <SlickgridVue grid-id="orders" :columns="columns" :options="options" :dataset="dataset" />
</template>
```

### Column Definitions
```ts
columns.value = [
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
```

Bracket references use stable column IDs and support calculated-column chains.

### Formatting and FormulaService
Use `calculatedLocale` and `calculatedCurrency`, or retain a regular Vue-grid column formatter.

```ts
import { FormulaService } from '@slickgrid-universal/formula-editor';

const formulaService = new FormulaService({
  customFunctions: { TAX_RATE: () => 0.15 },
});

options.externalResources = [calculatedColumns, formulaService];
```

### Programmatic API
```ts
calculatedColumns.openAddCalculatedColumnDialog('quantity');
calculatedColumns.openCalculatedColumnDialog('grossAmount');
calculatedColumns.removeCalculatedColumn('grossAmount');
```

For grouped totals:

```ts
calculatedColumns.createGroupingAggregator(new Aggregators.Sum('grossAmount'));
```

### Grid Operations
Calculated values participate in local sorting, filtering, grouping, clipboard copy, and text, Excel, and PDF export. Grid State restores definitions from `presets.extensions`.

If a custom function reads external application state, call `calculatedColumns.clearCache()` before refreshing the grid.

Remote sorting and filtering must implement equivalent backend expressions; `valueGetter` is a client-side read hook.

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

See [Vue Example 60](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/vue/src/components/Example60.vue) for a runnable grid with calculated columns, Header Menu commands, grouping, and Excel export. [Vanilla Example 49](https://github.com/ghiscoding/slickgrid-universal/blob/master/demos/vanilla/src/examples/example49.ts) demonstrates the same feature in the Vanilla wrapper.
