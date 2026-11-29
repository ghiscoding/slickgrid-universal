let nextDialogId = 0;

/** Create an independent dialog for each grid instance. */
export function createCalculatedColumnDialog(): HTMLDialogElement {
  const dialog = document.createElement('dialog');
  const prefix = `slick-calculated-column-${++nextDialogId}`;
  dialog.className = 'slick-calculated-column-dialog';
  dialog.setAttribute('aria-labelledby', `${prefix}-dialog-title`);
  dialog.innerHTML = `
<form>
  <header class="slick-calculated-column-heading">
    <h4 id="${prefix}-dialog-title"></h4>
    <button type="button" class="slick-calculated-column-close" aria-label="Close" data-i18n-aria="CALCULATED_COLUMN_CLOSE" data-close-dialog>×</button>
  </header>
  <div class="slick-calculated-column-body">
    <div class="slick-calculated-column-fields">
      <div class="slick-calculated-column-field">
        <label for="${prefix}-name" data-i18n="CALCULATED_COLUMN_TITLE">Title</label>
        <input id="${prefix}-name" name="columnName" autocomplete="off" autofocus required />
      </div>
      <div class="slick-calculated-column-field">
        <label for="${prefix}-type" data-i18n="CALCULATED_COLUMN_TYPE">Type</label>
        <select id="${prefix}-type" name="columnType">
          <option value="number" data-i18n="CALCULATED_COLUMN_NUMBER">Number</option>
          <option value="currency" data-i18n="CALCULATED_COLUMN_CURRENCY">Currency</option>
          <option value="percentage" data-i18n="CALCULATED_COLUMN_PERCENTAGE">Percentage</option>
          <option value="text" data-i18n="CALCULATED_COLUMN_TEXT">Text</option>
        </select>
      </div>
    </div>
    <div class="slick-calculated-column-field">
        <label for="${prefix}-expression" data-i18n="CALCULATED_COLUMN_EXPRESSION">Expression</label>
      <div class="slick-calculated-column-expression-input">
        <div class="slick-calculated-column-expression-mirror" data-expression-mirror aria-hidden="true"></div>
        <div
          id="${prefix}-expression-autocomplete"
          class="slick-calculated-column-autocomplete"
          data-expression-autocomplete
          role="listbox"
          aria-label="Expression suggestions"
          data-i18n-aria="CALCULATED_COLUMN_SUGGESTIONS"
          hidden
        ></div>
        <textarea
          id="${prefix}-expression"
          name="expression"
          rows="4"
          spellcheck="false"
          placeholder="[revenue] - [cost]"
          aria-invalid="false"
          aria-describedby="${prefix}-expression-error"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded="false"
          aria-controls="${prefix}-expression-autocomplete"
          required
        ></textarea>
      </div>
    </div>
    <p id="${prefix}-expression-error" class="slick-calculated-column-expression-error" data-expression-error hidden aria-live="polite" aria-atomic="true"></p>
    <div class="slick-calculated-column-pickers" role="group" aria-label="Insert into expression" data-i18n-aria="CALCULATED_COLUMN_INSERT_GROUP">
      <span data-i18n="CALCULATED_COLUMN_INSERT">Insert</span>
      <details name="calculated-expression-picker" data-expression-picker="columns">
        <summary class="slick-calculated-column-button" data-i18n="CALCULATED_COLUMN_COLUMNS">Columns</summary>
        <div class="slick-calculated-column-options"></div>
      </details>
      <details name="calculated-expression-picker" data-expression-picker="functions">
        <summary class="slick-calculated-column-button" data-i18n="CALCULATED_COLUMN_FUNCTIONS">Functions</summary>
        <div class="slick-calculated-column-options"></div>
      </details>
      <details name="calculated-expression-picker" data-expression-picker="operators">
        <summary class="slick-calculated-column-button" data-i18n="CALCULATED_COLUMN_OPERATORS">Operators</summary>
        <div class="slick-calculated-column-options"></div>
      </details>
    </div>
  </div>
  <div class="slick-calculated-column-footer">
    <button type="button" class="slick-calculated-column-button" data-i18n="CANCEL" data-close-dialog>Cancel</button>
    <button type="submit" class="slick-calculated-column-button slick-calculated-column-save" data-i18n="SAVE">Save</button>
  </div>
</form>
  `;
  return dialog;
}
