import { createDomElement, isObject, isPrimitiveValue } from '@slickgrid-universal/utils';
import autocompleter from 'autocompleter';
import type { AutocompleteItem, AutocompleteResult, AutocompleteSettings } from 'autocompleter';

import {
  addAutocompleteLoadingByOverridingFetch,
  applyAutocompleteRenderer,
  mapAutocompleteLabelValuePairs,
  renderAutocompleteCollectionItem,
  renderAutocompleteCustomItem,
  renderAutocompleteRegularItem,
} from '../commonEditorFilter/commonEditorFilterUtils.js';
import { textValidator } from '../editorValidators/textValidator.js';
import type {
  AutocompleterOption,
  AutocompleteSearchItem,
  CollectionCustomStructure,
  CollectionOverrideArgs,
  Editor,
  EditorArguments,
  EditorValidationResult,
  Locale,
  ValidateOption,
} from '../interfaces/index.js';
import type { TranslaterService } from '../services/translater.service.js';
import { findOrDefault, getDescendantProperty } from '../services/utilities.js';
import { Constants } from './../constants.js';
import { BaseEditorClass } from './baseEditorClass.js';

// minimum length of chars to type before starting to start querying
const MIN_LENGTH = 3;

/*
 * An example of a 'detached' editor.
 * KeyDown events are also handled to provide handling for Tab, Shift-Tab, Esc and Ctrl-Enter.
 */
export class AutocompleterEditor<T extends AutocompleteItem = any> extends BaseEditorClass implements Editor {
  protected _autocompleterOptions!: Partial<AutocompleterOption<T>>;
  protected _currentValue: any;
  protected _defaultTextValue!: string;
  protected _originalValue: any;
  protected _elementCollection!: T[] | null;
  protected _instance?: AutocompleteResult;
  protected _lastInputKeyEvent?: KeyboardEvent;
  protected _lastTriggeredByClearInput = false;
  protected _locales: Locale;
  protected _timer1?: any;
  protected _timer2?: any;

  /** The Editor DOM element */
  protected _editorInputGroupElm!: HTMLDivElement;
  protected _inputElm!: HTMLInputElement;
  protected _closeButtonGroupElm!: HTMLSpanElement;
  protected _clearButtonElm!: HTMLButtonElement;

  /** The translate library */
  protected _translater?: TranslaterService;

  /** The property name for labels in the collection */
  labelName!: string;

  /** The property name for a prefix that can be added to the labels in the collection */
  labelPrefixName!: string;

  /** The property name for a suffix that can be added to the labels in the collection */
  labelSuffixName!: string;

  /** The property name for values in the collection */
  valueName!: string;

  forceUserInput = false;

  /** Final collection displayed in the UI, that is after processing filter/sort/override */
  finalCollection: T[] = [];

  constructor(protected readonly args: EditorArguments) {
    super(args);
    if (this.gridOptions?.translater) {
      this._translater = this.gridOptions.translater;
    }

    // get locales provided by user in forRoot or else use default English locales via the Constants
    this._locales = this.gridOptions?.locales || Constants.locales;
    this.init();
  }

  /** Getter for the Autocomplete Option */
  get autocompleterOptions(): Partial<AutocompleterOption> {
    return this._autocompleterOptions || {};
  }

  /** Getter of the Collection */
  get collection(): T[] {
    return this.columnEditor?.collection ?? [];
  }

  /** Getter for the Editor DOM Element */
  get editorDomElement(): HTMLInputElement {
    return this._inputElm;
  }

  /** Getter for the Final Collection used in the AutoCompleted Source (this may vary from the "collection" especially when providing a customStructure) */
  get elementCollection(): Array<T | CollectionCustomStructure> | null {
    return this._elementCollection;
  }

  /** Getter for the Custom Structure if exist */
  get customStructure(): CollectionCustomStructure | undefined {
    let customStructure = this.columnEditor?.customStructure;
    const columnType = this.columnEditor?.type ?? this.columnDef?.type;
    if (!customStructure && columnType === 'object' && this.columnDef?.dataKey && this.columnDef?.labelKey) {
      customStructure = {
        label: this.columnDef.labelKey,
        value: this.columnDef.dataKey,
      };
    }
    return customStructure;
  }

  /** Getter for the item data context object */
  get dataContext(): T {
    return this.args.item;
  }

  get editorOptions(): AutocompleterOption {
    return { ...this.gridOptions.defaultEditorOptions?.autocompleter, ...this.columnEditor?.options };
  }

  /** Kraaden AutoComplete instance */
  get instance(): AutocompleteResult | undefined {
    return this._instance;
  }

  init(): void {
    this.labelName = this.customStructure?.label ?? 'label';
    this.valueName = this.customStructure?.value ?? 'value';
    this.labelPrefixName = this.customStructure?.labelPrefix ?? 'labelPrefix';
    this.labelSuffixName = this.customStructure?.labelSuffix ?? 'labelSuffix';

    // always render the DOM element, even if user passed a "collectionAsync",
    let newCollection = this.columnEditor.collection;
    if (this.columnEditor?.collectionAsync && !newCollection) {
      newCollection = [];
    }
    // const newCollection = this.columnEditor.collection;
    this.renderDomElement(newCollection);

    // when having a collectionAsync and a collection that is empty, we'll toggle the Editor to disabled,
    // it will be re-enabled when we get the collection filled (in slick-vanilla-bundle on method "updateEditorCollection()")
    if (this.disabled || (this.columnEditor?.collectionAsync && Array.isArray(newCollection) && newCollection.length === 0)) {
      this.disable(true);
    }
  }

  destroy(): void {
    clearTimeout(this._timer1);
    clearTimeout(this._timer2);
    this._bindEventService.unbindAll();
    if (typeof this._instance?.destroy === 'function') {
      this._instance.destroy();
    }
    if (this._elementCollection) {
      this._elementCollection.length = 0;
    }
    this._inputElm?.remove();
  }

  disable(isDisabled = true): void {
    const prevIsDisabled = this.disabled;
    this.disabled = isDisabled;

    if (this._inputElm) {
      if (isDisabled) {
        this._inputElm.disabled = true;

        // clear value when it's newly disabled and not empty
        const currentValue = this.getValue();
        if (prevIsDisabled !== isDisabled && this.args.isCompositeEditor && currentValue !== '') {
          this.clear(true);
        }
      } else {
        this._inputElm.disabled = false;
      }
    }
  }

  focus(): void {
    // always set focus on grid first so that plugin to copy range (SlickCellExternalCopyManager) would still be able to paste at that position
    this.grid.focus('internal');

    if (this._inputElm) {
      this._inputElm.focus();
      this._inputElm.select();
    }
  }

  getValue(): string {
    return this._inputElm.value;
  }

  setValue(inputValue: any, isApplyingValue = false, triggerOnCompositeEditorChange = true): void {
    // if user provided a custom structure, we will serialize the value returned from the object with custom structure
    this._inputElm.value = inputValue?.hasOwnProperty(this.labelName) ? inputValue[this.labelName] : inputValue;

    if (isApplyingValue) {
      this._currentValue = inputValue;
      this._defaultTextValue = typeof inputValue === 'string' ? inputValue : (inputValue?.[this.labelName] ?? '');
      this.applyValueToItem(triggerOnCompositeEditorChange);
    }
  }

  applyValue(item: any, state: any): void {
    let newValue = state;
    const fieldName = this.columnDef?.field;

    if (fieldName !== undefined) {
      // if we have a collection defined, we will try to find the string within the collection and return it
      if (Array.isArray(this.collection) && this.collection.length > 0) {
        newValue = findOrDefault(
          this.collection,
          (collectionItem: any) => {
            if (collectionItem && isObject(state) && collectionItem.hasOwnProperty(this.valueName)) {
              return (
                collectionItem[this.valueName].toString() ===
                (state.hasOwnProperty(this.valueName) && (state as any)[this.valueName].toString())
              );
            } else if (collectionItem && typeof state === 'string' && collectionItem.hasOwnProperty(this.valueName)) {
              return collectionItem[this.valueName].toString() === state;
            }
            return collectionItem?.toString() === state;
          },
          ''
        );
      }

      // validate the value before applying it (if not valid we'll set an empty string)
      const validation = this.validate(null, newValue);
      this.setItemFieldValue(item, fieldName, validation?.valid ? newValue : '');
    }
  }

  isValueChanged(): boolean {
    const elmValue = this._inputElm.value;
    const lastEventKey = this._lastInputKeyEvent?.key;
    if (this.columnEditor?.alwaysSaveOnEnterKey && lastEventKey === 'Enter') {
      return true;
    }
    const isValueChanged =
      !(elmValue === '' && (this._defaultTextValue === null || this._defaultTextValue === undefined)) &&
      elmValue !== this._defaultTextValue;
    return this._lastTriggeredByClearInput || isValueChanged;
  }

  loadValue(item: any): void {
    const fieldName = this.columnDef?.field;

    if (item && fieldName !== undefined) {
      // is the field a complex object, "address.streetNumber"
      const isComplexObject = fieldName?.indexOf('.') > 0;
      const data = isComplexObject ? getDescendantProperty(item, fieldName) : item[fieldName];

      this._currentValue = data;
      this._originalValue = data;
      this._defaultTextValue = typeof data === 'string' ? data : (data?.[this.labelName] ?? '');
      this._inputElm.value = this._defaultTextValue as string;
      this._inputElm.select();
    }
  }

  clear(clearByDisableCommand = false): void {
    if (this._inputElm) {
      this._currentValue = '';
      this._defaultTextValue = '';
      this.setValue('', true); // set the input value and also apply the change to the datacontext item
    }
    this._isValueTouched = true;
    this._lastTriggeredByClearInput = true;

    const compositeEditorOptions = this.args.compositeEditorOptions;
    if (compositeEditorOptions) {
      const shouldDeleteFormValue = !clearByDisableCommand;
      this.handleChangeOnCompositeEditor(null, compositeEditorOptions, 'user', shouldDeleteFormValue);
    } else {
      this.save();
    }
  }

  /**
   * You can reset the input value,
   * when no value is provided it will use the original value to reset (could be useful with Composite Editor Modal with edit/clone)
   */
  reset(value?: any, triggerCompositeEventWhenExist = true, clearByDisableCommand = false): void {
    const inputValue = value ?? this._originalValue ?? '';
    if (this._inputElm) {
      this._currentValue = inputValue;
      this._defaultTextValue = typeof inputValue === 'string' ? inputValue : (inputValue?.[this.labelName] ?? '');
      this._inputElm.value = this._defaultTextValue;
    }
    this.resetTouchedAndNotify(triggerCompositeEventWhenExist, clearByDisableCommand);
  }

  save(): void {
    const validation = this.validate();
    const isValid = validation?.valid ?? false;

    if (this.hasAutoCommitEdit && isValid) {
      // do not use args.commitChanges() as this sets the focus to the next row.
      // also the select list will stay shown when clicking off the grid
      this.grid.getEditorLock().commitCurrentEdit();
    } else {
      const navigateDown = this._lastInputKeyEvent?.key !== 'Enter';
      this.args.commitChanges(navigateDown);
    }
  }

  serializeValue(): any {
    // if you want to add the autocomplete functionality but want the user to be able to input a new option
    if (this._inputElm && this.editorOptions.forceUserInput) {
      const minLength = this.editorOptions?.minLength ?? MIN_LENGTH;
      this._currentValue = this._inputElm.value.length > minLength ? this._inputElm.value : this._currentValue;
    }

    // if user provided a custom structure, we will serialize the value returned from the object with custom structure
    if (
      this.customStructure &&
      this._currentValue &&
      this._currentValue.hasOwnProperty(this.valueName) &&
      this.columnDef?.type !== 'object' &&
      this.columnEditor?.type !== 'object'
    ) {
      return this._currentValue[this.valueName];
    } else if (this._currentValue && this._currentValue.value !== undefined) {
      // when object has a "value" property and its column is set as an Object type, we'll return an object with optional custom structure
      if (this.columnDef?.type === 'object' || this.columnEditor?.type === 'object') {
        return {
          [this.labelName]: this._currentValue.label,
          [this.valueName]: this._currentValue.value,
        };
      }
      return this._currentValue.value;
    }
    // if it falls here it might be that the user provided its own custom item with something else than the regular label/value pair
    // at this point it's only available when user provide a custom template for the autocomplete renderItem callback
    return this._currentValue;
  }

  validate(_targetElm?: any, options?: ValidateOption): EditorValidationResult {
    // when using Composite Editor, we also want to recheck if the field if disabled/enabled since it might change depending on other inputs on the composite form
    if (this.args.isCompositeEditor) {
      this.applyInputUsabilityState();
    }

    // when field is disabled, we can assume it's valid
    if (this.disabled) {
      return { valid: true, msg: '' };
    }

    const val = options?.inputValue ?? this._inputElm?.value;
    return textValidator(val, {
      editorArgs: this.args,
      errorMessage: this.columnEditor.errorMessage,
      minLength: this.columnEditor.minLength,
      maxLength: this.columnEditor.maxLength,
      operatorConditionalType: this.columnEditor.operatorConditionalType,
      required: this.args.isCompositeEditor ? false : this.columnEditor.required,
      validator: this.validator,
    });
  }

  //
  // protected functions
  // ------------------

  // this function should be protected but for unit tests purposes we'll make it public until a better solution is found
  // a better solution would be to get the autocomplete DOM element to work with selection but I couldn't find how to do that in Vitest
  handleSelect(item: AutocompleteSearchItem): boolean {
    if (item !== undefined) {
      const selectedItem = item;
      this._currentValue = selectedItem;
      this._isValueTouched = true;
      const compositeEditorOptions = this.args.compositeEditorOptions;

      // when the user defines a "renderItem" template, then we assume the user defines his own custom structure of label/value pair
      // otherwise we know that the autocomplete lib always require a label/value pair, we can pull them directly
      const hasCustomRenderItemCallback = this.editorOptions?.renderItem ?? false;

      // prettier-ignore
      const itemLabel = typeof selectedItem === 'string' ? selectedItem : (hasCustomRenderItemCallback ? selectedItem[this.labelName] : selectedItem.label);
      this.setValue(itemLabel);

      if (compositeEditorOptions) {
        this.handleChangeOnCompositeEditor(null, compositeEditorOptions);
      } else {
        this.save();
      }

      // if user wants to hook to the "select", he can do via this "onSelect"
      // its signature is purposely similar to the "onSelect" callback + some extra arguments (row, cell, column, dataContext)
      if (typeof this.editorOptions.onSelectItem === 'function') {
        const { row, cell } = this.grid.getActiveCell() || {};
        this.editorOptions.onSelectItem(item, row, cell, this.args.column, this.args.item);
      }

      clearTimeout(this._timer1);
      this._timer1 = setTimeout(() => (this._lastTriggeredByClearInput = false)); // reset flag after a cycle
    }
    return false;
  }

  protected renderRegularItem(item: T): HTMLDivElement {
    return renderAutocompleteRegularItem(item);
  }

  protected renderCustomItem(item: T): HTMLDivElement {
    return renderAutocompleteCustomItem(this._autocompleterOptions?.renderItem?.templateCallback(item) ?? '', this.gridOptions);
  }

  protected renderCollectionItem(item: any): HTMLDivElement {
    return renderAutocompleteCollectionItem(item, this.grid, this.columnEditor?.enableRenderHtml);
  }

  renderDomElement(collection?: any[]): void {
    const columnId = this.columnDef?.id ?? '';
    const placeholder = this.columnEditor?.placeholder ?? '';
    const title = this.columnEditor?.title ?? '';

    this._editorInputGroupElm = createDomElement('div', { className: 'autocomplete-container input-group' });
    const closeButtonGroupElm = createDomElement('span', {
      className: 'input-group-btn input-group-append',
      dataset: { clear: '' },
    });
    this._clearButtonElm = createDomElement('button', { type: 'button', className: 'btn btn-default btn-clear' });
    this._clearButtonElm.appendChild(createDomElement('i', { className: 'sgi icon-clear' }));
    this._inputElm = createDomElement(
      'input',
      {
        type: 'text',
        placeholder,
        title,
        autocomplete: 'off',
        ariaAutoComplete: 'none',
        className: `autocomplete form-control editor-text input-group-editor editor-${columnId}`,
        dataset: { input: '' },
      },
      this._editorInputGroupElm
    );

    // add an empty <span> in order to add loading spinner styling
    this._editorInputGroupElm.appendChild(document.createElement('span'));

    // show clear date button (unless user specifically doesn't want it)
    if (!this.editorOptions?.hideClearButton) {
      closeButtonGroupElm.appendChild(this._clearButtonElm);
      this._editorInputGroupElm.appendChild(closeButtonGroupElm);
      this._bindEventService.bind(this._clearButtonElm, 'click', () => this.clear());
    }

    this._bindEventService.bind(this._inputElm, 'focus', () => this._inputElm?.select());
    this._bindEventService.bind(this._inputElm, 'keydown', ((event: KeyboardEvent & { target: HTMLInputElement }) => {
      this._lastInputKeyEvent = event;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home' || event.key === 'End') {
        event.stopImmediatePropagation();
      }

      // in case the user wants to save even an empty value,
      // we need to subscribe to the onKeyDown event for that use case and clear the current value
      if (event.key === 'Enter' && event.target.value === '' && this.columnEditor.alwaysSaveOnEnterKey) {
        this._currentValue = null;
      }
    }) as EventListener);

    // assign the collection to a temp variable before filtering/sorting the collection
    let finalCollection = collection;

    // user could also override the collection
    if (finalCollection && this.columnEditor?.collectionOverride) {
      const overrideArgs: CollectionOverrideArgs = {
        column: this.columnDef,
        dataContext: this.dataContext,
        grid: this.grid,
        originalCollections: this.collection,
      };
      if (this.args.compositeEditorOptions) {
        const { formValues, modalType } = this.args.compositeEditorOptions;
        overrideArgs.compositeEditorOptions = { formValues, modalType };
      }
      finalCollection = this.columnEditor.collectionOverride(finalCollection, overrideArgs);
    }

    // keep reference of the final collection displayed in the UI
    if (finalCollection) {
      this.finalCollection = finalCollection;
    }

    // the kradeen autocomplete lib only works with label/value pair, make sure that our array is in accordance
    if (Array.isArray(finalCollection)) {
      // prettier-ignore
      finalCollection = mapAutocompleteLabelValuePairs(finalCollection, this.collection.every((x) => isPrimitiveValue(x)), this.labelName, this.valueName, this.labelPrefixName, this.labelSuffixName);

      // keep the final source collection used in the AutoComplete as reference
      this._elementCollection = finalCollection;
    }

    // merge custom autocomplete options with default basic options
    this._autocompleterOptions = {
      input: this._inputElm,
      debounceWaitMs: 200,
      className: `slick-autocomplete ${this.editorOptions?.className ?? ''}`.trim(),
      emptyMsg:
        this.gridOptions.enableTranslate && this._translater?.translate
          ? this._translater.translate('NO_ELEMENTS_FOUND')
          : (this._locales?.TEXT_NO_ELEMENTS_FOUND ?? 'No elements found'),
      customize: (_input, _inputRect, container) => {
        container.style.width = ''; // unset width that was set internally by the Autopleter lib
      },
      onSelect: this.handleSelect.bind(this),
      ...this.editorOptions,
    } as Partial<AutocompleteSettings<any>>;

    // add dark mode CSS class and "render" callback overriding
    // prettier-ignore
    applyAutocompleteRenderer(this._autocompleterOptions, Array.isArray(collection), this.gridOptions?.darkMode, this, this.renderCustomItem, this.renderCollectionItem, this.renderRegularItem);

    // when user passes it's own autocomplete options
    // we still need to provide our own "select" callback implementation
    if (this._autocompleterOptions?.fetch) {
      // add loading class by overriding user's fetch method
      addAutocompleteLoadingByOverridingFetch(this._inputElm, this._autocompleterOptions);

      // create the Kraaden AutoComplete
      this._instance = autocompleter(this._autocompleterOptions as AutocompleteSettings<any>);
    } else {
      this._instance = autocompleter({
        ...this._autocompleterOptions,
        fetch: (searchTerm, updateCallback) => {
          if (finalCollection) {
            // you can also use AJAX requests instead of preloaded data
            // also at this point our collection was already modified, by the previous map, to have the "label" property (unless it's a string)
            updateCallback(
              finalCollection!.filter((c) => {
                const label = (typeof c === 'string' ? c : c?.label) || '';
                return label.toLowerCase().includes(searchTerm.toLowerCase());
              })
            );
          }
        },
      } as AutocompleteSettings<any>);
    }

    this.args.container.appendChild(this._editorInputGroupElm);
    this.columnEditor.onInstantiated?.(this._instance);

    if (!this.args.isCompositeEditor) {
      clearTimeout(this._timer2);
      this._timer2 = setTimeout(() => this.focus(), 50);
    }
  }
}
