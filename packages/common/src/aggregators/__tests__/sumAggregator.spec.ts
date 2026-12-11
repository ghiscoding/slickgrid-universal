import { beforeEach, describe, expect, it } from 'vitest';

import type { GroupTotals } from '../../interfaces/grouping.interface.js';
import { SumAggregator } from '../sumAggregator.js';

describe('sumAggregator', () => {
  let aggregator: SumAggregator;
  let dataset: any[] = [];

  describe('Regular Group Aggregator', () => {
    beforeEach(() => {
      dataset = [
        { id: 0, title: 'Task 0', duration: '58', percentComplete: 55 },
        { id: 1, title: 'Task 1', duration: '14', percentComplete: 87 },
        { id: 2, title: 'Task 2', duration: '', percentComplete: 60 },
        { id: 3, title: 'Task 3', duration: '87', percentComplete: -2 },
        { id: 4, title: 'Task 4', duration: null, percentComplete: 15 },
      ];
    });

    it('should return null when the field provided does not exist', () => {
      // arrange
      const fieldName = 'invalid';
      const groupTotals: GroupTotals = {};
      aggregator = new SumAggregator(fieldName);
      aggregator.init();

      // act
      dataset.forEach((row) => aggregator.accumulate(row));
      aggregator.storeResult(groupTotals);

      // assert
      expect(aggregator.isInitialized).toBeTruthy();
      expect(aggregator.field).toBe(fieldName);
      expect(aggregator.type).toBe('sum');
      expect(groupTotals['sum'][fieldName]).toBe(0);
    });

    it('should return the sum value when the chosen field from the dataset contains only numbers', () => {
      const fieldName = 'percentComplete';
      const groupTotals: GroupTotals = { sum: {} };
      aggregator = new SumAggregator(fieldName);
      aggregator.init();

      dataset.forEach((row) => aggregator.accumulate(row));
      aggregator.storeResult(groupTotals);

      const total = 55 + 87 + 60 + -2 + 15;
      expect(groupTotals.sum[fieldName]).toBe(total);
    });

    it('should return the sum valid number when dataset contains numbers provided as string and other and invalid char', () => {
      const fieldName = 'duration';
      const groupTotals: GroupTotals = { sum: {} };
      aggregator = new SumAggregator(fieldName);
      aggregator.init();

      dataset.forEach((row) => aggregator.accumulate(row));
      aggregator.storeResult(groupTotals);

      const total = 58 + 14 + 87;
      expect(groupTotals.sum[fieldName]).toBe(total);
    });

    it('should safely store a field name that matches an Object prototype property', () => {
      delete (Object.prototype as any).polluted;
      const fieldName = '__proto__';
      const groupTotals: GroupTotals = {};
      const item = JSON.parse('{"__proto__":5}');
      aggregator = new SumAggregator(fieldName);
      aggregator.init();
      aggregator.accumulate(item);
      aggregator.storeResult(groupTotals);

      expect(Object.prototype.hasOwnProperty.call(groupTotals.sum, fieldName)).toBe(true);
      expect(groupTotals.sum[fieldName]).toBe(5);
      expect((Object.prototype as any).polluted).toBeUndefined();
    });
  });

  describe('Tree Aggregator', () => {
    beforeEach(() => {
      dataset = [
        { id: 0, title: 'Task 0', duration: '58', percentComplete: 55, __treeLevel: 0 },
        { id: 1, title: 'Task 1', duration: '14', percentComplete: 87, __treeLevel: 1 },
        { id: 2, title: 'Task 2', duration: '', percentComplete: 60, __treeLevel: 2 },
        { id: 3, title: 'Task 3', duration: '897', percentComplete: -2, __treeLevel: 0 },
        { id: 4, title: 'Task 4', duration: null, percentComplete: 15, __treeLevel: 0 },
      ];
    });

    it('should return the tree data sum value when accumulating an child item', () => {
      const fieldName = 'percentComplete';
      aggregator = new SumAggregator(fieldName);
      aggregator.init({}, true);

      // accumulate child to current groupTotals
      const groupTotals: GroupTotals = { sum: { percentComplete: 200 }, count: { percentComplete: 4 } };
      aggregator.accumulate(dataset[4]);
      aggregator.storeResult(groupTotals);

      expect(aggregator.field).toBe(fieldName);
      expect(aggregator.type).toBe('sum');
      expect(groupTotals.count[fieldName]).toBe(5);
      expect(groupTotals.sum[fieldName]).toBe(215); // 200 + last item 15 => 215
    });

    it('should return the current sum on the parent item that was accumulated so far', () => {
      const fieldName = 'percentComplete';
      aggregator = new SumAggregator(fieldName);
      aggregator.init({}, true);

      // will not accumulate since it's a parent item
      const groupTotals: GroupTotals = { sum: { percentComplete: 200 }, count: { percentComplete: 4 } };
      aggregator.accumulate(dataset[4], true);
      aggregator.storeResult(groupTotals);

      expect(aggregator.field).toBe(fieldName);
      expect(aggregator.type).toBe('sum');
      expect(groupTotals.count[fieldName]).toBe(4);
      expect(groupTotals.sum[fieldName]).toBe(200);
    });
  });
});
