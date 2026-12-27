import { describe, expect, it, vi } from 'vitest';

import { getNativePivotOptions } from '../excelNativePivot.js';
import type { PivotField, PivotNumberFormat, PivotSpec } from '../pivot.models.js';
import { SlickPivot } from '../slickPivot.js';

const fields: PivotField[] = [
  { id: 'region' },
  { id: 'country' },
  { id: 'channel' },
  { id: 'orderDate', type: 'date' },
  { id: 'amount', type: 'number' },
  { id: 'flag' },
  { id: 'extra' },
];
const rows = [
  { region: 'West', country: 'USA', channel: 'Web', orderDate: new Date(2024, 0, 15), amount: 100, flag: true, extra: { a: 1 } },
  { region: 'East', country: 'Japan', channel: 'Store', orderDate: new Date(2025, 1, 12), amount: 70, flag: false, extra: new Date(NaN) },
  { region: 'West', country: 'Canada', channel: 'Store', orderDate: new Date(2024, 1, 15), amount: 50, flag: true, extra: undefined },
];

function create(spec: Partial<PivotSpec> = {}, options: Record<string, unknown> = {}, data: unknown[] = rows, pivotFields = fields) {
  return new SlickPivot({
    fields: pivotFields,
    source: data,
    spec: { rows: ['region'], values: [{ field: 'amount', aggregator: 'sum' }], ...spec },
    ...options,
  });
}

async function optionsOf(pivot: SlickPivot) {
  const native = await getNativePivotOptions(pivot);
  if ('reason' in native) {
    throw new Error(native.reason);
  }
  return native.options;
}

async function reasonOf(pivot: SlickPivot) {
  const native = await getNativePivotOptions(pivot);
  return 'reason' in native ? native.reason : undefined;
}

describe('getNativePivotOptions', () => {
  it('uses a separate source column for a getter based on another exported field', async () => {
    const pivot = create(
      {
        values: [
          { field: 'amount', aggregator: 'sum' },
          { field: 'dollars', aggregator: 'sum' },
        ],
      },
      {},
      rows,
      [...fields, { id: 'dollars', field: 'amount', label: 'Dollars', getter: (row) => row.amount / 100 }]
    );
    vi.spyOn(pivot, 'getSourceColumns').mockReturnValue([{ id: 'amount', field: 'amount', name: 'Cents' }]);

    const options = await optionsOf(pivot);
    expect(options.values.map((value) => value.field)).toEqual(['Cents', 'Dollars']);
    expect(options.source).toEqual({
      columns: ['Cents', 'region', 'Dollars'],
      rows: [
        [100, 'West', 1],
        [70, 'East', 0.7],
        [50, 'West', 0.5],
      ],
    });
  });

  it('maps the layout of the Pivot to the options of the Excel PivotTable', async () => {
    const pivot = create(
      {
        rows: ['region', 'country'],
        columns: ['orderDate.year', 'orderDate.month'],
        filters: [{ field: 'channel' }, { field: 'channel' }, { field: 'region', include: ['West'] }, { field: 'orderDate.year', include: [2024] }],
        values: [
          { field: 'amount', aggregator: 'sum', label: 'Total', numberFormat: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } },
          { field: 'amount', aggregator: 'avg' },
          { field: 'amount', aggregator: 'count' },
          { field: 'amount', aggregator: 'countNumbers' },
          { field: 'amount', aggregator: 'min' },
          { field: 'amount', aggregator: 'max' },
          { field: 'flag', aggregator: 'count', hidden: true },
        ],
        layout: 'outline',
        subtotals: 'bottom',
        grandTotals: { rows: false, columns: true },
        sort: [
          { field: 'country', direction: 'desc' },
          { field: 'region', direction: 'source' },
        ],
      },
      { locale: 'en-US', blankLabel: '(none)' }
    );

    const options = await optionsOf(pivot);
    expect(options).toEqual({
      source: {
        columns: ['region', 'country', 'orderDate', 'amount', 'channel'],
        rows: [
          ['West', 'USA', new Date(2024, 0, 15), 100, 'Web'],
          ['West', 'Canada', new Date(2024, 1, 15), 50, 'Store'],
        ],
      },
      sourceSheetName: 'Source Data',
      rowFields: [{ field: 'region' }, { field: 'country', sort: 'descending' }],
      columnFields: [{ field: 'orderDate', sort: 'ascending', groupBy: ['years', 'months'] }],
      filterFields: ['channel'],
      values: [
        { field: 'amount', aggregator: 'sum', caption: 'Total', numberFormat: '"$"#,##0' },
        { field: 'amount', aggregator: 'average', caption: 'Average of amount' },
        { field: 'amount', aggregator: 'count', caption: 'Count of amount' },
        { field: 'amount', aggregator: 'countNums', caption: 'Count Numbers of amount' },
        { field: 'amount', aggregator: 'min', caption: 'Min of amount' },
        { field: 'amount', aggregator: 'max', caption: 'Max of amount' },
      ],
      valuesAxis: 'columns',
      layout: 'outline',
      subtotals: 'bottom',
      grandTotals: { rows: false, columns: true },
      blankLabel: '(none)',
    });
  });

  it('keeps the grid columns first, in their order, and converts their cells', async () => {
    const pivot = create();
    const amountName = document.createElement('span');
    amountName.textContent = 'Amount';
    vi.spyOn(pivot, 'getSourceColumns').mockReturnValue([
      { id: 'flag', field: 'flag', name: 'Flag' },
      { id: 'amount', field: 'amount', name: amountName },
      { id: 'hidden', field: 'hidden', name: 'Hidden', hidden: true },
      { id: 'nofield', name: 'No field' },
      { id: 'extra', field: 'extra' },
      { id: 'region', field: 'region', name: 'Region' },
    ] as any);

    const { source } = await optionsOf(pivot);
    expect('columns' in source && source.columns).toEqual(['Flag', 'Amount', 'extra', 'Region']);
    // objects are shown as text, invalid dates and missing values are blank
    expect('rows' in source && source.rows).toEqual([
      [true, 100, '[object Object]', 'West'],
      [false, 70, null, 'East'],
      [true, 50, null, 'West'],
    ]);
  });

  it('puts the values on the rows when they are a row field', async () => {
    const pivot = create({
      rows: ['region', '$values'],
      values: [
        { field: 'amount', aggregator: 'sum' },
        { field: 'amount', aggregator: 'avg' },
      ],
    });

    expect(await optionsOf(pivot)).toEqual(expect.objectContaining({ valuesAxis: 'rows', rowFields: [{ field: 'region', sort: 'ascending' }] }));
  });

  it.each([
    ['percentOfGrandTotal', 'percentOfTotal'],
    ['percentOfColumnTotal', 'percentOfColumn'],
    ['percentOfRowTotal', 'percentOfRow'],
  ] as const)('maps the "%s" calculation to its Excel one with a percentage format', async (showAs, showDataAs) => {
    const pivot = create({ values: [{ field: 'amount', aggregator: 'sum', showAs }] }, { locale: 'en-US' });

    expect((await optionsOf(pivot)).values[0]).toEqual({
      field: 'amount',
      aggregator: 'sum',
      caption: 'Sum of amount',
      numberFormat: '0.00%',
      showDataAs,
    });
  });

  describe('unsupported layouts', () => {
    it.each<[string, () => SlickPivot, string]>([
      ['a provider', () => create({}, { provider: { execute: vi.fn() } }), 'its data comes from a provider'],
      ['no result', () => new SlickPivot({ spec: { rows: ['region'] } }), 'its result is not complete'],
      ['a truncated result', () => create({ columns: ['country'] }, { spec: undefined }), 'its result is not complete'],
      ['measures', () => create({ measures: [{ id: 'm', label: 'M', compute: () => 1 }] }), 'it has calculated measures'],
      ['a top grand total row', () => create({ grandTotals: { rows: 'top' } }), 'its grand totals are not the ones of Excel'],
      ['a start grand total column', () => create({ grandTotals: { columns: 'start' } }), 'its grand totals are not the ones of Excel'],
      ['chosen grand total values', () => create({ grandTotals: { values: ['sum:amount'] } }), 'its grand totals are not the ones of Excel'],
      ['no column subtotals', () => create({ columns: ['channel', 'country'], columnSubtotals: false }), 'it has no column subtotals'],
      ['repeated item labels', () => create({ layout: 'tabular', repeatItemLabels: true }), 'it repeats the item labels'],
      ['no source rows', () => create({}, {}, []), 'there are no source rows'],
      ['a sort by value', () => create({ sort: [{ field: 'region', by: { valueId: 'sum:amount' } }] }), 'it sorts items by a value'],
      [
        'values that are not the innermost field',
        () =>
          create({
            columns: ['$values', 'country'],
            values: [
              { field: 'amount', aggregator: 'sum' },
              { field: 'amount', aggregator: 'avg' },
            ],
          }),
        'its values are not the innermost field',
      ],
      ['a field used twice', () => create({ columns: ['region'] }), 'the field "region" is used twice'],
      ['two groups of a date field', () => create({ rows: ['orderDate.year'], columns: ['orderDate.month'] }), 'the field "orderDate" is used twice'],
      [
        'date levels from the months to the years',
        () => create({ rows: ['orderDate.month', 'orderDate.year'] }),
        'the levels of "orderDate" are not grouped from years to days',
      ],
      [
        'date levels sorted differently',
        () => create({ rows: ['orderDate.year', 'orderDate.month'], sort: [{ field: 'orderDate.year', direction: 'desc' }] }),
        'the levels of "orderDate" are not grouped from years to days',
      ],
      [
        'an aggregator Excel does not have',
        () => create({ values: [{ field: 'amount', aggregator: 'median' }] }),
        'its "median" aggregator is not an Excel one',
      ],
      [
        'a value of the totals only',
        () => create({ values: [{ field: 'amount', aggregator: 'sum', totalsOnly: true }] }),
        'its values are not the ones of Excel',
      ],
      ['a date level as a value', () => create({ values: [{ field: 'orderDate.year', aggregator: 'count' }] }), 'its values are not the ones of Excel'],
      ['no visible value', () => create({ values: [{ field: 'amount', aggregator: 'sum', hidden: true }] }), 'it has no visible values'],
      [
        'a calculation Excel does not have',
        () => create({ values: [{ field: 'amount', aggregator: 'sum', showAs: 'runningTotal' }] }),
        'its "runningTotal" calculation is not an Excel one',
      ],
    ])('rejects %s', async (_name, createPivot, reason) => {
      const pivot = createPivot();
      if (_name === 'a truncated result') {
        await pivot.setSpec({ ...pivot.getSpec(), columns: ['country'], maxColumns: 1 });
      }
      expect(await reasonOf(pivot)).toBe(reason);
    });

    it.each<[string, Partial<PivotField>]>([
      ['a comparer', { comparer: () => 0 }],
      ['an item caption', { itemFormatter: (value) => `${value}!` }],
      ['predefined items', { predefinedValues: ['West', 'North'] }],
    ])('rejects a field with %s', async (_name, override) => {
      const pivot = create({}, {}, rows, [{ id: 'region', ...override }, ...fields.slice(1)]);

      expect(await reasonOf(pivot)).toBe('the items of "region" are customized');
    });

    it('rejects an unknown field', async () => {
      const pivot = create({ rows: ['country'] });
      const engine = pivot.getEngine();
      const getField = engine.getField.bind(engine);
      vi.spyOn(engine, 'getField').mockImplementation((id) => (id === 'country' ? undefined : getField(id)));
      expect(await reasonOf(pivot)).toBe('the field "country" is unknown');

      // the source rows are read without the engine, which needs every field of the spec
      vi.spyOn(pivot, 'getCellSourceRows').mockResolvedValue(rows);
      vi.spyOn(engine, 'getField').mockImplementation((id) => (id === 'amount' ? undefined : getField(id)));
      expect(await reasonOf(pivot)).toBe('the field "amount" is unknown');
    });

    it('rejects source columns with the same caption, ignoring the case', async () => {
      const pivot = create();
      vi.spyOn(pivot, 'getSourceColumns').mockReturnValue([
        { id: 'amount', field: 'amount', name: 'Amount' },
        { id: 'extra', field: 'extra', name: 'amount' },
      ] as any);

      expect(await reasonOf(pivot)).toBe('the captions of its source columns are not unique');
    });
  });

  it('does not hide an unexpected error', async () => {
    const pivot = create();
    vi.spyOn(pivot, 'getCellSourceRows').mockRejectedValue(new Error('boom'));

    await expect(getNativePivotOptions(pivot)).rejects.toThrow('boom');
  });
});

describe('native Excel PivotTable number formats', () => {
  it.each<[string, PivotNumberFormat | undefined, string | undefined]>([
    ['no format', undefined, undefined],
    ['a number with its default digits', {}, '#,##0.00'],
    ['whole numbers', { maximumFractionDigits: 0 }, '#,##0'],
    ['optional digits', { minimumFractionDigits: 1, maximumFractionDigits: 3 }, '#,##0.0##'],
    ['no grouping', { useGrouping: false, maximumFractionDigits: 0 }, '0'],
    ['a percentage', { style: 'percent', maximumFractionDigits: 1 }, '0.0%'],
    ['a dollar', { locale: 'en-US', style: 'currency', currency: 'USD' }, '"$"#,##0.00'],
    ['a currency code', { locale: 'en-US', style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 0 }, '"USD\u00a0"#,##0'],
    ['a currency after the number', { locale: 'de-DE', style: 'currency', currency: 'EUR' }, '#,##0.00"\u00a0€"'],
    ['a compact notation', { notation: 'compact' }, undefined],
    ['a unit', { style: 'unit', unit: 'kilometer' }, undefined],
  ])('converts %s', async (_name, numberFormat, expected) => {
    const pivot = create({ values: [{ field: 'amount', aggregator: 'sum', numberFormat }] });

    expect((await optionsOf(pivot)).values[0].numberFormat).toBe(expected);
  });
});
