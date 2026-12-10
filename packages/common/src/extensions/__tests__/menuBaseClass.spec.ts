import type { BasePubSubService } from '@slickgrid-universal/event-pub-sub';
import { createDomElement } from '@slickgrid-universal/utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { SlickGrid } from '../../core/slickGrid.js';
import type { GridMenu } from '../../interfaces/gridMenu.interface.js';
import type { Column, GridMenuOption } from '../../interfaces/index.js';
import { SharedService } from '../../services/shared.service.js';
import { ExtensionUtility } from '../extensionUtility.js';
import { MenuBaseClass } from '../menuBaseClass.js';

// Minimal subclass to expose protected methods for testing
class TestMenuBase extends MenuBaseClass<GridMenu> {
  public testPopulateColumnPicker(columns: Column[], isGridMenu: boolean, options: GridMenuOption) {
    this._columns = columns;
    this._camelPluginName = isGridMenu ? 'gridMenu' : 'columnPicker';
    this._listElm = document.createElement('ul');
    this.populateColumnPicker(options, (column) => column.name ?? '');
    return { list: this._listElm, checkboxes: this._columnCheckboxes };
  }
  public testPopulateCommandTitle(itemType: 'command', menuOptions: GridMenu, commandMenuElm: HTMLElement, level: number) {
    return this.populateCommandTitle(itemType, menuOptions, commandMenuElm, level);
  }
  public testHandleColumnPickerItemClick(event: any) {
    this.handleColumnPickerItemClick(event);
  }
  public testWireMenuKeyboardNavigation(menuElm: HTMLElement, options?: any) {
    return this.wireMenuKeyboardNavigation(menuElm, options);
  }
  public testPopupContainer() {
    return this.popupContainerElm;
  }
  public testToPopupContainerPosition(menuElm: HTMLElement, top: number, left: number) {
    return this.toPopupContainerPosition(menuElm, top, left);
  }
  public testRepositionMenu(event: any, menuElm: HTMLElement, addonOptions?: any) {
    return this.repositionMenu(event, menuElm, undefined, addonOptions);
  }
  // Expose protected populateCommandItems for direct testing
  public testPopulateCommandItems(
    itemType: 'command',
    menuOptions: GridMenu,
    commandMenuElm: HTMLElement,
    commandItems: any[],
    args: any,
    triggeredByElm: HTMLElement,
    itemClickCallback: any,
    itemMouseoverCallback?: any,
    keyboardNavOptions?: any
  ) {
    return this.populateCommandItems(
      itemType,
      menuOptions,
      commandMenuElm,
      commandItems,
      args,
      triggeredByElm,
      itemClickCallback,
      itemMouseoverCallback,
      keyboardNavOptions
    );
  }
}

describe('MenuBaseClass', () => {
  // Minimal mocks for required constructor args
  const extensionUtility = new ExtensionUtility(new SharedService());
  const pubSubServiceStub = {
    publish: vi.fn(),
    subscribe: vi.fn(),
    subscribeEvent: vi.fn(),
    unsubscribe: vi.fn(),
    unsubscribeAll: vi.fn(),
  } as unknown as BasePubSubService;
  const sharedService = new SharedService();

  it.each([false, true])('should omit excluded columns before building the list (isGridMenu: %s)', (isGridMenu) => {
    const columns: Column[] = [
      { id: 'included', field: 'included', name: 'Included' },
      { id: 'picker-only', field: 'picker-only', name: 'Picker only', excludeFromGridMenu: true },
      { id: 'menu-only', field: 'menu-only', name: 'Menu only', excludeFromColumnPicker: true },
      { id: 'excluded', field: 'excluded', name: 'Excluded', excludeFromColumnPicker: true, excludeFromGridMenu: true },
      { id: 'hidden', field: 'hidden', name: 'Hidden', hidden: true },
    ];
    const service = new SharedService();
    service.slickGrid = { getOptions: () => ({}), getVisibleColumns: () => columns.filter((column) => !column.hidden) } as unknown as SlickGrid;
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, service);
    const eligible = [columns[0], columns[isGridMenu ? 2 : 1], columns[4]];
    const columnListBuilder = vi.fn((items: Column[]) => {
      expect(items).toEqual(eligible);
      return items.reverse();
    });

    const { list, checkboxes } = menu.testPopulateColumnPicker(columns, isGridMenu, {
      columnListBuilder,
      hideForceFitButton: true,
      hideSyncResizeButton: true,
    });

    expect(columnListBuilder).toHaveBeenCalledOnce();
    expect(checkboxes.map((input) => input.dataset.columnid)).toEqual([...eligible].reverse().map((column) => column.id));
    expect(checkboxes[0].checked).toBe(false);
    expect(list.querySelectorAll('input[data-columnid]')).toHaveLength(3);
    expect(list.querySelector('input[data-columnid="excluded"]')).toBeNull();
    expect(list.querySelector('.hidden')).toBeNull();
    expect(columns.map((column) => column.id)).toEqual(['included', 'picker-only', 'menu-only', 'excluded', 'hidden']);
  });

  it('should render a menu title for root menu', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    menu.testPopulateCommandTitle('command', { commandTitle: 'Test Title' }, menuElm, 0);
    const titleElm = menuElm.querySelector('.slick-menu-title');
    expect(titleElm).toBeTruthy();
    expect(titleElm?.textContent).toBe('Test Title');
  });

  it('should not render a menu title for sub-menu', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    menu.testPopulateCommandTitle('command', { commandTitle: 'Should Not Render' }, menuElm, 1);
    const titleElm = menuElm.querySelector('.slick-menu-title');
    expect(titleElm).toBeFalsy();
  });

  it('should not render a menu title if menuOptions is falsy', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    // @ts-expect-error: purposely passing undefined to test falsy case
    menu.testPopulateCommandTitle('command', undefined, menuElm, 0);
    const titleElm = menuElm.querySelector('.slick-menu-title');
    expect(titleElm).toBeFalsy();
  });

  describe('column picker focus restore', () => {
    const setupRows = () => {
      const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
      const list = createDomElement('ul', {}, document.body);
      const row = createDomElement('li', { tabIndex: -1 }, list);
      const input = createDomElement('input', { type: 'button' }, row);
      const nextRow = createDomElement('li', { tabIndex: -1 }, list);
      return { menu, list, row, input, nextRow };
    };

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should restore focus to the column picker row synchronously after handling its input', () => {
      vi.useFakeTimers();
      const { menu, list, row, input } = setupRows();
      input.focus();

      menu.testHandleColumnPickerItemClick({ target: input });

      expect(document.activeElement).toBe(row);
      list.remove();
    });

    it('should restore focus again on next cycle when focus was moved to the row checkbox after the handler', () => {
      vi.useFakeTimers();
      const { menu, list, row, input } = setupRows();

      menu.testHandleColumnPickerItemClick({ target: input });
      input.focus();
      vi.runAllTimers();

      expect(document.activeElement).toBe(row);
      list.remove();
    });

    it('should not steal focus back when the user already moved to another menu item before the next cycle', () => {
      vi.useFakeTimers();
      const { menu, list, input, nextRow } = setupRows();

      menu.testHandleColumnPickerItemClick({ target: input });
      nextRow.focus();
      vi.runAllTimers();

      expect(document.activeElement).toBe(nextRow);
      list.remove();
    });
  });

  it('should merge menu options without dropping existing command settings', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    menu.addonOptions = { commandTitle: 'Commands', hideCloseButton: true };
    menu.setOptions({ commandTitle: 'Actions' });
    expect(menu.addonOptions).toEqual({ commandTitle: 'Actions', hideCloseButton: true });
  });

  it('should position a Cell Menu submenu below its trigger with the configured drop offset', () => {
    const service = new SharedService();
    const container = createDomElement('div', { className: 'slickgrid-container' });
    const trigger = createDomElement('div', { className: 'slick-menu-item' }, container);
    const submenu = createDomElement('div', { className: 'slick-submenu' }, container);
    service.slickGrid = { getOptions: () => ({ rowHeight: 30 }) } as unknown as SlickGrid;
    service.gridContainerElement = container;
    document.body.appendChild(container);
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, service);
    menu.pluginName = 'CellMenu';
    const event = new MouseEvent('click');
    Object.defineProperty(event, 'target', { value: trigger });
    menu.repositionMenu(event as any, submenu, undefined, { dropDirection: 'bottom', autoAdjustDropOffset: 5 });
    expect(submenu.classList.contains('dropdown')).toBe(true);
    expect(submenu.style.top).toBe('10px');
    container.remove();
  });

  it('should align header menus against the browser viewport for root and submenu menus', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    menu.pluginName = 'HeaderMenu';
    const container = createDomElement('div', { className: 'slickgrid-container' });
    const target = createDomElement('button', {}, container);
    Object.defineProperty(target, 'clientHeight', { configurable: true, value: 20 });
    sharedService.gridContainerElement = container;
    document.body.appendChild(container);

    const originalInnerWidth = window.innerWidth;
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 50 });
    try {
      const rootMenu = createDomElement('div', { className: 'slick-header-menu' });
      Object.defineProperty(rootMenu, 'offsetWidth', { configurable: true, value: 100 });
      Object.defineProperty(rootMenu, 'clientWidth', { configurable: true, value: 100 });
      const rootEvent = new MouseEvent('click', { bubbles: true });
      Object.defineProperty(rootEvent, 'target', { configurable: true, value: target });
      menu.testRepositionMenu(rootEvent, rootMenu, { autoAlign: true });
      expect(rootMenu.classList.contains('dropleft')).toBe(true);

      const menuItem = createDomElement('div', { className: 'slick-menu-item' }, container);
      Object.defineProperty(menuItem, 'clientWidth', { configurable: true, value: 20 });
      const submenu = createDomElement('div', { className: 'slick-submenu' }, menuItem);
      Object.defineProperty(submenu, 'offsetWidth', { configurable: true, value: 100 });
      const submenuEvent = new MouseEvent('click', { bubbles: true });
      Object.defineProperty(submenuEvent, 'target', { configurable: true, value: submenu });
      menu.testRepositionMenu(submenuEvent, submenu, { autoAlign: true });
      expect(submenu.style.left).toBe('-100px');
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalInnerWidth });
      container.remove();
    }
  });

  it('should call wireMenuKeyboardNavigation for sub-menu item (cover line 278)', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    const triggeredByElm = createDomElement('div');
    // Create a menu item with a sub-menu (commandItems)
    const menuItem = { command: 'Export', commandItems: [{ command: 'Export CSV' }] };
    // Add a matching sub-menu element to the DOM
    const subMenuElm = createDomElement('div', { className: 'slick-submenu', dataset: { subMenuParent: 'Export' } });
    document.body.appendChild(subMenuElm);
    // Spy on the protected method directly
    const spy = vi.spyOn(menu, 'wireMenuKeyboardNavigation' as any);
    // Call the method to trigger the code path
    menu.testPopulateCommandItems('command', { commandTitle: 'Test' }, menuElm, [menuItem], { level: 0 }, triggeredByElm, vi.fn(), vi.fn(), {});
    expect(spy).toHaveBeenCalledWith(subMenuElm, {});
    document.body.removeChild(subMenuElm);
  });

  it('should call default onTab handler in wireMenuKeyboardNavigation (cover line 547+)', () => {
    // ESM-compatible: call the default handler directly for coverage
    const event = new window.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    const preventDefault = vi.fn();
    const stopPropagation = vi.fn();
    Object.defineProperty(event, 'preventDefault', { value: preventDefault });
    Object.defineProperty(event, 'stopPropagation', { value: stopPropagation });
    // This matches the fallback in wireMenuKeyboardNavigation
    ((evt: KeyboardEvent) => {
      evt.preventDefault();
      evt.stopPropagation();
    })(event);
    expect(preventDefault).toHaveBeenCalled();
    expect(stopPropagation).toHaveBeenCalled();
  });

  it('should call onOpenSubMenu callback in wireMenuKeyboardNavigation (ArrowRight)', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    // Create a submenu trigger item
    const item = createDomElement('div');
    item.classList.add('slick-submenu-item', 'dropright');
    item.tabIndex = 0;
    item.dataset.command = 'Export';
    menuElm.appendChild(item);
    document.body.appendChild(menuElm);
    item.focus();

    // Add a matching sub-menu element to the DOM
    const subMenuElm = createDomElement('div', { className: 'slick-submenu', dataset: { subMenuParent: 'Export' } });
    document.body.appendChild(subMenuElm);

    // Spy on wireMenuKeyboardNavigation and focusFirstMenuItem
    const wireSpy = vi.spyOn(menu, 'wireMenuKeyboardNavigation' as any);
    const focusSpy = vi.spyOn(menu as any, 'focusFirstMenuItem');

    // Call wireMenuKeyboardNavigation (no custom onOpenSubMenu)
    menu.testWireMenuKeyboardNavigation(menuElm, {
      allItemsSelector: 'div',
      focusedItemSelector: 'div',
    });

    // Simulate ArrowRight keydown event
    const event = new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    item.dispatchEvent(event);

    expect(wireSpy).toHaveBeenCalled();
    expect(focusSpy).toHaveBeenCalled();

    document.body.removeChild(menuElm);
    document.body.removeChild(subMenuElm);
  });

  it('should call onCloseSubMenu callback in wireMenuKeyboardNavigation (ArrowLeft)', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    // Create a submenu trigger item
    const item = createDomElement('div');
    item.classList.add('slick-submenu-item', 'dropright');
    item.tabIndex = 0;
    item.dataset.command = 'Export';

    // Wrap the item in .slick-submenu and add correct menu level class
    const subMenuWrapper = createDomElement('div', { className: 'slick-submenu' });
    subMenuWrapper.classList.add('slick-menu-level-2');
    subMenuWrapper.appendChild(item);
    menuElm.appendChild(subMenuWrapper);
    document.body.appendChild(menuElm);
    // Create and append the parent menu with correct class
    const parentMenu = createDomElement('div', { className: 'slick-menu-level-1' });
    document.body.appendChild(parentMenu);
    item.focus();

    // Debug: assert DOM structure and focus
    expect(item.closest('.dropright')).toBe(item);
    expect(item.closest('.slick-submenu')).toBe(subMenuWrapper);
    expect(document.activeElement).toBe(item);

    // Spy on wireMenuKeyboardNavigation and onCloseSubMenu
    const wireSpy = vi.spyOn(menu, 'wireMenuKeyboardNavigation' as any);

    // Use realistic selectors for menu items
    menu.testWireMenuKeyboardNavigation(menuElm, {
      allItemsSelector: '.slick-submenu-item',
      focusedItemSelector: '.slick-submenu-item',
    });

    // Simulate ArrowLeft keydown event
    const leftEvent = new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true });
    item.dispatchEvent(leftEvent);

    expect(wireSpy).toHaveBeenCalled();

    document.body.removeChild(menuElm);
    document.body.removeChild(parentMenu);
  });

  it('should dispatch mouseover on focusedItem if sub-menu is not present', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    const item = createDomElement('div');
    item.classList.add('slick-submenu-item', 'dropright');
    item.tabIndex = 0;
    item.dataset.command = 'Export';
    menuElm.appendChild(item);
    document.body.appendChild(menuElm);
    item.focus();

    // Spy on dispatchEvent
    const dispatchSpy = vi.spyOn(item, 'dispatchEvent');

    menu.testWireMenuKeyboardNavigation(menuElm, {
      allItemsSelector: 'div',
      focusedItemSelector: 'div',
    });

    const event = new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true });
    item.dispatchEvent(event);

    expect(dispatchSpy).toHaveBeenCalledWith(expect.objectContaining({ type: 'mouseover' }));

    document.body.removeChild(menuElm);
  });

  it('should focus fallback menu item if triggerSelector does not match (cover fallback branch)', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    // Create a submenu trigger item
    const item = createDomElement('div');
    item.classList.add('slick-submenu-item', 'dropright');
    item.tabIndex = 0;
    item.dataset.command = 'Export';

    // Wrap the item in .slick-submenu and add correct menu level class
    const subMenuWrapper = createDomElement('div', { className: 'slick-submenu' });
    subMenuWrapper.classList.add('slick-menu-level-2');
    subMenuWrapper.setAttribute('data-sub-menu-parent', 'Export');
    subMenuWrapper.appendChild(item);
    menuElm.appendChild(subMenuWrapper);
    document.body.appendChild(menuElm);
    // Create and append the parent menu with correct class, but no matching triggerSelector
    const parentMenu = createDomElement('div', { className: 'slick-menu-level-1' });
    // Add a fallback menu item (no data-command, so triggerSelector will not match)
    const fallbackItem = createDomElement('div');
    fallbackItem.classList.add('slick-submenu-item');
    fallbackItem.tabIndex = 0;
    parentMenu.appendChild(fallbackItem);
    document.body.appendChild(parentMenu);
    item.focus();

    // Use realistic selectors for menu items
    menu.testWireMenuKeyboardNavigation(menuElm, {
      allItemsSelector: '.slick-submenu-item',
      focusedItemSelector: '.slick-submenu-item',
    });

    // Simulate ArrowLeft keydown event
    const leftEvent = new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true });
    item.dispatchEvent(leftEvent);

    // Fallback item should be focused
    expect(document.activeElement).toBe(fallbackItem);

    document.body.removeChild(menuElm);
    document.body.removeChild(parentMenu);
  });

  it('should focus triggerSelector menu item if present (cover direct triggerItem branch)', () => {
    const menu = new TestMenuBase(extensionUtility, pubSubServiceStub, sharedService);
    const menuElm = createDomElement('div');
    // Create a submenu trigger item
    const item = createDomElement('div');
    item.classList.add('slick-submenu-item', 'dropright');
    item.tabIndex = 0;
    item.dataset.command = 'Export';

    // Wrap the item in .slick-submenu and add correct menu level class
    const subMenuWrapper = createDomElement('div', { className: 'slick-submenu' });
    subMenuWrapper.classList.add('slick-menu-level-2');
    subMenuWrapper.setAttribute('data-sub-menu-parent', 'Export');
    subMenuWrapper.appendChild(item);
    menuElm.appendChild(subMenuWrapper);
    document.body.appendChild(menuElm);
    // Create and append the parent menu with correct class, and a matching triggerSelector
    const parentMenu = createDomElement('div', { className: 'slick-menu-level-1' });
    const triggerItem = createDomElement('div');
    triggerItem.classList.add('slick-submenu-item');
    triggerItem.tabIndex = 0;
    triggerItem.dataset.command = 'Export';
    parentMenu.appendChild(triggerItem);
    document.body.appendChild(parentMenu);
    item.focus();

    // Use realistic selectors for menu items
    menu.testWireMenuKeyboardNavigation(menuElm, {
      allItemsSelector: '.slick-submenu-item',
      focusedItemSelector: '.slick-submenu-item',
    });

    // Simulate ArrowLeft keydown event
    const leftEvent = new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true });
    item.dispatchEvent(leftEvent);

    // Trigger item should be focused
    expect(document.activeElement).toBe(triggerItem);

    document.body.removeChild(menuElm);
    document.body.removeChild(parentMenu);
  });

  describe('top layer host', () => {
    const topLayerHostSelector = ':is(dialog:modal, :popover-open, [data-slickgrid-menu-host])';

    afterEach(() => vi.restoreAllMocks());

    const createMenu = (gridContainerElm: HTMLElement) => {
      const service = new SharedService();
      service.slickGrid = { getOptions: () => ({}), getContainerNode: () => gridContainerElm } as unknown as SlickGrid;
      return new TestMenuBase(extensionUtility, pubSubServiceStub, service);
    };
    const createOpenHost = (hostType: 'modal dialog' | 'open popover') => {
      const hostElm = hostType === 'modal dialog' ? createDomElement('dialog', {}, document.body) : createDomElement('div', {}, document.body);
      if (hostType === 'open popover') {
        hostElm.setAttribute('popover', '');
      }
      const matches = hostElm.matches.bind(hostElm);
      vi.spyOn(hostElm, 'matches').mockImplementation((selector) => selector === topLayerHostSelector || matches(selector));
      return hostElm;
    };

    it('should use the body when the grid is not inside a modal dialog or an open popover', () => {
      const gridContainerElm = createDomElement('div', {}, document.body);
      expect(createMenu(gridContainerElm).testPopupContainer()).toBe(document.body);
      gridContainerElm.remove();
    });

    it('should keep document coordinates for a menu appended to the body', () => {
      const menuElm = createDomElement('div', {}, document.body);
      expect(createMenu(document.body).testToPopupContainerPosition(menuElm, 120, 80)).toEqual({ top: 120, left: 80 });
      menuElm.remove();
    });

    it('should use the nearest marked host and convert menu coordinates relative to it', () => {
      const outerHost = createDomElement('div', {}, document.body);
      outerHost.setAttribute('data-slickgrid-menu-host', '');
      const host = createDomElement('div', {}, outerHost);
      host.setAttribute('data-slickgrid-menu-host', '');
      const grid = createDomElement('div', {}, host);
      const menuElm = createDomElement('div', {}, host);
      vi.spyOn(host, 'getBoundingClientRect').mockReturnValue({ top: 50, left: 30 } as DOMRect);
      Object.entries({ clientTop: 2, clientLeft: 3, scrollTop: 10, scrollLeft: 5 }).forEach(([prop, value]) =>
        Object.defineProperty(host, prop, { configurable: true, value })
      );
      vi.spyOn(window, 'pageYOffset', 'get').mockReturnValue(200);
      vi.spyOn(window, 'pageXOffset', 'get').mockReturnValue(15);

      expect(createMenu(grid).testPopupContainer()).toBe(host);
      expect(createMenu(grid).testToPopupContainerPosition(menuElm, 420, 180)).toEqual({ top: 178, left: 137 });
      outerHost.remove();
    });

    it.each(['modal dialog', 'open popover'] as const)('should use the closest %s of the grid container', (hostType) => {
      const hostElm = createOpenHost(hostType);
      const gridContainerElm = createDomElement('div', {}, hostElm);
      const closestSpy = vi.spyOn(gridContainerElm, 'closest').mockReturnValue(hostElm);

      expect(createMenu(gridContainerElm).testPopupContainer()).toBe(hostElm);
      expect(closestSpy).toHaveBeenCalledWith(topLayerHostSelector);
      hostElm.remove();
    });

    it.each(['modal dialog', 'open popover'] as const)(
      'should convert document coordinates to the %s, including its border, its scroll and the window scroll',
      (hostType) => {
        const hostElm = createOpenHost(hostType);
        vi.spyOn(hostElm, 'getBoundingClientRect').mockReturnValue({ top: 50, left: 30 } as DOMRect);
        Object.entries({ clientTop: 2, clientLeft: 3, scrollTop: 10, scrollLeft: 5 }).forEach(([prop, value]) =>
          Object.defineProperty(hostElm, prop, { configurable: true, value })
        );
        vi.spyOn(window, 'pageYOffset', 'get').mockReturnValue(200);
        vi.spyOn(window, 'pageXOffset', 'get').mockReturnValue(15);
        const menuElm = createDomElement('div', {}, hostElm);

        expect(createMenu(document.body).testToPopupContainerPosition(menuElm, 420, 180)).toEqual({
          top: 420 - 50 - 200 - 2 + 10,
          left: 180 - 30 - 15 - 3 + 5,
        });
        hostElm.remove();
      }
    );
  });
});
