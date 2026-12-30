import type { Column, Editor, EditorConstructor, Formatter, GroupTotalsFormatter } from './index.js';

/** Use `editorClass` to override the editor for a cell and `editorAllow` to control whether it opens. */
export type ColumnMetadata = Pick<
  Column,
  'colspan' | 'rowspan' | 'cssClass' | 'editor' | 'editorAllow' | 'editorClass' | 'focusable' | 'formatter' | 'selectable'
>;

/**
 * Provides a powerful way to specify additional informations of data item that can be used customize the grid appearance
 * and handling of a particular data item. The method should return `null` when the item requires no special handling,
 * or an object following the ItemMetadata interface
 */
// properties describing metadata related to the item (e.g. grid row) itself
export interface ItemMetadata {
  /** any attribute types */
  attributes?: any;

  /** One or more (space-separated) CSS classes that will be added to the entire row. */
  cssClasses?: string;

  /** Whether or not any cells in the row can be set as "active". */
  focusable?: boolean;

  /**
   * Row height in pixels, used by SlickGrid's default `rowHeightProvider` when
   * `enableVariableRowHeight` is true.
   * If a custom `rowHeightProvider` is supplied, that callback fully controls row heights and this
   * property is ignored unless the callback reads it explicitly.
   */
  height?: number;

  /** A custom group formatter. */
  formatter?: GroupTotalsFormatter | Formatter;

  /** Whether or not a row or any cells in it can be selected. */
  selectable?: boolean;

  /** column-level metadata */
  columns?: {
    // properties describing metadata related to individual columns
    [colIdOrIdx in string | number]: ColumnMetadata;
  };

  /** Any inline Editor class or Editor constructor, this is mostly used internally by SlickGrid */
  editorClass?: Editor | EditorConstructor | null;

  /** defined when the metadata is defined to be a group */
  isGroup?: boolean;
}
