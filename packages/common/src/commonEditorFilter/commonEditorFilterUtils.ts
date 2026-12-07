import { format } from '@formkit/tempo';
import { classNameToList, createDomElement, isObject, toKebabCase } from '@slickgrid-universal/utils';
import type { AutocompleteItem } from 'autocompleter';
import { Calendar, type FormatDateString, type Options, type Range } from 'vanilla-calendar-pro';
import type { SlickGrid } from '../core/slickGrid.js';
import { applyHtmlToElement } from '../core/utils.js';
import type {
  AutocompleterOption,
  CollectionFilterBy,
  CollectionOption,
  CollectionSortBy,
  Column,
  ColumnEditor,
  ColumnFilter,
  GridOption,
} from '../interfaces/index.js';
import type { CollectionService } from '../services/collection.service.js';
import { formatDateByFieldType, mapTempoDateFormatWithFieldType, tryParseDate } from '../services/dateUtils.js';
import { getDescendantProperty } from '../services/utilities.js';

type AutocompleteRenderer = (item: any) => HTMLDivElement;

/**
 * Apply dark mode CSS class and the item renderer to the Autocomplete options,
 * the renderer is the custom template renderer (when "renderItem" layout is defined), the collection renderer (label prefix/suffix & html rendering)
 * or the regular renderer (when no render callback is defined because the Kraaden autocomplete doesn't accept string array by default)
 */
export function applyAutocompleteRenderer(
  autocompleterOptions: Partial<AutocompleterOption>,
  hasCollection: boolean,
  isDarkMode: boolean | undefined,
  thisArg: any,
  customRenderer: AutocompleteRenderer,
  collectionRenderer: AutocompleteRenderer,
  regularRenderer: AutocompleteRenderer
): void {
  if (isDarkMode) {
    autocompleterOptions.className += ' slick-dark-mode';
  }
  autocompleterOptions.className = classNameToList(autocompleterOptions.className).join(' ');

  if (autocompleterOptions.renderItem?.layout) {
    autocompleterOptions.className += ` autocomplete-custom-${toKebabCase(autocompleterOptions.renderItem.layout)}`;
    autocompleterOptions.render = customRenderer.bind(thisArg);
  } else if (hasCollection) {
    autocompleterOptions.render = autocompleterOptions.render?.bind(thisArg) ?? collectionRenderer.bind(thisArg);
  } else if (!autocompleterOptions.render) {
    autocompleterOptions.render = regularRenderer.bind(thisArg);
  }
}

/** Remap a collection to label/value pairs since the Kraaden Autocomplete lib only works with label/value pairs */
export function mapAutocompleteLabelValuePairs(
  collection: any[],
  isPrimitiveCollection: boolean,
  labelName: string,
  valueName: string,
  labelPrefixName: string,
  labelSuffixName: string
): any[] {
  if (isPrimitiveCollection) {
    return collection.map((c) => ({ label: c, value: c }));
  }
  // user might provide its own custom structures, if so remap them as the new label/value pair
  return collection.map((item) => ({
    label: item?.[labelName],
    value: item?.[valueName],
    labelPrefix: item?.[labelPrefixName] ?? '',
    labelSuffix: item?.[labelSuffixName] ?? '',
  }));
}

/** Render a regular Autocomplete item, which could be a string or an object with a label */
export function renderAutocompleteRegularItem(item: any): HTMLDivElement {
  const itemLabel = (typeof item === 'string' ? item : (item?.label ?? '')) as string;
  return createDomElement('div', { textContent: itemLabel || '' });
}

/** Render an Autocomplete item from a custom template string, any unauthorized html tags (like script) will be sanitized */
export function renderAutocompleteCustomItem(templateString: string, gridOptions: GridOption): HTMLDivElement {
  const tmpElm = document.createElement('div');
  applyHtmlToElement(tmpElm, templateString, gridOptions);
  return tmpElm;
}

/** Render an Autocomplete collection item with its label prefix/suffix, the text is sanitized and rendered as html only when enabled */
export function renderAutocompleteCollectionItem(item: any, grid: SlickGrid, isRenderHtmlEnabled = false): HTMLDivElement {
  const finalText = (item.labelPrefix || '') + (item.label || '') + (item.labelSuffix || '');
  const div = document.createElement('div');
  div[isRenderHtmlEnabled ? 'innerHTML' : 'textContent'] = grid.sanitizeHtmlString<string>(finalText) || '';
  return div;
}

/**
 * Add optional blank entry & custom first/last entries to the Select collection (as long as they weren't already added),
 * the first entries can optionally be added to the original collection as well
 */
export function addSelectCollectionEntries(
  collection: any[],
  collectionOptions: CollectionOption | undefined,
  labelName: string,
  valueName: string,
  labelPrefixName: string,
  labelSuffixName: string,
  originalCollection?: any[]
): void {
  if (collection.length > 0) {
    if (collectionOptions?.addBlankEntry && collection[0][valueName] !== '') {
      collection.unshift(createBlankSelectEntry(labelName, valueName, labelPrefixName, labelSuffixName));
      originalCollection?.unshift(createBlankSelectEntry(labelName, valueName, labelPrefixName, labelSuffixName));
    }
    const firstEntry = collectionOptions?.addCustomFirstEntry;
    if (firstEntry && collection[0][valueName] !== firstEntry[valueName]) {
      collection.unshift(firstEntry);
      originalCollection?.unshift(firstEntry);
    }
    const lastEntry = collectionOptions?.addCustomLastEntry;
    if (lastEntry && collection[collection.length - 1][valueName] !== lastEntry[valueName]) {
      collection.push(lastEntry);
    }
  }
}

/**
 * add loading class ".slick-autocomplete-loading" to the Kraaden Autocomplete input element
 * by overriding the original user's fetch method.
 * We will add the loading class when the fetch starts and later remove it when the update callback is being called.
 * @param inputElm - autocomplete input element
 * @param autocompleterOptions - autocomplete settings
 */
export function addAutocompleteLoadingByOverridingFetch<T extends AutocompleteItem>(
  inputElm: HTMLInputElement,
  autocompleterOptions: Partial<AutocompleterOption<T>>
): void {
  const previousFetch = autocompleterOptions.fetch;

  if (previousFetch) {
    autocompleterOptions.fetch = (searchTerm, updateCallback, trigger, cursorPos) => {
      // add loading class
      inputElm.classList.add('slick-autocomplete-loading');

      const previousCallback = updateCallback;
      const newUpdateCallback = (items: T[] | false) => {
        previousCallback(items);
        // we're done, time to remove loading class
        inputElm.classList.remove('slick-autocomplete-loading');
      };
      // call original fetch implementation
      previousFetch!(searchTerm, newUpdateCallback, trigger, cursorPos);
    };
  }
}

/**
 * When enabled, get the collection from an object when `collectionInsideObjectProperty` is enabled
 * @param {*} collection
 * @param {ColumnFilter} columnFilterOrEditor
 * @returns {Array}
 */
export function getCollectionFromObjectWhenEnabled<T = any>(collection: T, columnFilterOrEditor?: ColumnEditor | ColumnFilter): T {
  const collectionOptions = columnFilterOrEditor?.collectionOptions ?? {};
  if (!Array.isArray(collection) && collectionOptions?.collectionInsideObjectProperty && isObject(collection)) {
    const collectionInsideObjectProperty = collectionOptions.collectionInsideObjectProperty;
    collection = getDescendantProperty(collection, collectionInsideObjectProperty || '');
  }
  return collection;
}

export function resetDatePicker(pickerInstance: Calendar): void {
  const today = new Date();
  pickerInstance.selectedDates = [];
  pickerInstance.selectedMonth = today.getMonth() as Range<12>;
  pickerInstance.selectedYear = today.getFullYear();
  const dateInputElm = pickerInstance.context.inputElement;
  if (dateInputElm) {
    dateInputElm.value = '';
  }
  pickerInstance.update();
}

/** Create a blank entry for Select Editor/Filter that can be added to the collection. It will also reuse the same collection structure provided by the user */
export function createBlankSelectEntry(labelName: string, valueName: string, labelPrefixName?: string, labelSuffixName?: string): any {
  const blankEntry = {
    [labelName]: '',
    [valueName]: '',
  };
  if (labelPrefixName) {
    blankEntry[labelPrefixName] = '';
  }
  if (labelSuffixName) {
    blankEntry[labelSuffixName] = '';
  }
  return blankEntry;
}

export function setPickerFocus(pickerElm: HTMLElement): void {
  setTimeout(() => {
    const buttonElm = pickerElm.querySelector<HTMLElement>('[data-vc-date-selected] button');
    const outlineElm = buttonElm ?? pickerElm.querySelector<HTMLElement>('[data-vc="month"]');
    if (outlineElm) {
      outlineElm.focus();
      outlineElm.tabIndex = 0;
    }
  });
}

const isoTimestampPrefix = /^\d{4}-\d{2}-\d{2}T/;

export function isPickerIsoTimestamp(value: unknown): boolean {
  return typeof value === 'string' && isoTimestampPrefix.test(value);
}

export function setPickerDates(
  colEditorOrFilter: ColumnEditor | ColumnFilter,
  dateInputElm: HTMLInputElement,
  pickerInstance: Options | Calendar,
  options: {
    oldVal?: Date | string | Array<Date | string> | undefined;
    newVal: Date | string | Array<Date | string> | undefined;
    columnDef: Column;
    updatePickerUI?: boolean;
    selectedSettings?: Pick<Options, 'selectedDates' | 'selectedMonth' | 'selectedTime' | 'selectedYear'>;
  }
): void {
  const { oldVal, newVal, columnDef, selectedSettings, updatePickerUI } = options;

  if (oldVal !== newVal) {
    const inputFieldType = colEditorOrFilter.type || columnDef.type;
    const outputFieldType = columnDef.outputType || colEditorOrFilter.type || columnDef.type || 'dateUtc';
    const newDates = Array.isArray(newVal) ? newVal : [(newVal || '') as string];
    const pickerDates: Date[] = [];

    const isoFormat = mapTempoDateFormatWithFieldType('dateIso') as string;
    const inputFormat = inputFieldType ? mapTempoDateFormatWithFieldType(inputFieldType) : undefined;
    for (const initialDate of newDates) {
      const date =
        initialDate instanceof Date ? initialDate : tryParseDate(initialDate, isPickerIsoTimestamp(initialDate) ? 'ISO8601' : inputFormat);
      if (date) {
        pickerDates.push(date);
      }
    }

    const newSettingSelected = selectedSettings ?? {
      selectedDates: [pickerDates.map((p) => format(p, isoFormat)).join(':') as FormatDateString],
      selectedMonth: pickerDates[0]?.getMonth() as Range<12>,
      selectedYear: pickerDates[0]?.getFullYear(),
      selectedTime:
        inputFormat === 'ISO8601' || (inputFormat || '').toLowerCase().includes('h') ? format(pickerDates[0], 'HH:mm') : undefined,
    };

    if (updatePickerUI !== false && hasCalendarChanges(pickerInstance, newSettingSelected) && pickerInstance instanceof Calendar) {
      pickerInstance.selectedDates = newSettingSelected.selectedDates!;
      pickerInstance.selectedMonth = newSettingSelected.selectedMonth!;
      pickerInstance.selectedYear = newSettingSelected.selectedYear!;
      pickerInstance.selectedTime = newSettingSelected.selectedTime!;
      pickerInstance.update();
    }

    dateInputElm.value = newDates.length ? pickerDates.map((p) => formatDateByFieldType(p, undefined, outputFieldType)).join(' — ') : '';
  }

  function hasCalendarChanges(sourceObj: Partial<Options>, targetObj: Partial<Options>) {
    let isChanged = false;
    for (const selectType of ['selectedDates', 'selectedMonth', 'selectedYear', 'selectedTime']) {
      if (sourceObj[selectType as keyof Options] !== targetObj[selectType as keyof Options]) {
        isChanged = true;
      }
    }

    return isChanged;
  }
}

/** When user defines pre-filter on his Editor/Filter collection */
export function filterCollectionWithOptions<T = any>(
  inputCollection: T[],
  collectionService?: CollectionService,
  collectionFilterBy?: CollectionFilterBy | CollectionFilterBy[],
  collectionOptions?: CollectionOption
): T[] {
  if (collectionFilterBy) {
    const filterBy = collectionFilterBy;
    const filterCollectionBy = collectionOptions?.filterResultAfterEachPass || null;
    return collectionService?.filterCollection(inputCollection, filterBy, filterCollectionBy) || [];
  }
  return inputCollection;
}

/** When user defines pre-sort on his Editor/Filter collection */
export function sortCollectionWithOptions<T = any>(
  inputCollection: T[],
  columnDef: Column,
  collectionService?: CollectionService,
  collectionSortBy?: CollectionSortBy | CollectionSortBy[],
  enableTranslateLabel?: boolean
): T[] {
  if (collectionSortBy) {
    const sortBy = collectionSortBy;
    return collectionService?.sortCollection(columnDef, inputCollection, sortBy, enableTranslateLabel) || [];
  }
  return inputCollection;
}
