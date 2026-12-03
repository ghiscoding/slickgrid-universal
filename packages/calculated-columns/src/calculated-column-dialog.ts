import { createDomElement } from '@slickgrid-universal/common';

let nextDialogId = 0;

/** Create an independent dialog for each grid instance. */
export function createCalculatedColumnDialog(): HTMLDialogElement {
  const prefix = `slick-calculated-column-${++nextDialogId}`;
  const titleId = `${prefix}-dialog-title`;
  const nameId = `${prefix}-name`;
  const typeId = `${prefix}-type`;
  const expressionId = `${prefix}-expression`;
  const autocompleteId = `${expressionId}-autocomplete`;
  const errorId = `${expressionId}-error`;
  const fieldClass = 'slick-calculated-column-field';
  const buttonClass = 'slick-calculated-column-button';

  const dialog = createDomElement('dialog', { className: 'slick-calculated-column-dialog' });
  dialog.setAttribute('aria-labelledby', titleId);
  const form = createDomElement('form', null, dialog);
  const heading = createDomElement('header', { className: 'slick-calculated-column-heading' }, form);
  createDomElement('h4', { id: titleId }, heading);
  createDomElement(
    'button',
    {
      type: 'button',
      className: 'slick-calculated-column-close',
      ariaLabel: 'Close',
      dataset: { i18nAria: 'CALCULATED_COLUMN_CLOSE', closeDialog: '' },
      textContent: '×',
    },
    heading
  );

  const body = createDomElement('div', { className: 'slick-calculated-column-body' }, form);
  const fields = createDomElement('div', { className: 'slick-calculated-column-fields' }, body);
  const nameField = createDomElement('div', { className: fieldClass }, fields);
  createDomElement('label', { htmlFor: nameId, dataset: { i18n: 'CALCULATED_COLUMN_TITLE' }, textContent: 'Title' }, nameField);
  createDomElement('input', { id: nameId, name: 'columnName', autocomplete: 'off', autofocus: true, required: true }, nameField);

  const typeField = createDomElement('div', { className: fieldClass }, fields);
  createDomElement('label', { htmlFor: typeId, dataset: { i18n: 'CALCULATED_COLUMN_TYPE' }, textContent: 'Type' }, typeField);
  const typeSelect = createDomElement('select', { id: typeId, name: 'columnType' }, typeField);
  for (const [value, label] of [
    ['number', 'Number'],
    ['currency', 'Currency'],
    ['percentage', 'Percentage'],
    ['text', 'Text'],
  ]) {
    createDomElement('option', { value, dataset: { i18n: `CALCULATED_COLUMN_${value.toUpperCase()}` }, textContent: label }, typeSelect);
  }

  const expressionField = createDomElement('div', { className: fieldClass }, body);
  createDomElement(
    'label',
    { htmlFor: expressionId, dataset: { i18n: 'CALCULATED_COLUMN_EXPRESSION' }, textContent: 'Expression' },
    expressionField
  );
  const expressionInput = createDomElement('div', { className: 'slick-calculated-column-expression-input' }, expressionField);
  createDomElement(
    'div',
    { className: 'slick-calculated-column-expression-mirror', dataset: { expressionMirror: '' }, ariaHidden: 'true' },
    expressionInput
  );
  createDomElement(
    'div',
    {
      id: autocompleteId,
      className: 'slick-calculated-column-autocomplete',
      dataset: { expressionAutocomplete: '', i18nAria: 'CALCULATED_COLUMN_SUGGESTIONS' },
      role: 'listbox',
      ariaLabel: 'Expression suggestions',
      hidden: true,
    },
    expressionInput
  );
  const textarea = createDomElement(
    'textarea',
    {
      id: expressionId,
      name: 'expression',
      rows: 4,
      placeholder: '[revenue] - [cost]',
      ariaInvalid: 'false',
      ariaAutoComplete: 'list',
      ariaHasPopup: 'listbox',
      ariaExpanded: 'false',
      required: true,
    },
    expressionInput
  );
  textarea.setAttribute('spellcheck', 'false');
  textarea.setAttribute('aria-describedby', errorId);
  textarea.setAttribute('aria-controls', autocompleteId);
  createDomElement(
    'p',
    {
      id: errorId,
      className: 'slick-calculated-column-expression-error',
      dataset: { expressionError: '' },
      hidden: true,
      ariaLive: 'polite',
      ariaAtomic: 'true',
    },
    body
  );

  const pickers = createDomElement(
    'div',
    {
      className: 'slick-calculated-column-pickers',
      role: 'group',
      ariaLabel: 'Insert into expression',
      dataset: { i18nAria: 'CALCULATED_COLUMN_INSERT_GROUP' },
    },
    body
  );
  createDomElement('span', { dataset: { i18n: 'CALCULATED_COLUMN_INSERT' }, textContent: 'Insert' }, pickers);
  for (const [value, label] of [
    ['columns', 'Columns'],
    ['functions', 'Functions'],
    ['operators', 'Operators'],
  ]) {
    const details = createDomElement('details', { dataset: { expressionPicker: value } }, pickers);
    details.setAttribute('name', 'calculated-expression-picker');
    createDomElement(
      'summary',
      { className: buttonClass, dataset: { i18n: `CALCULATED_COLUMN_${value.toUpperCase()}` }, textContent: label },
      details
    );
    createDomElement('div', { className: 'slick-calculated-column-options' }, details);
  }

  const footer = createDomElement('div', { className: 'slick-calculated-column-footer' }, form);
  createDomElement(
    'button',
    { type: 'button', className: buttonClass, dataset: { i18n: 'CANCEL', closeDialog: '' }, textContent: 'Cancel' },
    footer
  );
  createDomElement(
    'button',
    { type: 'submit', className: `${buttonClass} slick-calculated-column-save`, dataset: { i18n: 'SAVE' }, textContent: 'Save' },
    footer
  );

  return dialog;
}
