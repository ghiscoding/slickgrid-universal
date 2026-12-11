import { describe, expect, it } from 'vitest';

import { SortDirectionNumber } from '../../enums/index.js';
import type { Column, GridOption } from '../../interfaces/index.js';
import { stringSortComparer } from '../stringSortComparer.js';

describe('the String SortComparer', () => {
  it('treats accent-equivalent values as equal in both directions', () => {
    const options = { ignoreAccentOnStringFilterAndSort: true };
    expect(stringSortComparer('é', 'e', 1, undefined, options)).toBe(0);
    expect(stringSortComparer('e', 'é', 1, undefined, options)).toBe(0);
  });

  it('should return original unsorted array when no direction is provided', () => {
    const direction = null as any;
    const inputArray = ['amazon', 'zebra', 'amazon', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction));
    expect(inputArray).toEqual(['amazon', 'zebra', 'amazon', 'John', 'Abe', 'abc']);
  });

  it('should return original unsorted array when neutral (0) direction is provided', () => {
    const direction = SortDirectionNumber.neutral;
    const inputArray = ['amazon', 'zebra', 'amazon', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction));
    expect(inputArray).toEqual(['amazon', 'zebra', 'amazon', 'John', 'Abe', 'abc']);
  });

  it('should return an array of strings sorted ascending with strings starting with uppercase showing first because of ASCII index', () => {
    const direction = SortDirectionNumber.asc;
    const inputArray = ['amazon', 'zebra', 'amazon', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction));
    expect(inputArray).toEqual(['Abe', 'John', 'abc', 'amazon', 'amazon', 'zebra']);
  });

  it('should return an array of strings sorted descending with strings starting with uppercase showing first because of ASCII index', () => {
    const direction = SortDirectionNumber.desc;
    const inputArray = ['amazon', 'zebra', 'amazon', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction));
    expect(inputArray).toEqual(['zebra', 'amazon', 'amazon', 'abc', 'John', 'Abe']);
  });

  it('should return an array of different type of characters sorted ascending with the sequence of null values, then empty string and finally latin characters', () => {
    const direction = SortDirectionNumber.asc;
    const inputArray = ['amazon', null, 'zebra', null, '', '@at', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction));
    expect(inputArray).toEqual([null, null, '', '@at', 'Abe', 'John', 'abc', 'amazon', 'zebra']);
  });

  it('should return an array of different type of characters sorted descending with the latin characters, then empty string and finally null values', () => {
    const direction = SortDirectionNumber.desc;
    const inputArray = ['amazon', null, 'zebra', '', null, '@at', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction));
    expect(inputArray).toEqual(['zebra', 'amazon', 'abc', 'John', 'Abe', '@at', '', null, null]);
  });

  it('should return a sorted ascending array and move the undefined values to the end of the array when "valueCouldBeUndefined" is set in the column definition', () => {
    // from MDN specification quote: All undefined elements are sorted to the end of the array.
    const columnDef = { id: 'name', field: 'name', valueCouldBeUndefined: true } as Column;
    const direction = SortDirectionNumber.asc;
    const inputArray = ['amazon', undefined, 'zebra', undefined, '', '@at', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction, columnDef));
    expect(inputArray).toEqual(['', '@at', 'Abe', 'John', 'abc', 'amazon', 'zebra', undefined, undefined]);
  });

  it('should return a sorted descending array and move the undefined values to the end of the array when "valueCouldBeUndefined" is set in the column definition', () => {
    // from MDN specification quote: All undefined elements are sorted to the end of the array.
    const columnDef = { id: 'name', field: 'name', valueCouldBeUndefined: true } as Column;
    const direction = SortDirectionNumber.desc;
    const inputArray = ['amazon', undefined, 'zebra', undefined, '', '@at', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction, columnDef));
    expect(inputArray).toEqual(['zebra', 'amazon', 'abc', 'John', 'Abe', '@at', '', undefined, undefined]);
  });

  it('should return a sorted ascending array and move the undefined values to the end of the array when "cellValueCouldBeUndefined" is set in the grid options', () => {
    // from MDN specification quote: All undefined elements are sorted to the end of the array.
    const columnDef = { id: 'name', field: 'name' } as Column;
    const direction = SortDirectionNumber.asc;
    const inputArray = ['amazon', undefined, 'zebra', undefined, '', '@at', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction, columnDef, { cellValueCouldBeUndefined: true } as GridOption));
    expect(inputArray).toEqual(['', '@at', 'Abe', 'John', 'abc', 'amazon', 'zebra', undefined, undefined]);
  });

  it('should return a sorted descending array and move the undefined values to the end of the array when "cellValueCouldBeUndefined" is set in the grid options', () => {
    // from MDN specification quote: All undefined elements are sorted to the end of the array.
    const columnDef = { id: 'name', field: 'name' } as Column;
    const direction = SortDirectionNumber.desc;
    const inputArray = ['amazon', undefined, 'zebra', undefined, '', '@at', 'John', 'Abe', 'abc'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction, columnDef, { cellValueCouldBeUndefined: true } as GridOption));
    expect(inputArray).toEqual(['zebra', 'amazon', 'abc', 'John', 'Abe', '@at', '', undefined, undefined]);
  });

  it('should return a sorted ascending array ignore any accent when "ignoreAccentOnStringFilterAndSort" is set in the grid options', () => {
    // from MDN specification quote: All undefined elements are sorted to the end of the array.
    const columnDef = { id: 'name', field: 'name' } as Column;
    const direction = SortDirectionNumber.asc;
    const inputArray = ['Jose Silva', 'José', 'amazon', 'zebra', 'Chêvre', '', '@at', 'John', 'Abe', 'abc', 'Ângelo'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction, columnDef, { ignoreAccentOnStringFilterAndSort: true } as GridOption));
    expect(inputArray).toEqual(['', '@at', 'Abe', 'Ângelo', 'Chêvre', 'John', 'José', 'Jose Silva', 'abc', 'amazon', 'zebra']);
  });

  it('should return a sorted descending array ignore any accent when "ignoreAccentOnStringFilterAndSort" is set in the grid options', () => {
    // from MDN specification quote: All undefined elements are sorted to the end of the array.
    const columnDef = { id: 'name', field: 'name' } as Column;
    const direction = SortDirectionNumber.desc;
    const inputArray = ['Jose Silva', 'José', 'amazon', 'zebra', 'Chêvre', '', '@at', 'John', 'Abe', 'abc', 'Ângelo'];
    inputArray.sort((value1, value2) => stringSortComparer(value1, value2, direction, columnDef, { ignoreAccentOnStringFilterAndSort: true } as GridOption));
    expect(inputArray).toEqual(['zebra', 'amazon', 'abc', 'Jose Silva', 'José', 'John', 'Chêvre', 'Ângelo', 'Abe', '@at', '']);
  });
});
