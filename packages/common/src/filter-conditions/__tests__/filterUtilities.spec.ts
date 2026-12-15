import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';

import { Filters } from '../../filters/filters.index.js';
import { initializeFilterCollection } from '../../filters/filterUtilities.js';
import type { Column } from '../../interfaces/column.interface.js';
import { compareObjects, testFilterCondition } from '../filterUtilities.js';

describe('filterUtilities', () => {
  describe('compareObjects method', () => {
    const obj1 = { id: 1, firstName: 'John', lastName: 'Doe', age: 26 };
    const obj2 = { id: 1, firstName: 'John', lastName: 'Doe', age: 26 };
    const obj3 = { id: 3, firstName: 'Bob', lastName: 'Smith' };
    const obj4 = { id: 1, firstName: 'John', lastName: 'Doe' };

    it('should return True when comparing 2 objects that are identical', () => {
      const output = compareObjects(obj1, obj2);
      expect(output).toBeTruthy();
    });

    it('should return True when comparing 2 objects by their "id" even if some of their properties are not identical', () => {
      const output = compareObjects(obj1, obj4, 'id');
      expect(output).toBeTruthy();
    });

    it('should return False when comparing 2 objects that have different property values', () => {
      const output = compareObjects(obj1, obj4);
      expect(output).toBeFalsy();
    });

    it('should return False when comparing 2 objects that have different amount of properties', () => {
      const output = compareObjects(obj1, obj3);
      expect(output).toBeFalsy();
    });

    it('should return False when first input is actually not an object', () => {
      const output = compareObjects('John', obj3, 'id');
      expect(output).toBeFalsy();
    });

    it('should return False when both objects have different properties count', () => {
      const output = compareObjects(obj1, obj4);
      expect(output).toBeFalsy();
    });
  });

  describe('initializeFilterCollection method', () => {
    const initializeAsyncCollection = (columnDef: Column, render: (collection: any[]) => void, rxjs: any) =>
      initializeFilterCollection({
        getColumnFilter: () => columnDef.filter!,
        columnDef,
        collection: [] as any[],
        render,
        watch: vi.fn(),
        rxjs,
        subscriptions: [],
        isActive: () => true,
      });

    it('should get collection found in inner object property when "collectionInsideObjectProperty" is enabled and replace collection prop', async () => {
      const collection = [
        { value: 'other', description: 'other' },
        { value: 'male', description: 'male' },
        { value: 'female', description: 'female' },
      ];
      const mockColumn: Column = {
        id: 'gender',
        field: 'gender',
        filterable: true,
        filter: {
          collectionAsync: of({ deep: { myCollection: collection } }),
          collectionOptions: { collectionInsideObjectProperty: 'deep.myCollection' },
          customStructure: { value: 'value', label: 'description' },
          model: Filters.multipleSelect,
        },
      };
      const mockCallback = vi.fn();
      await initializeAsyncCollection(mockColumn, mockCallback, {
        isObservable: () => true,
        firstValueFrom: () => Promise.resolve({ deep: { myCollection: collection } }),
        createSubject: () => {
          const subscribers: Array<(...args: any[]) => void> = [];
          return {
            subscribe: (cb: (...args: any[]) => void) => {
              subscribers.push(cb);
              return {
                unsubscribe: () => {
                  const idx = subscribers.indexOf(cb);
                  if (idx >= 0) {
                    subscribers.splice(idx, 1);
                  }
                },
              };
            },
            next: (val: any) => subscribers.slice().forEach((cb) => cb(val)),
          } as any;
        },
      });

      expect(mockColumn.filter?.collection).toEqual(collection);
      expect(mockCallback).toHaveBeenCalledWith(collection);
    });

    it('should throw when collection is not a valid array', async () => {
      const initialCollection = [
        { value: 'other', description: 'other' },
        { value: 'male', description: 'male' },
      ];
      const mockColumn = {
        id: 'gender',
        field: 'gender',
        filterable: true,
        filter: {
          collectionAsync: of(initialCollection),
          collectionOptions: { collectionInsideObjectProperty: 'deep.myCollection' },
          customStructure: { value: 'value', label: 'description' },
          model: Filters.multipleSelect,
        },
      };

      const mockCallback = vi.fn();
      const rxjsMock = {
        isObservable: () => true,
        firstValueFrom: () => Promise.resolve(initialCollection),
        createSubject: () => {
          const subscribers: Array<(...args: any[]) => void> = [];
          return {
            subscribe: (cb: (...args: any[]) => void) => {
              subscribers.push(cb);
              return {
                unsubscribe: () => {
                  const idx = subscribers.indexOf(cb);
                  if (idx >= 0) {
                    subscribers.splice(idx, 1);
                  }
                },
              };
            },
            next: (val: any) => subscribers.slice().forEach((cb) => cb(val)),
          } as any;
        },
      } as any;

      // create subject by awaiting the initial collection
      await initializeAsyncCollection(mockColumn, mockCallback, rxjsMock);

      // now simulate an async emission with an invalid collection inside the object property
      const invalidPayload = { deep: { myCollection: null } };

      expect(() => (mockColumn.filter as any).collectionAsync.next(invalidPayload)).toThrow(
        'Something went wrong while trying to pull the collection from the "collectionAsync" call in the Filter, the collection is not a valid array.'
      );
    });

    it('should throw when collection is not a valid array and "collectionInsideObjectProperty" is not enabled', async () => {
      const initialCollection = [
        { value: 'one', description: 'one' },
        { value: 'two', description: 'two' },
      ];
      const mockColumn: Column = {
        id: 'gender',
        field: 'gender',
        filterable: true,
        filter: {
          collectionAsync: of(initialCollection),
          collectionOptions: { collectionInsideObjectProperty: null as any },
          customStructure: { value: 'value', label: 'description' },
          model: Filters.multipleSelect,
        },
      };

      const mockCallback = vi.fn();
      const rxjsMock = {
        isObservable: () => true,
        firstValueFrom: () => Promise.resolve(initialCollection),
        createSubject: () => {
          const subscribers: Array<(...args: any[]) => void> = [];
          return {
            subscribe: (cb: (...args: any[]) => void) => {
              subscribers.push(cb);
              return {
                unsubscribe: () => {
                  const idx = subscribers.indexOf(cb);
                  if (idx >= 0) {
                    subscribers.splice(idx, 1);
                  }
                },
              };
            },
            next: (val: any) => subscribers.slice().forEach((cb) => cb(val)),
          } as any;
        },
      } as any;

      // create subject by awaiting the initial collection
      await initializeAsyncCollection(mockColumn, mockCallback, rxjsMock);

      // now simulate an async emission with an invalid collection (null)
      expect(() => (mockColumn.filter as any).collectionAsync.next(null)).toThrow(
        'Something went wrong while trying to pull the collection from the "collectionAsync" call in the Filter, the collection is not a valid array.'
      );
    });
  });

  describe('testFilterCondition method', () => {
    it('should return true when operator is not in any of the case', () => {
      const output = testFilterCondition('<==' as any, 30, 10);
      expect(output).toBeTruthy();
    });

    it('should return True when value1 is "<" than value2', () => {
      const output1 = testFilterCondition('<', 3, 10);
      const output2 = testFilterCondition('LT', 3, 10);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
    });

    it('should return False when value1 is "<" than value2', () => {
      const output1 = testFilterCondition('<', 3, 1);
      const output2 = testFilterCondition('LT', 3, 1);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
    });

    it('should return True when value1 is "<=" than value2', () => {
      const output1 = testFilterCondition('<=', 3, 3);
      const output2 = testFilterCondition('LE', 3, 3);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
    });

    it('should return False when value1 is "<=" than value2', () => {
      const output1 = testFilterCondition('<=', 3, 1);
      const output2 = testFilterCondition('LE', 3, 1);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
    });

    it('should return True when value1 is ">" than value2', () => {
      const output1 = testFilterCondition('>', 10, 3);
      const output2 = testFilterCondition('GT', 10, 3);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
    });

    it('should return False when value1 is ">" than value2', () => {
      const output1 = testFilterCondition('>', 1, 3);
      const output2 = testFilterCondition('GT', 1, 3);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
    });

    it('should return True when value1 is ">=" than value2', () => {
      const output1 = testFilterCondition('>=', 3, 3);
      const output2 = testFilterCondition('GE', 3, 3);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
    });

    it('should return False when value1 is ">=" than value2', () => {
      const output1 = testFilterCondition('>=', 1, 3);
      const output2 = testFilterCondition('GE', 1, 3);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
    });

    it('should return True when value1 is Not Equal to value2', () => {
      const output1 = testFilterCondition('!=', 35, 3);
      const output2 = testFilterCondition('<>', 35, 3);
      const output3 = testFilterCondition('NE', 35, 3);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
      expect(output3).toBeTruthy();
    });

    it('should return False when value1 is inverse of Not Equal to value2', () => {
      const output1 = testFilterCondition('!=', 35, 35);
      const output2 = testFilterCondition('<>', 35, 35);
      const output3 = testFilterCondition('NE', 35, 35);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
      expect(output3).toBeFalsy();
    });

    it('should return True when value1 is Equal to value2', () => {
      const output1 = testFilterCondition('=', 35, 35);
      const output2 = testFilterCondition('==', 35, 35);
      const output3 = testFilterCondition('EQ', 35, 35);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
      expect(output3).toBeTruthy();
    });

    it('should return False when value1 is Equal to value2', () => {
      const output1 = testFilterCondition('=', 35, 5);
      const output2 = testFilterCondition('==', 35, 5);
      const output3 = testFilterCondition('EQ', 35, 5);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
      expect(output3).toBeFalsy();
    });

    it('should return True when value1 is "IN" value2 collection', () => {
      const output = testFilterCondition('IN', 'banana', ['melon', 'banana', 'orange']);
      expect(output).toBeTruthy();
    });

    it('should return False when value1 is not "IN" value2 collection', () => {
      const output = testFilterCondition('IN', 'raisin', ['melon', 'banana', 'orange']);
      expect(output).toBeFalsy();
    });

    it('should return False when value2 is not a collection or a string but required for "IN" operator', () => {
      const output1 = testFilterCondition('IN', 'raisin', 'melon');
      const output2 = testFilterCondition('IN', 'raisin', 99);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
    });

    it('should return True when value1 is "NOT_IN" value2 collection', () => {
      const output1 = testFilterCondition('NIN', 'raisin', ['melon', 'banana', 'orange']);
      const output2 = testFilterCondition('NOT_IN', 'raisin', ['melon', 'banana', 'orange']);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
    });

    it('should return False when value1 is inverse of "NOT_IN" value2 collection', () => {
      const output1 = testFilterCondition('NIN', 'banana', ['melon', 'banana', 'orange']);
      const output2 = testFilterCondition('NOT_IN', 'banana', ['melon', 'banana', 'orange']);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
    });

    it('should return False when value2 is not a collection or a string but required for "NOT_IN" operator', () => {
      const output = testFilterCondition('NOT_IN', 'raisin', 99);
      expect(output).toBeFalsy();
    });

    it('should return True when value1 is "IN_CONTAINS" value2 collection', () => {
      const output = testFilterCondition('IN_CONTAINS', 'Task2,Task3', ['Task2', 'Task3']);
      expect(output).toBeTruthy();
    });

    it('should return True when value1 is "IN_CONTAINS" value2 collection even if there is extra spaces in the string', () => {
      const output1 = testFilterCondition('IN_CONTAINS', 'Task2,  Task3 , Task4', ['Task3']);
      const output2 = testFilterCondition('IN_CONTAINS', 'Task2,  Task3 , Task4', ['Task4']);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
    });

    it('should return False when value1 is not "IN_CONTAINS" value2 collection', () => {
      const output = testFilterCondition('IN_CONTAINS', 'Task11,Task4', ['Task 1', 'Task2', 'Task3']);
      expect(output).toBeFalsy();
    });

    it('should return False when is value2 not a collection', () => {
      const output = testFilterCondition('IN_CONTAINS', 'Task1,Task4', 'Task2');
      expect(output).toBeFalsy();
    });

    it('should return True when value1 is "NOT_IN_CONTAINS" value2 collection', () => {
      const output1 = testFilterCondition('NIN_CONTAINS', 'Task11,Task4', ['Task 1', 'Task2', 'Task3']);
      const output2 = testFilterCondition('NOT_IN_CONTAINS', 'Task11,Task4', ['Task 1', 'Task2', 'Task3']);

      expect(output1).toBeTruthy();
      expect(output2).toBeTruthy();
    });

    it('should return False when value1 is not "NOT_IN_CONTAINS" value2 collection', () => {
      const output1 = testFilterCondition('NIN_CONTAINS', 'Task2,Task3', ['Task2', 'Task3']);
      const output2 = testFilterCondition('NOT_IN_CONTAINS', 'Task2,Task3', ['Task2', 'Task3']);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
    });

    it('should return False when value1 is not "NOT_IN_CONTAINS" value2 collection even if there is extra spaces in the string', () => {
      const output1 = testFilterCondition('NIN_CONTAINS', 'Task2,  Task3 ', ['Task2', 'Task3']);
      const output2 = testFilterCondition('NOT_IN_CONTAINS', 'Task2,  Task3', ['Task2', 'Task3']);

      expect(output1).toBeFalsy();
      expect(output2).toBeFalsy();
    });

    it('should return False when value2 is not a collection', () => {
      const output = testFilterCondition('NOT_IN_CONTAINS', 'Task2,Task3', 'Task2');
      expect(output).toBeFalsy();
    });

    it('should return True when some of value1 is "IN_COLLECTION" of value2 collection', () => {
      const output = testFilterCondition('IN_COLLECTION', ['Task2', 'Task3'], ['Task2']);
      expect(output).toBeTruthy();
    });

    it('should return True when both of value1 is "IN_COLLECTION" of value2 collection', () => {
      const output = testFilterCondition('IN_COLLECTION', ['Task2', 'Task3'], ['Task2', 'Task3']);
      expect(output).toBeTruthy();
    });

    it('should return False when none of value1 is "IN_COLLECTION" of value2 collection', () => {
      const output = testFilterCondition('IN_COLLECTION', ['Task11', 'Task4'], ['Task 1', 'Task2', 'Task3']);
      expect(output).toBeFalsy();
    });

    it('should return False when is value1 not a collection', () => {
      const output = testFilterCondition('IN_COLLECTION', 'Task1,Task4', ['Task2']);
      expect(output).toBeFalsy();
    });

    it('should return False when value2 is not a collection', () => {
      const output = testFilterCondition('IN_COLLECTION', ['Task2', 'Task3'], 'Task2');
      expect(output).toBeFalsy();
    });

    it('should return True when none of value1 is "NOT_IN_COLLECTION" of value2 collection', () => {
      const output1 = testFilterCondition('NOT_IN_COLLECTION', ['Task11', 'Task4'], ['Task1', 'Task2', 'Task3']);
      expect(output1).toBeTruthy();
    });

    it('should return False when value1 is not "NOT_IN_COLLECTION" value2 collection', () => {
      const output1 = testFilterCondition('NOT_IN_COLLECTION', ['Task2', 'Task3'], ['Task2', 'Task3']);
      expect(output1).toBeFalsy();
    });

    it('should return False when value1 is not a collection', () => {
      const output = testFilterCondition('NOT_IN_COLLECTION', 'Task2, Task3', ['Task2']);
      expect(output).toBeFalsy();
    });

    it('should return False when value2 is not a collection', () => {
      const output = testFilterCondition('NOT_IN_COLLECTION', ['Task2', 'Task3'], 'Task2');
      expect(output).toBeFalsy();
    });
  });
});
