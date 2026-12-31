import { isNumber } from '@slickgrid-universal/utils';

import type { Aggregator } from './../interfaces/aggregator.interface.js';
import type { GroupTotals } from './../interfaces/grouping.interface.js';
import { BaseAggregatorClass } from './baseAggregatorClass.js';

export class MinAggregator extends BaseAggregatorClass implements Aggregator {
  private _min: number | null = null;

  constructor(field: number | string) {
    super(field);
    this._type = 'min' as const;
  }

  init(item?: any, isTreeAggregator = false): void {
    this._min = null;
    this._isInitialized = true;

    // when dealing with Tree Data structure, we also need to clear any parent totals
    this._isTreeAggregator = isTreeAggregator;
    if (isTreeAggregator) {
      if (!item.__treeTotals) {
        item.__treeTotals = Object.create(null);
      }
      if (item.__treeTotals[this._type] === undefined) {
        item.__treeTotals[this._type] = Object.create(null);
      }
      item.__treeTotals[this._type][this._field] = null;
    }
  }

  accumulate(item: any, isTreeParent = false): void {
    const val = item?.hasOwnProperty(this._field) ? item[this._field] : null;

    // when dealing with Tree Data structure, we need keep only the new min (without doing any addition)
    if (!this._isTreeAggregator) {
      // not a Tree structure, we'll do a regular minimation
      this.keepMinValueWhenFound(val);
    } else {
      if (isTreeParent) {
        if (!item.__treeTotals) {
          item.__treeTotals = Object.create(null);
        }
        this.addGroupTotalPropertiesWhenNotExist(item.__treeTotals);
        const parentMin =
          item.__treeTotals[this._type][this._field] !== null ? parseFloat(item.__treeTotals[this._type][this._field]) : null;
        if (parentMin !== null && isNumber(parentMin) && (this._min === null || parentMin < this._min)) {
          this._min = parentMin;
        }
      } else if (this.isNumericValue(val)) {
        this.keepMinValueWhenFound(val);
      }
    }
  }

  storeResult(groupTotals: GroupTotals): void {
    let min = this._min;
    this.addGroupTotalPropertiesWhenNotExist(groupTotals);

    // when dealing with Tree Data, we also need to take the parent's total and add it to the final min
    if (this._isTreeAggregator && min !== null) {
      const parentMin = groupTotals[this._type][this._field] as number;
      if (isNumber(parentMin) && parentMin < min) {
        min = parentMin;
      }
    }
    groupTotals[this._type][this._field] = min;
  }

  protected addGroupTotalPropertiesWhenNotExist(groupTotals: any): void {
    if (groupTotals[this._type] === undefined) {
      groupTotals[this._type] = Object.create(null);
    }
  }

  protected keepMinValueWhenFound(val: any): void {
    if (this.isNumericValue(val)) {
      if (this._min === null || val < this._min) {
        this._min = parseFloat(val as any);
      }
    }
  }
}
