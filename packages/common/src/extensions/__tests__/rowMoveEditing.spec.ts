import { EventPubSubService } from '@slickgrid-universal/event-pub-sub';
import { afterEach, describe, expect, it } from 'vitest';

import { SlickEditorLock } from '../../core/slickCore.js';
import { SlickGrid } from '../../core/slickGrid.js';
import { InputEditor } from '../../editors/inputEditor.js';
import type { Column } from '../../interfaces/index.js';
import { SlickHybridSelectionModel } from '../slickHybridSelectionModel.js';
import { SlickRowMoveManager } from '../slickRowMoveManager.js';

describe('row dragging with an open editor', () => {
  let grid: SlickGrid;
  let container: HTMLDivElement;
  let manager: SlickRowMoveManager;

  afterEach(() => {
    window.dispatchEvent(new MouseEvent('mouseup'));
    manager?.dispose();
    grid?.destroy();
    container?.remove();
  });

  it.each([
    { cancel: true, valid: true, dragCell: 0, name: 'John', dragging: true, editing: false },
    { cancel: true, valid: false, dragCell: 0, name: 'John', dragging: true, editing: false },
    { cancel: false, valid: true, dragCell: 0, name: 'Edited', dragging: true, editing: false },
    { cancel: false, valid: false, dragCell: 0, name: 'John', dragging: false, editing: true },
    { cancel: true, valid: true, dragCell: 1, name: 'Edited', dragging: false, editing: false },
  ])('handles drag from cell $dragCell with cancel=$cancel and valid=$valid', ({ cancel, valid, dragCell, name, dragging, editing }) => {
    container = document.createElement('div');
    container.style.width = '400px';
    container.style.height = '300px';
    document.body.appendChild(container);
    Object.defineProperty(container, 'clientWidth', { value: 400 });
    Object.defineProperty(container, 'clientHeight', { value: 300 });

    const data = [
      { id: 0, name: 'John' },
      { id: 1, name: 'Jane' },
    ];
    const columns: Column[] = [
      { id: 'name', field: 'name', name: 'Name', editorClass: InputEditor, editor: { model: InputEditor, validator: () => ({ valid, msg: '' }) } },
    ];
    const options = { enableRowMoveManager: true, rowMoveManager: { cancelEditOnDrag: cancel } };
    manager = new SlickRowMoveManager(new EventPubSubService());
    manager.create(columns, options);
    grid = new SlickGrid(container, data, columns, {
      ...options,
      editable: true,
      autoEdit: false,
      editorLock: new SlickEditorLock(),
      devMode: { ownerNodeIndex: 0 },
    });
    grid.setSelectionModel(new SlickHybridSelectionModel({ selectionType: 'row' }));
    manager.init(grid, options.rowMoveManager);
    grid.setActiveCell(0, 1);
    grid.editActiveCell(InputEditor, true);
    grid.getCellEditor()!.setValue!('Edited');

    const cell = grid.getCellNode(1, dragCell)!;
    cell.classList.add('dnd');
    cell.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    cell.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientY: 10 }));

    expect(data[0].name).toBe(name);
    expect(!!grid.getCellEditor()).toBe(editing);
    expect(!!container.querySelector('.slick-reorder-proxy')).toBe(dragging);
  });
});
