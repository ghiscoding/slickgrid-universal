import { describe, expect, it } from 'vitest';

import type { PivotAggregator, PivotField, PivotSpec } from '../pivot.models.js';
import { SlickPivot } from '../slickPivot.js';

describe('restoring Pivot functions from application registries', () => {
  it('restores a predicate, custom aggregator, getter and setter from a serialized layout', async () => {
    interface Sale {
      region: string;
      cents: number;
    }
    interface SavedLayout {
      version: 1;
      predicateId: string;
      spec: Partial<PivotSpec>;
    }
    const savedJson = JSON.stringify({
      version: 1,
      predicateId: 'positive',
      spec: {
        rows: ['region'],
        columns: [],
        values: [
          { field: 'amount', aggregator: 'sum' },
          { field: 'amount', aggregator: 'sumSquares' },
        ],
      },
    });
    const fields: PivotField<Sale>[] = [
      { id: 'region', field: 'region' },
      { id: 'amount', type: 'number', getter: (row) => row.cents / 100, setter: (row, value) => (row.cents = Math.round(value * 100)) },
    ];
    const aggregators: Record<string, PivotAggregator> = {
      sumSquares: { id: 'sumSquares', label: 'Sum of squares', init: () => 0, accumulate: (sum, value) => sum + value * value, result: (sum) => sum },
    };
    const predicates: Record<string, (value: number, row: Sale) => boolean> = { positive: (value) => value > 0 };
    const saved = JSON.parse(savedJson) as SavedLayout;
    const predicate = predicates[saved.predicateId];
    expect(saved.version).toBe(1);
    expect(predicate).toBeDefined();
    const source: Sale[] = [
      { region: 'East', cents: 500 },
      { region: 'West', cents: -200 },
    ];
    const pivot = new SlickPivot({
      pivotMode: false,
      enableWriteBack: true,
      source,
      fields,
      aggregators,
      spec: { ...saved.spec, filters: [...(saved.spec.filters ?? []), { field: 'amount', predicate }] },
    });
    try {
      expect(pivot.getResult()).toEqual(expect.objectContaining({ sourceRowCount: 2, filteredRowCount: 1 }));
      expect(pivot.getResult()!.cells['[]']['[]']).toEqual([5, 25]);
      await expect(pivot.setCellValue({ rowKey: '[]', columnKey: '[]', valueId: 'sum:amount' }, 8)).resolves.toBe(true);
      expect(source.map((row) => row.cents)).toEqual([800, -200]);
      expect(pivot.getResult()!.cells['[]']['[]']).toEqual([8, 64]);
    } finally {
      pivot.dispose();
    }
  });
});
