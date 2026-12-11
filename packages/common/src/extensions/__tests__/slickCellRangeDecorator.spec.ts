import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { SlickGrid, SlickRange } from '../../core/index.js';
import { SlickCellRangeDecorator } from '../slickCellRangeDecorator.js';

const gridStub = {
  getActiveCell: vi.fn(),
  getActiveCanvasNode: vi.fn(),
  getCellNodeBox: vi.fn(),
} as unknown as SlickGrid;

describe('CellRangeDecorator Plugin', () => {
  let plugin: SlickCellRangeDecorator;

  beforeEach(() => {
    plugin = new SlickCellRangeDecorator(gridStub);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should create the plugin', () => {
    expect(plugin).toBeTruthy();
    expect(plugin.addonOptions).toEqual({
      selectionCssClass: 'slick-range-decorator',
      selectionCss: {
        border: '2px dashed red',
        zIndex: '9999',
        pointerEvents: 'none',
      },
      copyToSelectionCss: {
        border: '2px dashed blue',
        zIndex: '9999',
        pointerEvents: 'none',
      },
      offset: { top: 0, left: 0, height: 1, width: 1 },
    });
  });

  it('should dispose of the addon', () => {
    plugin.init();
    const disposeSpy = vi.spyOn(plugin, 'destroy');
    const hideSpy = vi.spyOn(plugin, 'hide');

    plugin.destroy();
    expect(disposeSpy).toHaveBeenCalled();
    expect(hideSpy).toHaveBeenCalled();
  });

  it('should Show range when called and not return any new position when getCellNodeBox returns null', () => {
    const divContainer = document.createElement('div');
    vi.spyOn(gridStub, 'getActiveCanvasNode').mockReturnValue(divContainer);

    plugin = new SlickCellRangeDecorator(gridStub, { offset: { top: 20, left: 5, width: 12, height: 33 } });
    plugin.show({ fromCell: 1, fromRow: 2, toCell: 3, toRow: 4 } as SlickRange);

    expect(plugin.addonElement!.style.top).toEqual('');
    expect(plugin.addonElement!.style.left).toEqual('');
    expect(plugin.addonElement!.style.height).toEqual('');
    expect(plugin.addonElement!.style.width).toEqual('');
    expect(plugin.addonElement?.style.border).toBe('2px dashed red');
    expect(plugin.addonElement?.style.zIndex).toBe('9999');
    expect(plugin.addonElement?.style.pointerEvents).toBe('none');
  });

  it('should Show range when called and calculate new position when getCellNodeBox returns a cell position', () => {
    const divContainer = document.createElement('div');
    vi.spyOn(gridStub, 'getActiveCanvasNode').mockReturnValue(divContainer);
    vi.spyOn(gridStub, 'getCellNodeBox').mockReturnValue({ top: 25, left: 26, right: 27, bottom: 12 });

    plugin = new SlickCellRangeDecorator(gridStub, { offset: { top: 20, left: 5, width: 12, height: 33 } });
    plugin.show({ fromCell: 1, fromRow: 2, toCell: 3, toRow: 4 } as SlickRange);

    expect(plugin.addonElement!.style.top).toEqual('45px'); // 25 + 20px
    expect(plugin.addonElement!.style.left).toEqual('31px'); // 26 + 5px
    expect(plugin.addonElement!.style.height).toEqual('20px'); // 12 - 25 + 33px
    expect(plugin.addonElement!.style.width).toEqual('13px'); // 27 - 26 + 12px
    expect(plugin.addonElement?.style.border).toBe('2px dashed red');
    expect(plugin.addonElement?.style.zIndex).toBe('9999');
  });

  it('should be able to set selection CSS', () => {
    const setSelectionCss = { border: '2px solid green', zIndex: '9998' } as CSSStyleDeclaration;
    plugin = new SlickCellRangeDecorator(gridStub, { offset: { top: 20, left: 5, width: 12, height: 33 } });
    plugin.setSelectionCss(setSelectionCss);

    expect(plugin.getSelectionCss()).toEqual({ border: '2px solid green', zIndex: '9998' } as CSSStyleDeclaration);
  });

  it('should be able to define different selection CSS and then override them with setSelectionCss()', () => {
    const ctorSelectionCss = { border: '3px solid purple', zIndex: '9997' };
    const setSelectionCss = { border: '2px solid green', zIndex: '9998' } as CSSStyleDeclaration;
    plugin = new SlickCellRangeDecorator(gridStub, {
      offset: { top: 20, left: 5, width: 12, height: 33 },
      selectionCss: ctorSelectionCss,
    });
    plugin.setSelectionCss(setSelectionCss);

    expect(plugin.getSelectionCss()).toEqual(setSelectionCss);
  });

  it('should be able to define different selection CSS', () => {
    const ctorSelectionCss = { border: '3px solid purple', zIndex: '9997' };
    plugin = new SlickCellRangeDecorator(gridStub, {
      offset: { top: 20, left: 5, width: 12, height: 33 },
      selectionCss: ctorSelectionCss,
    });
    plugin.show({ fromCell: 1, fromRow: 2, toCell: 3, toRow: 4 } as SlickRange);

    expect(plugin.addonElement?.style.border).toBe(ctorSelectionCss.border);
    expect(plugin.addonElement?.style.zIndex).toBe(ctorSelectionCss.zIndex);
  });
});
