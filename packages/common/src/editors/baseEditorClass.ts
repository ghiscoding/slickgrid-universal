import { BindingEventService } from '@slickgrid-universal/binding';
import { setDeepValue } from '@slickgrid-universal/utils';

import { SlickEventData } from '../core/slickCore.js';
import { type SlickGrid } from '../core/slickGrid.js';
import type {
  CollectionOverrideArgs,
  Column,
  ColumnEditor,
  CompositeEditorOption,
  EditorArguments,
  EditorValidationResult,
  EditorValidator,
  GridOption,
} from './../interfaces/index.js';

/*
 * An example of a 'detached' editor.
 * KeyDown events are also handled to provide handling for Tab, Shift-Tab, Esc and Ctrl-Enter.
 */
export abstract class BaseEditorClass {
  protected _bindEventService: BindingEventService;
  protected _isValueTouched = false;
  /** is the Editor disabled? */
  disabled = false;

  /** SlickGrid Grid object */
  protected grid: SlickGrid;

  /** Grid options */
  protected gridOptions: GridOption;

  constructor(protected readonly args: EditorArguments) {
    this.grid = args.grid;
    this.gridOptions = (this.grid.getOptions() || {}) as GridOption;
    this._bindEventService = new BindingEventService();
  }

  /** Get Column Definition object */
  get columnDef(): Column {
    return this.args.column;
  }

  /** Get Column Editor object */
  get columnEditor(): ColumnEditor {
    return this.columnDef?.editor || ({} as ColumnEditor);
  }

  /** Getter for the item data context object */
  get dataContext(): any {
    return this.args.item;
  }

  protected createCollectionOverrideArgs(originalCollections: any[]): CollectionOverrideArgs {
    const overrideArgs: CollectionOverrideArgs = {
      column: this.columnDef,
      dataContext: this.dataContext,
      grid: this.grid,
      originalCollections,
    };
    if (this.args.compositeEditorOptions) {
      const { formValues, modalType } = this.args.compositeEditorOptions;
      overrideArgs.compositeEditorOptions = { formValues, modalType };
    }
    return overrideArgs;
  }

  get hasAutoCommitEdit(): boolean {
    return this.gridOptions.autoCommitEdit ?? false;
  }

  /** Get the Validator function, can be passed in Editor property or Column Definition */
  get validator(): EditorValidator | undefined {
    return this.columnEditor?.validator ?? this.columnDef?.validator;
  }

  abstract applyValue(item: any, state: any): void;
  abstract disable(isDisabled?: boolean): void;
  abstract serializeValue(): any;
  abstract validate(targetElm?: any, options?: any): EditorValidationResult;

  isValueTouched(): boolean {
    return this._isValueTouched;
  }

  show(): void {
    if (this.args.isCompositeEditor) {
      // when it's a Composite Editor, we'll check if the Editor is editable (by checking onBeforeEditCell) and if not Editable we'll disable the Editor
      this.applyInputUsabilityState();
    }
  }

  save(): void {
    // always validate first, even without auto-commit, since validation can update the editor state (e.g. Composite Editor usability)
    if (this.validate()?.valid && this.hasAutoCommitEdit) {
      // do not use args.commitChanges() as this sets the focus to the next row.
      // also the select list will stay shown when clicking off the grid
      this.grid.getEditorLock().commitCurrentEdit();
    } else {
      this.args.commitChanges();
    }
  }

  // --
  // protected functions
  // ------------------

  /** when it's a Composite Editor, we'll check if the Editor is editable (by checking onBeforeEditCell) and if not Editable we'll disable the Editor */
  protected applyInputUsabilityState(): void {
    this.disable(this.checkInputUsabilityState() === false);
  }

  /** apply the editor value to the item and, when it's a Composite Editor, optionally trigger a change for it */
  protected applyValueToItem(triggerOnCompositeEditorChange: boolean): void {
    this.applyValue(this.args.item, this.serializeValue());
    const compositeEditorOptions = this.args.compositeEditorOptions;
    if (compositeEditorOptions && triggerOnCompositeEditorChange) {
      this.handleChangeOnCompositeEditor(null, compositeEditorOptions, 'system');
    }
  }

  /** reset the touched flag and, when it's a Composite Editor, optionally trigger a change for it */
  protected resetTouchedAndNotify(triggerCompositeEventWhenExist: boolean, clearByDisableCommand: boolean): void {
    this._isValueTouched = false;
    const compositeEditorOptions = this.args.compositeEditorOptions;
    if (compositeEditorOptions && triggerCompositeEventWhenExist) {
      this.handleChangeOnCompositeEditor(null, compositeEditorOptions, 'user', !clearByDisableCommand);
    }
  }

  /**
   * Set a value on the item by its field name, which could be a complex object (e.g. "address.streetNumber"),
   * in which case the user could override the object path (where the editable object is located) via `complexObjectPath`
   */
  protected setItemFieldValue(item: any, fieldName: string, newValue: any): void {
    if (fieldName.indexOf('.') > 0) {
      setDeepValue(item, this.columnEditor?.complexObjectPath ?? fieldName, newValue);
    } else if (item && fieldName) {
      item[fieldName] = newValue;
    }
  }

  /** when it's a Composite Editor, we'll check if the Editor is editable (by checking onBeforeEditCell) and if not Editable we'll disable the Editor */
  protected checkInputUsabilityState(): boolean {
    const activeCell = this.grid.getActiveCell();
    const isCellEditable = this.grid.onBeforeEditCell
      .notify({
        ...activeCell,
        item: this.dataContext,
        column: this.args.column,
        grid: this.grid,
        target: 'composite',
        compositeEditorOptions: this.args.compositeEditorOptions,
      })
      .getReturnValue();
    return isCellEditable;
  }

  protected handleChangeOnCompositeEditor(
    event: Event | null,
    compositeEditorOptions: CompositeEditorOption,
    triggeredBy: 'user' | 'system' = 'user',
    isCalledByClearValue = false
  ): void {
    const newValue = this.serializeValue();

    // when valid, we'll also apply the new value to the dataContext item object
    if (this.validate().valid) {
      this.applyValue(this.dataContext, newValue);
    }
    this.applyValue(compositeEditorOptions.formValues, newValue);

    const activeCell = this.grid.getActiveCell();
    const column = this.args.column;
    const columnId = this.columnDef?.id ?? '';
    const item = this.dataContext;
    const grid = this.grid;

    const isExcludeDisabledFieldFormValues = this.gridOptions?.compositeEditorOptions?.excludeDisabledFieldFormValues ?? false;
    if (
      isCalledByClearValue ||
      (this.disabled &&
        isExcludeDisabledFieldFormValues &&
        Object.prototype.hasOwnProperty.call(compositeEditorOptions.formValues, columnId))
    ) {
      delete compositeEditorOptions.formValues[columnId]; // when the input is disabled we won't include it in the form result object
    }
    grid.onCompositeEditorChange.notify(
      {
        ...activeCell,
        item,
        grid,
        column,
        formValues: compositeEditorOptions.formValues,
        editors: compositeEditorOptions.editors,
        triggeredBy,
      },
      new SlickEventData(event)
    );
  }
}
