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

## Field types, hierarchies, and formatting

Inference examines up to 50 non-blank values: JavaScript numbers, booleans, and `Date` objects retain those types; strings, mixed types, and empty data fall back to `string`. It does not parse a column's display format. For a format such as `dateEuro`, provide a Pivot field override with `type: 'date'` and a getter that returns a `Date`. Date hierarchy levels use JavaScript date parsing and local calendar components, including for columns declared `dateUtc`; use an application-defined getter or fields when a different calendar or time-zone policy is needed.

Date fields expose year, quarter, month, and day levels by default. Set `dateHierarchy` on a field to choose levels or `false` to disable them; the field list's `autoDateGrouping` controls which available levels it adds when a date is dropped into rows or columns. A field's `allowedAreas` also applies to its generated date levels. These restrictions and the `numericOnly` aggregator flag govern field-list choices; an application setting a Pivot spec directly is responsible for choosing compatible fields and aggregators.

A field getter can calculate a value from each source record. For local write-back, a getter-backed field also needs a setter, and the chosen aggregator and allocation method must support write-back. DataView aggregator adapters read a source property directly and cannot aggregate getter-backed fields; use a Pivot aggregator for those fields. See the restoration example below for a getter, setter, and custom aggregator.

Source column formatters are not automatically used for aggregate cells. Configure a formatter through a value's `column.formatter` or `pivotOptions.columnDefaults.formatter`; the value template takes precedence. Otherwise Pivot formats numeric aggregates using the value's `numberFormat` over the Pivot-wide `numberFormat` and locale. `itemFormatter` controls field-item captions, and `comparer` controls item ordering.

## Source filtering and pagination

The current local behavior is:

1. Pivot reads its input from the source array or the DataView's `getItems()`. With a DataView, this is the complete set of items currently loaded in it, before the regular grid filter and local pagination. The current source page does not limit Pivot input.
2. The engine applies the Pivot spec's row filters, followed by any top/bottom filters, before calculating groups, totals, and measures. Local drill-down and write-back use the source rows that pass those Pivot filters. Filter-list items are built from the loaded source items, independently of the current Pivot filters.
3. In Pivot Mode the grid displays generated Pivot rows. The source filter row is hidden; its previous visibility and the source DataView are restored when Pivot Mode ends. A source filter remains a source-mode filter and does not constrain Pivot aggregation.

For example, if four items are loaded, a source filter matches two East items, and the current page shows one of them, a Pivot filter for West still aggregates the two loaded West items. It does not aggregate the visible East item. The result's `sourceRowCount` is four and `filteredRowCount` is two.

“All” here means all items **loaded in the local source**, not all records on a server. If remote pagination has loaded only one server page into the browser, a local Pivot sees only that page; it does not fetch the other pages. To aggregate a larger remote dataset, supply a Pivot provider. Its `execute` method receives the Pivot spec and field descriptions and is responsible for selecting data, applying filters, and computing the result; ordinary grid filters and pagination are not automatically included in the request. Coordinate those separately in the provider if needed. Provider drill-down uses `getSourceRows`, and provider filter lists use `getItems` when supplied; otherwise filter-list items come from the local source.

These statements describe the current implementation. A proposed upstream option to select filtered or all source items is tracked separately and is not yet a Pivot option in this package.

## Row indices and event context

Grid row and cell indices refer to the currently displayed grid data and columns. In source mode, the row index refers to the source DataView's current view; it is not necessarily the index in `getItems()`. In Pivot Mode, it refers to a generated row, not a source record. Indices can change after sorting, filtering, expanding groups, or switching modes, so do not retain them as source record identifiers.

In a grid event handler with `args.row` and `args.cell`, use the active grid to resolve the displayed item and column. In Pivot Mode, `pivot.getRowInfo(args.row)` describes the generated row as a `leaf`, `group`, `subtotal`, or `grandTotal`; `pivot.getColumnInfo(column.id)` identifies row-header and value columns. ContextMenu callbacks likewise receive the displayed Pivot row as `dataContext` while Pivot Mode is active, and a source record after returning to source mode. Record-specific commands should check the mode before using that context.

To obtain the source records behind an aggregate, use `onPivotCellDrillDown` as shown below. Its row and column paths and keys describe the aggregate; the provider determines the returned records when one is configured. Pivot and source selections are separate, and source selection is restored by ID when returning to source mode.

Clicking a sortable generated row-label header sorts the corresponding row fields by caption. Clicking a generated value header sorts row groups by that value and column path, within each parent group; subtotals and the grand total remain associated with their groups. The Pivot spec receives the sort, and the source DataView is not sorted. A custom provider receives the updated spec and must implement its own sorting.

`grid.getDataLength()` counts displayed Pivot rows, including group, subtotal, and grand-total rows; collapsing groups can change this count without changing the number of source records. For local results, `pivot.getResult()?.sourceRowCount` is the number of loaded input items and `filteredRowCount` is the number left after Pivot filters. The built-in Pivot status uses the displayed row count and `grid.getColumns().length` (including hidden generated columns). Provider counts come from its result.

When Pivot is registered as a Universal external resource on a locally paginated grid, the host pagination controls are hidden during Pivot Mode and restored on exit or independent Pivot disposal. The source page and page size are preserved. Programmatic local pagination changes still apply to the source DataView; they do not paginate the generated Pivot rows or limit local Pivot input. If the application disables pagination while Pivot is active, it remains disabled on exit. Remote pagination and counts depend on the application's backend and provider; applications should manage remote controls for their own Pivot provider.

## Menus and aggregate rows

HeaderMenu sorting, pinning, and hiding operate on the displayed generated columns; GridMenu and ColumnPicker can restore hidden columns. Generated-column visibility is kept across spec and mode changes, even if a column temporarily disappears, and is reset by `pivot.load()`. HeaderMenu sort and clear-sort use the same Pivot sorting as generated header clicks. Pivot may reapply its own pinning when the layout refreshes, and the original source-column state is restored on exit. Application-provided HeaderMenu command actions remain in control when supplied.

ContextMenu and other application commands should treat every Pivot row type—including a leaf—as an aggregate, not a source record. Built-in copy and export actions use the active grid; applications should disable record-specific commands during Pivot Mode or replace them with aggregate-aware actions. For example:

```ts
import type { ContextMenu } from '@slickgrid-universal/common';

const contextMenu: ContextMenu = {
  commandItems: [{
    command: 'edit-record',
    title: 'Edit record',
    itemUsabilityOverride: () => !pivot.isPivotMode(),
    action: (_event, args) => editRecord(args.dataContext),
  }],
};
```

Here `editRecord` is application-provided. An aggregate-aware command can instead inspect `pivot.getRowInfo(args.row)` and `pivot.getColumnInfo(args.column.id)`, then retrieve source rows through drill-down. Configure these rules for other application menus and callbacks as well; Pivot does not automatically disable custom record commands.

Pivot rows are not DataView groups. Grid State reports an empty DataView grouping while Pivot Mode is active; the source DataView's grouping is available again after returning to source mode. Pivot temporarily suspends the Draggable Grouping drop zone and its controls while active, then restores them with the source grid. Application commands that manipulate DataView groups should also be limited to source mode.

## Restoring application-defined functions

Pivot is not yet integrated with host Grid State or Presets. If an application saves its own Pivot layout, persist a versioned, serializable description and keep functions in application code. JSON cannot preserve field getters and setters, filter predicates, custom aggregators, formatters, or measure functions. In particular, serializing `pivot.getSpec()` directly loses any functions in the spec and its column templates.

For example, an application can save a spec with a predicate ID and reattach the corresponding functions when it creates the Pivot resource:

```ts
import { SlickPivot, type PivotAggregator, type PivotField, type PivotSpec } from '@slickgrid-universal/pivot-plugin';

interface Sale { region: string; cents: number }
interface SavedLayout { version: 1; predicateId: string; spec: Partial<PivotSpec> }

// Store only serializable spec properties and application-defined IDs.
const savedJson = JSON.stringify({
  version: 1,
  predicateId: 'positive',
  spec: {
    rows: ['region'],
    columns: [],
    values: [{ field: 'amount', aggregator: 'sum' }, { field: 'amount', aggregator: 'sumSquares' }],
  },
});

const fields: PivotField<Sale>[] = [
  { id: 'region', field: 'region' },
  { id: 'amount', type: 'number', getter: (row) => row.cents / 100, setter: (row, value) => { row.cents = Math.round(value * 100); } },
];
const aggregators: Record<string, PivotAggregator> = {
  sumSquares: { id: 'sumSquares', label: 'Sum of squares', init: () => 0, accumulate: (sum, value) => sum + value * value, result: (sum) => sum },
};
const predicates: Record<string, (value: number, row: Sale) => boolean> = {
  positive: (value) => value > 0,
};

const saved = JSON.parse(savedJson) as SavedLayout;
const predicate = predicates[saved.predicateId];
if (saved.version !== 1 || !predicate) throw new Error('Unsupported Pivot layout');

const pivot = new SlickPivot({
  pivotMode: false,
  enableWriteBack: true,
  fields,
  aggregators,
  spec: { ...saved.spec, filters: [...(saved.spec.filters ?? []), { field: 'amount', predicate }] },
});
// Register pivot in externalResources, create the grid with its source data,
// then call await pivot.setPivotMode(true) after the grid is ready.
```

In a real application, validate the saved schema and its field, aggregator, and predicate IDs, and migrate old versions before restoring. Reattach all configured functions from trusted application registries; never evaluate saved function text. For an existing resource, register aggregators with `setOptions`, then restore fields and spec with `load`. `load` resets expansion and generated-column widths and visibility. When using host `gridOptions.pivotOptions`, remember that its values and field list take precedence over constructor options.

For a provider, `createRequest()` omits functions from the request; implement their equivalents on the provider side. A custom aggregator needs an allocation method for write-back, except with the `fill` method when its result type is `same`. Built-in `sum` can use the field's setter, as in the example.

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
