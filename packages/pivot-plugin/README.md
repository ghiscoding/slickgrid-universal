# SlickGrid Universal Pivot

Optional pivot engine, grid resource, and interactive field-list resource, adapted from [SlickGrid PR #1334](https://github.com/6pac/SlickGrid/pull/1334). Install `@slickgrid-universal/pivot-plugin` alongside the normal grid packages and import a matching pivot stylesheet.

Create your grid normally and explicitly register the optional resources. The layout container must hold the grid element; the field-list resource adds the sidebar, toolbar, and status bar without creating another grid.

```ts
import { SlickPivot, SlickPivotFieldList } from '@slickgrid-universal/pivot-plugin';
import '@slickgrid-universal/pivot-plugin/dist/styles/css/slick.pivot-default.css';

const pivot = new SlickPivot();
const fieldList = new SlickPivotFieldList({ container: '#grid-and-pivot', pivot });
const gridOptions = {
  externalResources: [pivot, fieldList],
  enableCellNavigation: true,
  pivotOptions: {
    pivotMode: true,
    fields: [{ id: 'year', type: 'number' }, { id: 'amount', type: 'number' }],
    spec: { rows: ['region'], columns: ['year'], values: [{ field: 'amount', aggregator: 'sum' }] },
  },
};
// Pass gridOptions, your regular column definitions, and dataset to your grid wrapper.
```

Fields are derived from the grid columns, with `fields` providing overrides or calculated fields. `pivot.setPivotMode(false)` restores the host grid's data and columns; `pivot.setPivotMode(true)` displays the saved pivot layout again. Register both resources explicitly; options alone do not load the plugin.

Pivot derives `number` from `integer`, `float`, and `number` column types, and derives `date` from `date`, `dateIso`, and `dateUtc`. The `string` and `boolean` types are also carried over. Other column types use data inference unless a Pivot field override specifies a type. A Pivot override takes precedence over the column type.

When Pivot is registered as a Universal external resource, values supplied in `gridOptions.pivotOptions` take precedence over corresponding constructor options. The `fields` list in `pivotOptions` replaces the constructor's list. Pivot requests a pre-header during grid preparation and uses the application's `preHeaderPanelHeight` when supplied, otherwise it defaults to 25 pixels. External resources prepare options in registration order, so a later resource can change those options.

Initial Pivot Mode is activated after synchronous grid initialization so Universal services can initialize with the source DataView. The pivot displays aggregated rows while active. Application handlers, menus, exports, filtering, and selection logic that expect source records must account for pivot mode. See Vanilla Example 50 for a complete example.

## Source filtering and pagination

For a local DataView, Pivot reads the source with `getItems()` and applies the Pivot spec's filters to those items. Regular grid filters do not restrict the rows used for Pivot aggregation, drill-down, or write-back. The local pivot uses all items currently loaded in the DataView, including items outside the current page. The source filter row is hidden during Pivot Mode and its previous visibility is restored when Pivot Mode ends.

For a remote dataset, a local pivot can only use the items loaded in the browser. A Pivot provider can compute results from a different dataset, such as one held by a server, according to the provider's implementation.

## Row indices and event context

Grid row and cell indices refer to the currently displayed grid data and columns. In source mode, the row index refers to the source DataView's current view; it is not necessarily the index in `getItems()`. In Pivot Mode, it refers to a generated row, not a source record. Indices can change after sorting, filtering, expanding groups, or switching modes, so do not retain them as source record identifiers.

In a grid event handler with `args.row` and `args.cell`, use the active grid to resolve the displayed item and column. In Pivot Mode, `pivot.getRowInfo(args.row)` describes the generated row as a `leaf`, `group`, `subtotal`, or `grandTotal`; `pivot.getColumnInfo(column.id)` identifies row-header and value columns. ContextMenu callbacks likewise receive the displayed Pivot row as `dataContext` while Pivot Mode is active, and a source record after returning to source mode. Record-specific commands should check the mode before using that context.

To obtain the source records behind an aggregate, use `onPivotCellDrillDown` as shown below. Its row and column paths and keys describe the aggregate; the provider determines the returned records when one is configured. Pivot and source selections are separate, and source selection is restored by ID when returning to source mode.

## Export an Excel PivotTable (experimental)

Use the usual **Export to Excel** grid menu command or call `exportToExcel()` from your own button. On a Pivot grid, import the Excel service from the Pivot package and pass it the grid's Pivot instance. Example 50 uses this setup.

The `@slickgrid-universal/pivot-plugin/excel` entry point requires the optional peer dependencies `@slickgrid-universal/excel-export` and `excel-builder-vanilla`. Install them only when you use it:

```sh
npm install @slickgrid-universal/excel-export excel-builder-vanilla
```

```ts
import { ExcelExportService } from '@slickgrid-universal/pivot-plugin/excel';

const excel = new ExcelExportService(pivot);
const gridOptions = {
  enableExcelExport: true,
  excelExportOptions: { filename: 'Sales' },
  externalResources: [pivot, fieldList, excel],
};
```

Source mode uses the ordinary grid Excel exporter. In Pivot mode the workbook opens on **Pivot View** with the current rows, columns, totals, and display-formatted values as text. **Source Data** follows the source grid's column order and includes the records available through Pivot drill-down. The `sheetName` export option renames **Pivot View**, and `customExcelHeader` adds its rows above the Pivot View. Excel cell providers, such as formulas, apply to source columns and are only used by the source-mode export.

With the text export service registered, CSV and tab-delimited exports use the rows and columns of the active mode.

To add a refreshable **Pivot Summary** sheet, use `new ExcelExportService(pivot, { includeNativeSummary: true })`. With `excel-builder-vanilla` 5.5, the native PivotTable supports multiple row and column fields, multiple aggregations, report filters, and date grouping. Edit **Source Data** and refresh the PivotTable in Excel. If the layout is unsupported or the writer rejects the data, the export logs a warning and includes the static **Pivot View** and **Source Data** sheets.

The main Pivot package entry point leaves the Excel exporter out of the application's bundle. The service loads the experimental PivotTable writer from `excel-builder-vanilla/pivot` when it needs the native summary.

For a custom export action, `downloadPivotExcelFile(pivot, filename)` exports a native PivotTable from a supported local `SlickPivot` instance and throws if Excel cannot represent the layout. You can also pass `PivotExcelExportOptions` with `source`, `rowFields`, and `values`, plus an optional `view` to include the current grid as **Pivot View**.

## Drill-down details

Double-clicking a Pivot value opens a details dialog showing its source rows. The dialog creates a separate, basic SlickGrid with sortable columns and its own lifecycle. It does not initialize the host wrapper's services or extensions, including GridMenu, ColumnPicker, and filters. Configure the dialog through the field-list resource's `details` option, including `maxRows`, `columns`, and `gridOptions`.

The details grid inherits the host grid's `rtl` and `rowHeight`. Set either option in `details.gridOptions` to override it. With a data provider, the dialog shows the rows returned by its `getSourceRows` callback for the selected cell.

To provide your own details UI, disable the built-in dialog and subscribe to the Pivot event:

```ts
const fieldList = new SlickPivotFieldList({ container: '#grid-and-pivot', pivot, details: false });
pivot.onPivotCellDrillDown.subscribe((_event, args) => {
  // args.rows contains the source records; rowPath, columnPath and valueId identify the aggregate.
  showDetails(args.rows, args.rowPath, args.columnPath, args.valueId);
});
```

`showDetails` represents an application-provided function. The event also provides row and column keys. Use the normal framework wrapper in that function if the application needs a details grid with its own services and extensions.
