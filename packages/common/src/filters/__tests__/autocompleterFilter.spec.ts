import { of, type Subject } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { basicFetchStub } from '../../../../../test/httpClientStub.js';
import { RxJsResourceStub } from '../../../../../test/rxjsResourceStub.js';
import { TranslateServiceStub } from '../../../../../test/translateServiceStub.js';
import type { SlickGrid } from '../../core/index.js';
import * as utils from '../../core/utils.js';
import type { AutocompleterOption, Column, ColumnFilter, FilterArguments, GridOption } from '../../interfaces/index.js';
import { CollectionService } from '../../services/collection.service.js';
import { AutocompleterFilter } from '../autocompleterFilter.js';
import { Filters } from '../index.js';

vi.useFakeTimers();

const containerId = 'demo-container';

// define a <div> container to simulate the grid container
const template = `<div id="${containerId}"></div>`;

const gridOptionMock = {
  enableFiltering: true,
  enableFilterTrimWhiteSpace: true,
} as GridOption;

const gridStub = {
  getOptions: () => gridOptionMock,
  getColumns: vi.fn(),
  getHeaderRowColumn: vi.fn(),
  render: vi.fn(),
  sanitizeHtmlString: (text: string) => text,
} as unknown as SlickGrid;

describe('AutocompleterFilter', () => {
  let translaterService: TranslateServiceStub;
  let divContainer: HTMLDivElement;
  let filter: AutocompleterFilter;
  let filterArguments: FilterArguments;
  let spyGetHeaderRow: any;
  let mockColumn: Column & { filter: ColumnFilter };
  let collectionService: CollectionService;

  beforeEach(() => {
    translaterService = new TranslateServiceStub();
    collectionService = new CollectionService(translaterService);

    vi.spyOn(utils, 'applyHtmlToElement').mockImplementation((elm, val) => {
      elm.innerHTML = `${val || ''}`;
    });
    divContainer = document.createElement('div');
    divContainer.innerHTML = template;
    document.body.appendChild(divContainer);
    spyGetHeaderRow = vi.spyOn(gridStub, 'getHeaderRowColumn').mockReturnValue(divContainer);

    mockColumn = {
      id: 'gender',
      field: 'gender',
      filterable: true,
      filter: {
        model: Filters.autocompleter,
      },
    };
    filterArguments = {
      grid: gridStub,
      columnDef: mockColumn,
      callback: vi.fn(),
      filterContainerElm: gridStub.getHeaderRowColumn(mockColumn.id),
    };

    filter = new AutocompleterFilter(translaterService, collectionService);
  });

  afterEach(() => {
    filter.destroy();
    vi.clearAllMocks();
  });

  it('rejects initialization when it cannot observe a resolved async collection', async () => {
    const collection = Object.preventExtensions([{ value: 'male', label: 'male' }]);
    mockColumn.filter.collectionAsync = Promise.resolve(collection);

    await expect(filter.init(filterArguments)).rejects.toThrow(TypeError);
  });

  it('ignores a stale async collection after reinitialization', async () => {
    let resolveCollection!: (items: any[]) => void;
    mockColumn.filter!.collectionAsync = new Promise<any[]>((resolve) => {
      resolveCollection = resolve;
    });
    const pending = filter.init(filterArguments);
    filter.destroy();
    const currentCollection = [{ value: 'female', label: 'female' }];
    mockColumn.filter!.collectionAsync = undefined;
    mockColumn.filter!.collection = currentCollection;
    await filter.init(filterArguments);
    const renderSpy = vi.spyOn(filter, 'renderDomElement');
    resolveCollection([{ value: 'male', label: 'male' }]);
    await pending;
    await Promise.resolve();
    expect(renderSpy).not.toHaveBeenCalled();
    expect(mockColumn.filter!.collection).toBe(currentCollection);
  });

  it('does not render or watch a collection that resolves after destruction', async () => {
    let resolveCollection!: (items: any[]) => void;
    mockColumn.filter!.collectionAsync = new Promise<any[]>((resolve) => {
      resolveCollection = resolve;
    });
    const renderSpy = vi.spyOn(filter, 'renderDomElement');
    const pending = filter.init(filterArguments);
    expect(renderSpy).toHaveBeenCalledExactlyOnceWith(undefined);
    filter.destroy();
    renderSpy.mockClear();
    const collection = [{ value: 'male', label: 'male' }];
    resolveCollection(collection);
    await pending;
    await Promise.resolve();
    expect(renderSpy).not.toHaveBeenCalled();
    expect(mockColumn.filter!.collection).toBeUndefined();
    expect(Object.hasOwn(collection, 'push')).toBe(false);
  });

  it('should throw an error when there is no collection provided in the filter property', () =>
    new Promise((done: any) => {
      try {
        mockColumn.filter.collection = undefined;
        filter.init(filterArguments);
      } catch (e: any) {
        expect(e.toString()).toContain(
          `[Slickgrid-Universal] You need to pass a "collection" (or "collectionAsync") for the AutoComplete Filter to work correctly.`
        );
        done();
      }
    }));

  it('should initialize the filter', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    filter.init(filterArguments);
    const filterCount = divContainer.querySelectorAll('input.search-filter.filter-gender').length;

    expect(filter.instance).toBeTruthy();
    expect(spyGetHeaderRow).toHaveBeenCalled();
    expect(filterCount).toBe(1);
  });

  it('preserves a shared collection when destroyed', () => {
    const collection = [{ value: 'male', label: 'male' }];
    mockColumn.filter.collection = collection;
    filter.init(filterArguments);
    filter.destroy();
    expect(collection).toEqual([{ value: 'male', label: 'male' }]);
  });

  it('should initialize the filter even when user define his own global filter options', () => {
    gridOptionMock.defaultFilterOptions = {
      autocompleter: { minLength: 3 },
    };
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    filter.init(filterArguments);

    expect(filter.autocompleterOptions.minLength).toEqual(3);
  });

  it('should initialize the filter even when user define his own filter options', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    mockColumn.filter.options = { minLength: 3 } as AutocompleterOption;
    filter.init(filterArguments);
    const filterCount = divContainer.querySelectorAll('input.search-filter.filter-gender').length;

    expect(spyGetHeaderRow).toHaveBeenCalled();
    expect(filterCount).toBe(1);
  });

  it('should have a placeholder when defined in its column definition', () => {
    const testValue = 'test placeholder';
    mockColumn.filter.placeholder = testValue;
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];

    filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.search-filter.filter-gender') as HTMLInputElement;

    expect(filterElm.placeholder).toBe(testValue);
  });

  it('should call "setValues" and expect that value to be in the callback when triggered and triggerOnEveryKeyStroke is enabled', () => {
    const spyCallback = vi.spyOn(filterArguments, 'callback');
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    mockColumn.filter.options = { triggerOnEveryKeyStroke: true };

    filter.init(filterArguments);
    filter.setValues('male');
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;

    filterElm.focus();
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('keydown', { key: 'm', bubbles: true, cancelable: true }));
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('input', { key: 'm', bubbles: true, cancelable: true }));
    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');

    expect(filterFilledElms.length).toBe(1);
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, operator: 'EQ', searchTerms: ['male'], shouldTriggerQuery: true });
  });

  it('should call "setValues" with extra spaces at the beginning of the searchTerms and trim value when "enableFilterTrimWhiteSpace" is enabled in grid options and triggerOnEveryKeyStroke is enabled', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    mockColumn.filter.options = { triggerOnEveryKeyStroke: true };
    gridOptionMock.enableFilterTrimWhiteSpace = true;
    const spyCallback = vi.spyOn(filterArguments, 'callback');

    filter.init(filterArguments);
    filter.setValues('    abc ');
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;

    filterElm.focus();
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('input', { key: 'a', bubbles: true, cancelable: true }));
    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');

    expect(filterFilledElms.length).toBe(1);
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, operator: 'EQ', searchTerms: ['abc'], shouldTriggerQuery: true });
  });

  it('should call "setValues" with extra spaces at the beginning of the searchTerms and trim value when "enableTrimWhiteSpace" is enabled in the column filter and triggerOnEveryKeyStroke is enabled', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    mockColumn.filter.options = { triggerOnEveryKeyStroke: true };
    gridOptionMock.enableFilterTrimWhiteSpace = false;
    mockColumn.filter.enableTrimWhiteSpace = true;
    const spyCallback = vi.spyOn(filterArguments, 'callback');

    filter.init(filterArguments);
    filter.setValues('    abc ');
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;

    filterElm.focus();
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('input', { key: 'a', bubbles: true, cancelable: true }));
    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');

    expect(filterFilledElms.length).toBe(1);
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, operator: 'EQ', searchTerms: ['abc'], shouldTriggerQuery: true });
  });

  it('should be able to call "setValues" and call an event trigger', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    mockColumn.filter.options = { triggerOnEveryKeyStroke: true };
    gridOptionMock.enableFilterTrimWhiteSpace = false;
    mockColumn.filter.enableTrimWhiteSpace = true;
    const spyCallback = vi.spyOn(filterArguments, 'callback');

    filter.init(filterArguments);
    filter.setValues('xyz', 'NE', true);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;

    expect(filterElm).toBeTruthy();
    expect(spyCallback).toHaveBeenCalledWith(undefined, { columnDef: mockColumn, operator: 'NE', searchTerms: ['xyz'], shouldTriggerQuery: true });
  });

  it('should trigger the callback method when user types something in the input and triggerOnEveryKeyStroke is enabled', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    mockColumn.filter.options = { triggerOnEveryKeyStroke: true };
    const spyCallback = vi.spyOn(filterArguments, 'callback');

    filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;

    filterElm.focus();
    filterElm.value = 'a';
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('input', { key: 'a', bubbles: true, cancelable: true }));

    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, operator: 'EQ', searchTerms: ['a'], shouldTriggerQuery: true });
  });

  it('should create the input filter with a default search term when passed as a filter argument', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    filterArguments.searchTerms = ['xyz'];

    filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;

    expect(filterElm.value).toBe('xyz');
  });

  it('should expect the input not to have the "filled" css class when the search term provided is an empty string', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    filterArguments.searchTerms = [''];

    filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');

    expect(filterElm.value).toBe('');
    expect(filterFilledElms.length).toBe(0);
  });

  it('should trigger a callback with the clear filter set when calling the "clear" method', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    const spyCallback = vi.spyOn(filterArguments, 'callback');
    filterArguments.searchTerms = ['xyz'];

    filter.init(filterArguments);
    filter.clear();
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');

    expect(filterElm.value).toBe('');
    expect(filterFilledElms.length).toBe(0);
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, clearFilterTriggered: true, shouldTriggerQuery: true });
  });

  it('should expect "clear" method be called when input "blur" event is triggered', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    const spyCallback = vi.spyOn(filterArguments, 'callback');
    filterArguments.searchTerms = ['xyz'];

    filter.init(filterArguments);
    const clearSpy = vi.spyOn(filter, 'clear');
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;

    filterElm.dispatchEvent(new Event('blur', { bubbles: true, cancelable: true }));

    vi.runAllTimers(); // fast-forward timer

    expect(clearSpy).toHaveBeenCalled();
    expect(filterElm.value).toBe('');
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, clearFilterTriggered: true, shouldTriggerQuery: true });
  });

  it('should trigger a callback with the clear filter but without querying when when calling the "clear" method with False as argument', () => {
    mockColumn.filter.collection = [
      { value: 'male', label: 'male' },
      { value: 'female', label: 'female' },
    ];
    const spyCallback = vi.spyOn(filterArguments, 'callback');
    filterArguments.searchTerms = ['xyz'];

    filter.init(filterArguments);
    filter.clear(false);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');

    expect(filterElm.value).toBe('');
    expect(filterFilledElms.length).toBe(0);
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, clearFilterTriggered: true, shouldTriggerQuery: false });
  });

  it('should create the filter with a default search term when using "collectionAsync" as a Promise and triggerOnEveryKeyStroke is enabled', async () => {
    const spyCallback = vi.spyOn(filterArguments, 'callback');
    const mockCollection = ['male', 'female'];
    mockColumn.filter.collectionAsync = Promise.resolve(mockCollection);
    mockColumn.filter.options = { showOnFocus: true, triggerOnEveryKeyStroke: true } as AutocompleterOption;

    filterArguments.searchTerms = ['female'];
    await filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    filterElm.focus();
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('input', { key: 'a', bubbles: true, cancelable: true }));

    vi.runAllTimers(); // fast-forward timer

    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');
    const autocompleteListElms = document.body.querySelectorAll<HTMLDivElement>('.slick-autocomplete div');
    expect(autocompleteListElms.length).toBe(1);
    expect(filterFilledElms.length).toBe(1);
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, operator: 'EQ', searchTerms: ['female'], shouldTriggerQuery: true });
  });

  it('should add custom render callback and expect it to be called when a search is triggered', async () => {
    const renderSpy = vi.spyOn(filter, 'renderDomElement');
    const mockDataResponse = [
      { value: 'female', label: 'Female' },
      { value: 'male', label: 'Male' },
    ];
    const callbackMock = vi.fn().mockReturnValue(mockDataResponse);

    mockColumn.filter = {
      options: {
        triggerOnEveryKeyStroke: true,
        showOnFocus: true,
        fetch: (searchText: string) => {
          callbackMock(searchText);
        },
      },
    };

    filterArguments.searchTerms = ['female'];
    await filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    filterElm.focus();

    vi.runAllTimers(); // fast-forward timer

    expect(filter.filterDomElement.classList.contains('slick-autocomplete-loading')).toBe(true);
    expect(callbackMock).toHaveBeenCalledWith('female');
    expect(renderSpy).toHaveBeenCalledTimes(1);
  });

  it('should add custom "fetch" call and expect "renderRegularItem" callback be called when focusing on the autocomplete input', async () => {
    const mockDataResponse = [
      { value: 'female', label: 'Female' },
      { value: 'undefined', label: 'Undefined' },
    ];

    mockColumn.filter = {
      options: {
        showOnFocus: true,
        fetch: (_: string, updateCallback: (data: any) => void) => updateCallback(mockDataResponse),
      },
    };

    filterArguments.searchTerms = ['female'];
    await filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    filterElm.focus();

    vi.runAllTimers(); // fast-forward timer

    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');
    const autocompleteListElms = document.body.querySelectorAll<HTMLDivElement>('.slick-autocomplete div');
    expect(autocompleteListElms.length).toBe(2);
    expect(autocompleteListElms[0].textContent).toBe('Female');
    expect(autocompleteListElms[1].textContent).toBe('Undefined');
    expect(filterFilledElms.length).toBe(1);
  });

  it('should enable Dark Mode and expect ".slick-dark-mode" CSS class to be found on parent element', async () => {
    gridOptionMock.darkMode = true;
    const mockDataResponse = [
      { value: 'female', label: 'Female' },
      { value: 'undefined', label: 'Undefined' },
    ];

    mockColumn.filter = {
      options: {
        showOnFocus: true,
        fetch: (_: string, updateCallback: (data: any) => void) => updateCallback(mockDataResponse),
      },
    };

    filterArguments.searchTerms = ['female'];
    await filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    filterElm.focus();

    vi.runAllTimers(); // fast-forward timer

    const autocompleteElm = document.body.querySelector('.slick-autocomplete') as HTMLDivElement;
    expect(autocompleteElm.classList.contains('slick-dark-mode')).toBeTruthy();
  });

  it('should create the filter with a default search term when using "collectionAsync" as a Promise with content to simulate http-client and triggerOnEveryKeyStroke is enabled', async () => {
    const spyCallback = vi.spyOn(filterArguments, 'callback');
    const mockCollection = ['male', 'female'];
    mockColumn.filter.collectionAsync = Promise.resolve({ content: mockCollection });
    mockColumn.filter.options = { showOnFocus: true, triggerOnEveryKeyStroke: true } as AutocompleterOption;

    filterArguments.searchTerms = ['female'];
    await filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    filterElm.focus();
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('input', { key: 'a', bubbles: true, cancelable: true }));

    vi.runAllTimers(); // fast-forward time

    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');
    const autocompleteListElms = document.body.querySelectorAll<HTMLDivElement>('.slick-autocomplete div');
    expect(autocompleteListElms.length).toBe(1);
    expect(filterFilledElms.length).toBe(1);
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, operator: 'EQ', searchTerms: ['female'], shouldTriggerQuery: true });
  });

  it('should create the filter with a default search term when using "collectionAsync" is a Fetch Promise and triggerOnEveryKeyStroke is enabled', async () => {
    const spyCallback = vi.spyOn(filterArguments, 'callback');
    const mockCollection = ['male', 'female'];
    mockColumn.filter.collectionAsync = basicFetchStub('http://locahost/api', { method: 'GET' }, mockCollection);
    mockColumn.filter.options = { showOnFocus: true, triggerOnEveryKeyStroke: true } as AutocompleterOption;

    filterArguments.searchTerms = ['female'];
    await filter.init(filterArguments);
    const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
    filterElm.focus();
    filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('input', { key: 'a', bubbles: true, cancelable: true }));

    vi.runAllTimers(); // fast-forward time

    const autocompleteListElms = document.body.querySelectorAll<HTMLDivElement>('.slick-autocomplete div');
    const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');
    expect(autocompleteListElms.length).toBe(1);
    expect(filterFilledElms.length).toBe(1);
    expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, operator: 'EQ', searchTerms: ['female'], shouldTriggerQuery: true });
  });

  it('should create the filter and filter the string collection when "collectionFilterBy" is set', () => {
    mockColumn.filter = {
      collection: ['other', 'male', 'female'],
      collectionFilterBy: { operator: '=', value: 'other' },
    };

    filter.init(filterArguments);
    const filterCollection = filter.collection as any[];

    expect(filterCollection.length).toBe(1);
    expect(filterCollection[0]).toBe('other');
  });

  it('should create the filter and filter the value/label pair collection when "collectionFilterBy" is set', () => {
    mockColumn.filter = {
      collection: [
        { value: 'other', description: 'other' },
        { value: 'male', description: 'male' },
        { value: 'female', description: 'female' },
      ],
      collectionFilterBy: [
        { property: 'value', operator: '!=', value: 'other' },
        { property: 'value', operator: 'NE', value: 'male' },
      ],
      customStructure: { value: 'value', label: 'description' },
    };

    filter.init(filterArguments);
    const filterCollection = filter.collection as any[];

    expect(filterCollection.length).toBe(1);
    expect(filterCollection[0]).toEqual({ value: 'female', description: 'female' });
  });

  it('should create the filter and filter the value/label pair collection when "collectionFilterBy" is set and "filterResultAfterEachPass" is set to "merge"', () => {
    mockColumn.filter = {
      collection: [
        { value: 'other', description: 'other' },
        { value: 'male', description: 'male' },
        { value: 'female', description: 'female' },
      ],
      collectionFilterBy: [
        { property: 'value', operator: '=', value: 'other' },
        { property: 'value', operator: 'EQ', value: 'male' },
      ],
      collectionOptions: { filterResultAfterEachPass: 'merge' },
      customStructure: { value: 'value', label: 'description' },
    };

    filter.init(filterArguments);
    const filterCollection = filter.collection as any[];

    expect(filterCollection.length).toBe(2);
    expect(filterCollection[0]).toEqual({ value: 'other', description: 'other' });
    expect(filterCollection[1]).toEqual({ value: 'male', description: 'male' });
  });

  it('should create the filter with a value/label pair collection that is inside an object when "collectionInsideObjectProperty" is defined with a dot notation', () => {
    mockColumn.filter = {
      collection: {
        deep: {
          myCollection: [
            { value: 'other', description: 'other' },
            { value: 'male', description: 'male' },
            { value: 'female', description: 'female' },
          ],
        },
      } as any,
      collectionOptions: { collectionInsideObjectProperty: 'deep.myCollection' },
      customStructure: { value: 'value', label: 'description' },
    };

    filter.init(filterArguments);
    const filterCollection = filter.collection as any[];

    expect(filterCollection.length).toBe(3);
    expect(filterCollection[0]).toEqual({ value: 'other', description: 'other' });
    expect(filterCollection[1]).toEqual({ value: 'male', description: 'male' });
    expect(filterCollection[2]).toEqual({ value: 'female', description: 'female' });
  });

  it('should create the filter with a value/label pair collection that is inside an object when "collectionInsideObjectProperty" is defined with a dot notation', () => {
    mockColumn.filter = {
      collection: {
        deep: {
          myCollection: [
            { value: 'other', description: 'other' },
            { value: 'male', description: 'male' },
            { value: 'female', description: 'female' },
          ],
        },
      } as any,
      collectionOptions: { collectionInsideObjectProperty: 'deep.myCollection' },
    };
    mockColumn.type = 'object';
    mockColumn.dataKey = 'value';
    mockColumn.labelKey = 'description';

    filter.init(filterArguments);
    const filterCollection = filter.collection as any[];

    expect(filterCollection.length).toBe(3);
    expect(filterCollection[0]).toEqual({ value: 'other', description: 'other' });
    expect(filterCollection[1]).toEqual({ value: 'male', description: 'male' });
    expect(filterCollection[2]).toEqual({ value: 'female', description: 'female' });
  });

  it('should create the filter with a value/label pair collectionAsync that is inside an object when "collectionInsideObjectProperty" is defined with a dot notation', async () => {
    try {
      const mockCollection = {
        deep: {
          myCollection: [
            { value: 'other', description: 'other' },
            { value: 'male', description: 'male' },
            { value: 'female', description: 'female' },
          ],
        },
      };
      mockColumn.filter = {
        collectionAsync: Promise.resolve(mockCollection),
        collectionOptions: { collectionInsideObjectProperty: 'deep.myCollection' },
        customStructure: { value: 'value', label: 'description' },
      };

      await filter.init(filterArguments);
      const filterCollection = filter.collection as any[];

      expect(filterCollection.length).toBe(3);
      expect(filterCollection[0]).toEqual({ value: 'other', description: 'other' });
      expect(filterCollection[1]).toEqual({ value: 'male', description: 'male' });
      expect(filterCollection[2]).toEqual({ value: 'female', description: 'female' });
    } catch (e: any) {
      console.log('ERROR', e);
    }
  });

  it('should create the filter and sort the string collection when "collectionSortBy" is set', () => {
    mockColumn.filter = {
      collection: ['other', 'male', 'female'],
      collectionSortBy: {
        sortDesc: true,
        fieldType: 'string',
      },
    };

    filter.init(filterArguments);
    const filterCollection = filter.collection as any[];

    expect(filterCollection.length).toBe(3);
    expect(filterCollection[0]).toEqual('other');
    expect(filterCollection[1]).toEqual('male');
    expect(filterCollection[2]).toEqual('female');
  });

  it('should create the filter and sort the value/label pair collection when "collectionSortBy" is set', () => {
    mockColumn.filter = {
      collection: [
        { value: 'other', description: 'other' },
        { value: 'male', description: 'male' },
        { value: 'female', description: 'female' },
      ],
      collectionSortBy: {
        property: 'value',
        sortDesc: false,
        fieldType: 'string',
      },
      customStructure: {
        value: 'value',
        label: 'description',
      },
    };

    filter.init(filterArguments);
    const filterCollection = filter.collection as any[];

    expect(filterCollection.length).toBe(3);
    expect(filterCollection[0]).toEqual({ value: 'female', description: 'female' });
    expect(filterCollection[1]).toEqual({ value: 'male', description: 'male' });
    expect(filterCollection[2]).toEqual({ value: 'other', description: 'other' });
  });

  describe('handleSelect method', () => {
    it('should expect the "handleSelect" method to be called when the callback method is triggered when user provide his own filter options', () => {
      const spy = vi.spyOn(filter, 'handleSelect');

      mockColumn.filter.collection = [];
      mockColumn.filter.options = { minLength: 3 } as AutocompleterOption;
      filter.init(filterArguments);
      filter.autocompleterOptions.onSelect({ item: 'fem' });

      expect(spy).toHaveBeenCalledWith({ item: 'fem' });
    });

    it('should expect the "handleSelect" method to be called when the callback method is triggered', () => {
      const spy = vi.spyOn(filter, 'handleSelect');

      mockColumn.filter.collection = [
        { value: 'male', label: 'male' },
        { value: 'female', label: 'female' },
      ];
      filter.init(filterArguments);
      filter.autocompleterOptions.onSelect({ item: 'fem' });

      expect(spy).toHaveBeenCalledWith({ item: 'fem' });
    });

    it('should initialize the filter with options and expect the "handleSelect" method to be called when the callback method is triggered', () => {
      const spy = vi.spyOn(filter, 'handleSelect');

      mockColumn.filter.collection = [
        { value: 'male', label: 'male' },
        { value: 'female', label: 'female' },
      ];
      mockColumn.filter.options = { minLength: 3 } as AutocompleterOption;
      filter.init(filterArguments);
      filter.autocompleterOptions.onSelect({ item: 'fem' });

      expect(spy).toHaveBeenCalledWith({ item: 'fem' });
    });

    it('should trigger a re-render of the DOM element when collection is replaced by new collection', async () => {
      const renderSpy = vi.spyOn(filter, 'renderDomElement');
      const newCollection = [
        { value: 'val1', label: 'label1' },
        { value: 'val2', label: 'label2' },
      ];
      const mockDataResponse = [
        { value: 'female', label: 'Female' },
        { value: 'male', label: 'Male' },
      ];

      mockColumn.filter = {
        collection: [],
        collectionAsync: Promise.resolve(mockDataResponse),
        enableCollectionWatch: true,
      };

      await filter.init(filterArguments);
      mockColumn.filter.collection = newCollection;
      mockColumn.filter.collection.push({ value: 'val3', label: 'label3' });

      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(3);
      expect(renderSpy).toHaveBeenCalledWith(newCollection);
    });

    it('should trigger a re-render of the DOM element when collection changes', async () => {
      const renderSpy = vi.spyOn(filter, 'renderDomElement');
      const mockDataResponse = [
        { value: 'female', label: 'Female' },
        { value: 'male', label: 'Male' },
      ];

      mockColumn.filter = {
        collection: [],
        collectionAsync: new Promise((resolve) => resolve(mockDataResponse)),
        enableCollectionWatch: true,
      };

      await filter.init(filterArguments);
      mockColumn.filter.collection!.push({ value: 'other', label: 'other' });

      vi.runAllTimers(); // fast-forward timer

      expect(renderSpy).toHaveBeenCalledTimes(2);
      expect(renderSpy).toHaveBeenCalledWith(mockColumn.filter.collection);
    });
  });

  describe('renderItem callback method', () => {
    it('should provide "renderItem" in the "options" and expect the autocomplete "render" to be overriden', () => {
      const mockTemplateString = `<div>Hello World</div>`;
      const mockTemplateCallback = () => mockTemplateString;
      mockColumn.filter.collection = ['male', 'female'];
      mockColumn.filter.options = {
        showOnFocus: true,
        renderItem: {
          layout: 'fourCorners',
          templateCallback: mockTemplateCallback,
        },
      } as AutocompleterOption;

      filter.init(filterArguments);
      const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
      filterElm.focus();
      filterElm.dispatchEvent(new (window.window as any).KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true }));

      vi.runAllTimers(); // fast-forward timer

      const autocompleteListElms = document.body.querySelectorAll<HTMLDivElement>('.autocomplete-custom-four-corners');
      expect(filter.filterDomElement).toBeTruthy();
      expect(filter.instance).toBeTruthy();
      expect(filter.autocompleterOptions.render).toEqual(expect.any(Function));
      expect(autocompleteListElms.length).toBe(1);
      expect(autocompleteListElms[0].innerHTML).toContain(mockTemplateString);
    });

    it('should throw an error when "collectionAsync" Promise does not return a valid array', () =>
      new Promise((done: any) => {
        const promise = Promise.resolve({ hello: 'world' });
        mockColumn.filter.collectionAsync = promise;
        mockColumn.filter.options = { showOnFocus: true } as AutocompleterOption;
        filter.init(filterArguments).catch((e) => {
          expect(e.toString()).toContain(
            `Something went wrong while trying to pull the collection from the "collectionAsync" call in the Filter, the collection is not a valid array.`
          );
          done();
        });
      }));

    it('should throw an error when "collectionAsync" Promise does not return a valid array', () =>
      new Promise((done: any) => {
        const promise = Promise.resolve({ hello: 'world' });
        mockColumn.filter.collectionAsync = promise;
        mockColumn.filter.options = { showOnFocus: true } as AutocompleterOption;
        filter.init(filterArguments).catch((e) => {
          expect(e.toString()).toContain(
            `Something went wrong while trying to pull the collection from the "collectionAsync" call in the Filter, the collection is not a valid array.`
          );
          done();
        });
      }));
  });

  describe('AutocompleterFilter using RxJS Observables', () => {
    let divContainer: HTMLDivElement;
    let filter: AutocompleterFilter;
    let filterArguments: FilterArguments;
    let mockColumn: Column & { filter: ColumnFilter };
    let collectionService: CollectionService;
    let rxjs: RxJsResourceStub;
    let translaterService: TranslateServiceStub;

    beforeEach(() => {
      translaterService = new TranslateServiceStub();
      collectionService = new CollectionService(translaterService);
      rxjs = new RxJsResourceStub();

      divContainer = document.createElement('div');
      divContainer.innerHTML = template;
      document.body.appendChild(divContainer);
      spyGetHeaderRow = vi.spyOn(gridStub, 'getHeaderRowColumn').mockReturnValue(divContainer);

      mockColumn = {
        id: 'gender',
        field: 'gender',
        filterable: true,
        filter: {
          model: Filters.autocompleter,
        },
      };
      filterArguments = {
        grid: gridStub,
        columnDef: mockColumn,
        callback: vi.fn(),
        filterContainerElm: gridStub.getHeaderRowColumn(mockColumn.id),
      };

      filter = new AutocompleterFilter(translaterService, collectionService, rxjs);
    });

    afterEach(() => {
      filter.destroy();
      vi.clearAllMocks();
    });

    it('should create the filter with a default search term when using "collectionAsync" as an Observable and triggerOnEveryKeyStroke is enabled', async () => {
      const spyCallback = vi.spyOn(filterArguments, 'callback');
      mockColumn.filter.collectionAsync = of(['male', 'female']);
      mockColumn.filter.options = { showOnFocus: true, triggerOnEveryKeyStroke: true } as AutocompleterOption;

      filterArguments.searchTerms = ['female'];
      await filter.init(filterArguments);

      const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
      // filter.setValues('male');

      filterElm.focus();
      filterElm.dispatchEvent(new (window.window as any).Event('input', { key: 'a', bubbles: true, cancelable: true }));

      vi.runAllTimers(); // fast-forward time

      const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');
      const autocompleteListElms = document.body.querySelectorAll<HTMLDivElement>('.slick-autocomplete div');
      expect(autocompleteListElms.length).toBe(1);
      expect(filterFilledElms.length).toBe(1);
      expect(spyCallback).toHaveBeenCalledWith(expect.anything(), { columnDef: mockColumn, operator: 'EQ', searchTerms: ['female'], shouldTriggerQuery: true });
    });

    it('should create the autocomplete filter with a "collectionAsync" as an Observable and be able to call next on it and triggerOnEveryKeyStroke is enabled', async () => {
      const mockCollection = ['male', 'female'];
      mockColumn.filter.collectionAsync = of(mockCollection);
      mockColumn.filter.options = { showOnFocus: true } as AutocompleterOption;

      filterArguments.searchTerms = ['female'];
      await filter.init(filterArguments);

      const filterElm = divContainer.querySelector('input.filter-gender') as HTMLInputElement;
      // filter.setValues('male');

      filterElm.focus();
      filterElm.dispatchEvent(new (window.window as any).Event('input', { key: 'a', bubbles: true, cancelable: true }));

      // after await (or timeout delay) we'll get the Subject Observable
      mockCollection.push('other');
      (mockColumn.filter.collectionAsync as Subject<any[]>).next(mockCollection);

      vi.runAllTimers(); // fast-forward time

      const autocompleteListElms = document.body.querySelectorAll<HTMLDivElement>('.slick-autocomplete div');
      const filterFilledElms = divContainer.querySelectorAll<HTMLInputElement>('input.filter-gender.filled');

      expect(autocompleteListElms.length).toBe(1);
      expect(filterFilledElms.length).toBe(1);
    });

    it('should create the filter with a value/label pair collectionAsync that is inside an object when "collectionInsideObjectProperty" is defined with a dot notation', async () => {
      mockColumn.filter = {
        collectionAsync: of({
          deep: {
            myCollection: [
              { value: 'other', description: 'other' },
              { value: 'male', description: 'male' },
              { value: 'female', description: 'female' },
            ],
          },
        }),
        collectionOptions: {
          collectionInsideObjectProperty: 'deep.myCollection',
        },
        customStructure: {
          value: 'value',
          label: 'description',
        },
      };

      await filter.init(filterArguments);
      vi.runAllTimers(); // fast-forward time

      const filterCollection = filter.collection as any[];

      expect(filterCollection.length).toBe(3);
      expect(filterCollection[0]).toEqual({ value: 'other', description: 'other' });
      expect(filterCollection[1]).toEqual({ value: 'male', description: 'male' });
      expect(filterCollection[2]).toEqual({ value: 'female', description: 'female' });
    });

    it('should throw an error when "collectionAsync" Observable does not return a valid array', () =>
      new Promise((done: any) => {
        mockColumn.filter.collectionAsync = of({ hello: 'world' });
        filter.init(filterArguments).catch((e) => {
          expect(e.toString()).toContain(
            `Something went wrong while trying to pull the collection from the "collectionAsync" call in the Filter, the collection is not a valid array.`
          );
          done();
        });
      }));
  });
});
