import type {
  PivotAggregator,
  PivotAxisField,
  PivotCellValue,
  PivotShowDataAs,
  PivotValueField,
  PivotWorkbookOptions,
} from 'excel-builder-vanilla/pivot';

import type { PivotGrandTotals, PivotNumberFormat } from './pivot.models.js';
import type { SlickPivot } from './slickPivot.js';
import { PIVOT_DATE_LEVELS, PIVOT_VALUES_FIELD, PivotEngine } from './slickPivotEngine.js';

export function getPivotSourceColumns(pivot: SlickPivot) {
  return (pivot.getSourceColumns() ?? []).flatMap((column) => {
    const { field, name } = column;
    return !column.hidden && field ? [{ field, header: typeof name === 'string' ? name : (name?.textContent ?? String(field)) }] : [];
  });
}

export function getPivotSourceRows(pivot: SlickPivot): Promise<any[]> {
  const rootKey = PivotEngine.getNodeKey([]);
  return pivot.getCellSourceRows(rootKey, rootKey);
}

/** The options of a native Excel PivotTable showing what the grid shows, or why that is not possible */
export type NativePivotOptions = { options: PivotWorkbookOptions } | { reason: string };

class UnsupportedPivotError extends Error {}

const AGGREGATORS: Partial<Record<string, PivotAggregator>> = {
  sum: 'sum',
  count: 'count',
  avg: 'average',
  min: 'min',
  max: 'max',
  countNumbers: 'countNums',
};
const SHOW_AS: Partial<Record<string, PivotShowDataAs>> = {
  percentOfGrandTotal: 'percentOfTotal',
  percentOfColumnTotal: 'percentOfColumn',
  percentOfRowTotal: 'percentOfRow',
};
const DATE_GROUPS = { year: 'years', quarter: 'quarters', month: 'months', day: 'days' } as const;

function unsupported(reason: string): never {
  throw new UnsupportedPivotError(reason);
}

/** Excel cells hold text, numbers, booleans and dates, anything else is shown as text */
function toCell(value: unknown): PivotCellValue {
  if (value === null || value === undefined) {
    return null;
  }
  if (Object.prototype.toString.call(value) === '[object Date]') {
    return Number.isNaN((value as Date).getTime()) ? null : (value as Date);
  }
  return typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' ? value : String(value);
}

/**
 * Excel number format code of a value format, or undefined (Excel's General format) for the formats that Excel
 * cannot show the same way, such as compact notation. A number of decimals that varies is shown with its largest.
 */
function toExcelNumberFormat(format: PivotNumberFormat | undefined): string | undefined {
  if (!format) {
    return undefined;
  }
  const { locale, ...options } = format;
  // the options of the default value formatter of the grid
  const formatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 2, ...options });
  const resolved = formatter.resolvedOptions() as Intl.ResolvedNumberFormatOptions & { notation?: string };
  if (resolved.style === 'unit' || (resolved.notation && resolved.notation !== 'standard')) {
    return undefined;
  }
  const min = resolved.minimumFractionDigits ?? 0;
  const max = resolved.maximumFractionDigits ?? 0;
  const decimals = min > 0 ? `.${'0'.repeat(min)}${'#'.repeat(max - min)}` : max > 0 ? `.${'0'.repeat(max)}` : '';
  if (resolved.style === 'percent') {
    return `0${decimals}%`;
  }
  const number = `${resolved.useGrouping ? '#,##0' : '0'}${decimals}`;
  if (resolved.style !== 'currency') {
    return number;
  }
  // the currency symbol goes before or after the number, as the locale does
  const parts = formatter.formatToParts(1);
  const first = parts.findIndex((part) => part.type === 'integer');
  const last = parts.reduce((index, part, i) => (part.type === 'integer' || part.type === 'fraction' ? i : index), -1);
  const literal = (from: number, to: number) => {
    const text = parts
      .slice(from, to)
      .map((part) => part.value)
      .join('');
    return text ? `"${text}"` : '';
  };
  return `${literal(0, first)}${number}${literal(last + 1, parts.length)}`;
}

/**
 * Options that make `createPivotWorkbook()` of `excel-builder-vanilla` build the PivotTable of the current layout:
 * the source sheet holds the source rows left by the pivot filters, in the order and with the captions of the
 * source grid columns, and the fields used by the layout that are not grid columns are added after them.
 * It gives the reason why the layout cannot be a native PivotTable instead (a calculation that Excel does not
 * have, for example), so that the caller can show the layout as it is without it.
 */
export async function getNativePivotOptions(pivot: SlickPivot, loadRows = () => getPivotSourceRows(pivot)): Promise<NativePivotOptions> {
  try {
    return { options: await createNativePivotOptions(pivot, loadRows) };
  } catch (error) {
    if (error instanceof UnsupportedPivotError) {
      return { reason: error.message };
    }
    throw error;
  }
}

async function createNativePivotOptions(pivot: SlickPivot, loadRows: () => Promise<any[]>): Promise<PivotWorkbookOptions> {
  const pivotOptions = pivot.getOptions();
  const engine = pivot.getEngine();
  const spec = pivot.getSpec();
  const result = pivot.getResult();
  const layout = spec.layout ?? 'compact';
  const grandTotals: PivotGrandTotals = spec.grandTotals ?? {};
  if (pivotOptions.provider) {
    unsupported('its data comes from a provider');
  }
  if (!result || result.truncated) {
    unsupported('its result is not complete');
  }
  if (spec.measures?.length) {
    unsupported('it has calculated measures');
  }
  if (grandTotals.rows === 'top' || grandTotals.columns === 'start' || grandTotals.values?.length) {
    unsupported('its grand totals are not the ones of Excel');
  }
  if (spec.columnSubtotals === false && spec.columns.length > 1) {
    unsupported('it has no column subtotals');
  }
  if (spec.repeatItemLabels && layout !== 'compact') {
    unsupported('it repeats the item labels');
  }

  const sourceRows = await loadRows();
  if (!sourceRows.length) {
    unsupported('there are no source rows');
  }

  // the source columns of the grid come first, in their order
  const sourceColumns = getPivotSourceColumns(pivot);
  const headers = sourceColumns.map((column) => column.header);
  const getters = sourceColumns.map((column) => (row: any) => row[column.field]);
  const headerOfField = new Map<string, string>();
  const useField = (fieldId: string): string => {
    if (!headerOfField.has(fieldId)) {
      const field = engine.getField(fieldId) ?? unsupported(`the field "${fieldId}" is unknown`);
      const getter = (row: any) => engine.getFieldValue(fieldId, row);
      const index = field.getter ? -1 : sourceColumns.findIndex((column) => column.field === (field.field ?? field.id));
      if (index >= 0) {
        // Read the same value as the engine, including its date conversion.
        getters[index] = getter;
      } else {
        headers.push(engine.getFieldLabel(fieldId));
        getters.push(getter);
      }
      headerOfField.set(fieldId, headers[index >= 0 ? index : headers.length - 1]);
    }
    return headerOfField.get(fieldId)!;
  };

  const placedFields = new Set<string>();
  const place = (fieldId: string): string => {
    if (placedFields.has(fieldId)) {
      unsupported(`the field "${fieldId}" is used twice`);
    }
    placedFields.add(fieldId);
    return useField(fieldId);
  };
  const getSort = (fieldId: string): PivotAxisField['sort'] => {
    const sort = spec.sort?.find((item) => item.field === fieldId);
    if (sort?.by) {
      unsupported('it sorts items by a value');
    }
    return sort?.direction === 'source' ? undefined : sort?.direction === 'desc' ? 'descending' : 'ascending';
  };
  const getAxis = (ids: string[]): PivotAxisField[] => {
    if (ids.includes(PIVOT_VALUES_FIELD) && ids[ids.length - 1] !== PIVOT_VALUES_FIELD) {
      unsupported('its values are not the innermost field');
    }
    const fieldIds = ids.filter((id) => id !== PIVOT_VALUES_FIELD);
    const axis: PivotAxisField[] = [];
    for (let i = 0; i < fieldIds.length; i++) {
      const field = engine.getField(fieldIds[i]) ?? unsupported(`the field "${fieldIds[i]}" is unknown`);
      // the levels of a date hierarchy have the item captions and order of their date field
      const itemsField = field.dateLevel ? engine.getField(field.dateLevel.field)! : field;
      if (itemsField.comparer || itemsField.predefinedValues?.length || (!field.dateLevel && itemsField.itemFormatter)) {
        unsupported(`the items of "${itemsField.id}" are customized`);
      }
      if (!field.dateLevel) {
        axis.push({ field: place(field.id), sort: getSort(field.id) });
        continue;
      }
      // the consecutive levels of a date hierarchy are the groups of one date field of Excel
      const dateField = field.dateLevel.field;
      const levels = [field];
      while (i + 1 < fieldIds.length && engine.getField(fieldIds[i + 1])?.dateLevel?.field === dateField) {
        levels.push(engine.getField(fieldIds[++i])!);
      }
      const order = levels.map((level) => PIVOT_DATE_LEVELS.indexOf(level.dateLevel!.level));
      const sorts = new Set(levels.map((level) => getSort(level.id)));
      if (order.some((position, index) => index > 0 && position <= order[index - 1]) || sorts.size > 1) {
        unsupported(`the levels of "${dateField}" are not grouped from years to days`);
      }
      axis.push({
        field: place(dateField),
        sort: [...sorts][0],
        groupBy: levels.map((level) => DATE_GROUPS[level.dateLevel!.level]),
      });
    }
    return axis;
  };
  const rowFields = getAxis(spec.rows);
  const columnFields = getAxis(spec.columns);

  const visibleValues = spec.values.filter((value) => !value.hidden);
  if (!visibleValues.length) {
    unsupported('it has no visible values');
  }
  const values = visibleValues.map((value): PivotValueField => {
    const aggregator = AGGREGATORS[value.aggregator] ?? unsupported(`its "${value.aggregator}" aggregator is not an Excel one`);
    if (value.totalsOnly || engine.getField(value.field)?.dateLevel) {
      unsupported('its values are not the ones of Excel');
    }
    const index = result!.values.findIndex((resultValue) => resultValue.id === value.id);
    const showAs = result!.values[index]?.showAs;
    const nativeValue: PivotValueField = { field: useField(value.field), aggregator, caption: engine.getValueLabel(value) };
    const numberFormat = toExcelNumberFormat(pivot.getNumberFormat(index));
    if (numberFormat) {
      nativeValue.numberFormat = numberFormat;
    }
    if (showAs) {
      nativeValue.showDataAs = SHOW_AS[showAs.type] ?? unsupported(`its "${showAs.type}" calculation is not an Excel one`);
    }
    return nativeValue;
  });

  // the source rows are already filtered, a filter field of Excel lets the user see the other fields
  const filterFields: string[] = [];
  for (const filter of spec.filters ?? []) {
    if (!placedFields.has(filter.field) && !engine.getField(filter.field)?.dateLevel) {
      filterFields.push(place(filter.field));
    }
  }

  if (new Set(headers.map((header) => header.toLowerCase())).size !== headers.length) {
    unsupported('the captions of its source columns are not unique');
  }
  const nativeOptions: PivotWorkbookOptions = {
    source: { columns: headers, rows: sourceRows.map((row) => getters.map((getter) => toCell(getter(row)))) },
    sourceSheetName: 'Source Data',
    rowFields,
    columnFields,
    values,
    valuesAxis: spec.rows.includes(PIVOT_VALUES_FIELD) ? 'rows' : 'columns',
    layout,
    subtotals: spec.subtotals ?? 'top',
    grandTotals: { rows: grandTotals.rows !== false, columns: grandTotals.columns !== false },
    blankLabel: pivotOptions.blankLabel,
  };
  if (filterFields.length) {
    nativeOptions.filterFields = filterFields;
  }
  return nativeOptions;
}
