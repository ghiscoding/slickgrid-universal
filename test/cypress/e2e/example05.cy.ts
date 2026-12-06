// eslint-disable-next-line n/file-extension-in-import
import { changeTimezone, zeroPadding } from '../plugins/utilities';

describe('Example 05 - Tree Data (from a flat dataset with parentId references)', () => {
  const GRID_ROW_HEIGHT = 45;
  const titles = ['Title', 'Duration', '% Complete', 'Start', 'Finish', 'Effort Driven'];

  it('should display Example title', () => {
    cy.visit(`${Cypress.config('baseUrl')}/example05`);
    cy.get('h3').should('contain', 'Example 05 - Tree Data');
    cy.get('h3 span.subtitle').should('contain', '(from a flat dataset with parentId references)');
  });

  it('should have exact column titles in grid', () => {
    cy.get('.grid5')
      .find('.slick-header-columns')
      .children()
      .each(($child, index) => expect($child.text()).to.eq(titles[index]));
  });

  it('should expect all rows to be collapsed on first page load', () => {
    cy.get('.grid5').find('.slick-tree-toggle.expanded').should('have.length', 0);

    cy.get('.grid5')
      .find('.slick-tree-toggle.collapsed')
      .should(($rows) => expect($rows).to.have.length.greaterThan(0));
  });

  it('should expose and update focused tree row ARIA state', () => {
    cy.get('.grid5 .slick-row:has(.slick-tree-toggle.collapsed)')
      .first()
      .invoke('attr', 'data-row')
      .then((row) => {
        const rowSelector = `.grid5 .slick-row[data-row="${row}"]`;
        cy.get(`${rowSelector} .slick-cell`).first().click({ force: true }).focus().should('have.focus');
        cy.get(rowSelector).should('have.attr', 'aria-level');
        cy.get(rowSelector).should('have.attr', 'aria-expanded', 'false');
        cy.get(`${rowSelector} .slick-tree-toggle`).should('have.attr', 'aria-hidden', 'true');
        cy.get(`${rowSelector} .slick-cell`).first().should('have.attr', 'aria-label').and('include', 'collapsed');

        cy.focused().type('{rightArrow}');
        cy.get(rowSelector).should('have.attr', 'aria-expanded', 'true');
        cy.get(`${rowSelector} .slick-cell`).first().should('have.focus').and('have.attr', 'aria-label').and('include', 'expanded');

        cy.focused().type('{leftArrow}');
        cy.get(rowSelector).should('have.attr', 'aria-expanded', 'false');
        cy.get(`${rowSelector} .slick-cell`).first().should('have.focus').and('have.attr', 'aria-label').and('include', 'collapsed');
      });
  });

  it('should have a Grid Preset Filter on 3rd column "% Complete" and expect all rows to be filtered as well', () => {
    cy.get('.input-group-text.highest-range-percentComplete').contains('25');

    cy.get('.search-filter.filter-percentComplete').find('.input-group-addon.operator select').contains('>=');
  });

  it('should expand all rows from "Expand All" button', () => {
    cy.get('[data-test=expand-all-btn]').contains('Expand All').click();

    cy.get('.grid5').find('.slick-tree-toggle.collapsed').should('have.length', 0);

    cy.get('.grid5')
      .find('.slick-tree-toggle.expanded')
      .should(($rows) => expect($rows).to.have.length.greaterThan(0));
  });

  it('should collapsed all rows from "Collapse All" button', () => {
    cy.get('[data-test=collapse-all-btn]').contains('Collapse All').click();

    cy.get('.grid5').find('.slick-tree-toggle.expanded').should('have.length', 0);

    cy.get('.grid5')
      .find('.slick-tree-toggle.collapsed')
      .should(($rows) => expect($rows).to.have.length.greaterThan(0));
  });

  it('should collapsed all rows from "Collapse All" context menu', () => {
    cy.get('.grid5').contains('5 days');

    cy.get('.grid5').find('.slick-row .slick-cell:nth(1)').rightclick({ force: true });

    cy.get('.slick-context-menu.dropright .slick-menu-command-list')
      .find('.slick-menu-item')
      .find('.slick-menu-content')
      .contains('Collapse all Groups')
      .click();

    cy.get('.grid5').find('.slick-tree-toggle.expanded').should('have.length', 0);

    cy.get('.grid5')
      .find('.slick-tree-toggle.collapsed')
      .should(($rows) => expect($rows).to.have.length.greaterThan(0));
  });

  it('should collapsed all rows from "Expand All" context menu', () => {
    cy.get('.grid5').contains('5 days');

    cy.get('.grid5').find('.slick-row .slick-cell:nth(1)').rightclick({ force: true });

    cy.get('.slick-context-menu.dropright .slick-menu-command-list')
      .find('.slick-menu-item')
      .find('.slick-menu-content')
      .contains('Expand all Groups')
      .click();

    cy.get('.grid5').find('.slick-tree-toggle.collapsed').should('have.length', 0);

    cy.get('.grid5')
      .find('.slick-tree-toggle.expanded')
      .should(($rows) => expect($rows).to.have.length.greaterThan(0));
  });

  it('should have data filtered, with "% Complete" >=25, and not show the full item count in the footer', () => {
    cy.get('.search-filter.filter-percentComplete .operator .form-control').should('have.value', '>=');

    cy.get('input.slider-filter-input')
      .invoke('val')
      .then((text) => expect(text).to.eq('25'));

    cy.get('.search-filter .input-group-text').should(($span) => expect($span.text()).to.eq('25'));

    cy.get('.item-count').should(($span) => expect($span.text()).not.to.eq('500'));

    cy.get('.total-count').should(($span) => expect($span.text()).to.eq('500'));
  });

  it('should open the Grid Menu "Clear all Filters" command', () => {
    cy.get('.grid5').find('button.slick-grid-menu-button').trigger('click').click({ force: true });

    let gridUid = '';

    cy.get('.grid5 .slickgrid-container')
      .should(($grid) => {
        const classes = $grid.prop('className').split(' ');
        gridUid = classes.find((className: string) => /slickgrid_.*/.test(className));
        expect(gridUid).to.not.be.null;
      })
      .then(() => {
        cy.get(`.slick-grid-menu.${gridUid}`).find('.slick-menu-item:nth(0)').find('span').contains('Clear all Filters').click();
      });
  });

  it('should no longer have filters and it should show the full item count in the footer', () => {
    cy.get('.search-filter.filter-percentComplete .operator .form-control').should('have.value', '');

    cy.get('input.slider-filter-input')
      .invoke('val')
      .then((text) => expect(text).to.eq('0'));

    cy.get('.search-filter .input-group-text').should(($span) => expect($span.text()).to.eq('0'));

    cy.get('.item-count').should(($span) => expect($span.text()).to.eq('500'));

    cy.get('.total-count').should(($span) => expect($span.text()).to.eq('500'));
  });

  it('should click on the "Dynamically Change Filter" button and expect all child items to have a "% Complete" lower than 40', () => {
    cy.get('[data-test="change-filter-dynamically"]').click();
    cy.get('[data-test=expand-all-btn]').contains('Expand All').click();

    const readLineCount = 10;
    for (let row = 0; row < readLineCount; row++) {
      cy.get(`[style="transform: translateY(${GRID_ROW_HEIGHT * row}px);"]`).should(($elm) => {
        // only read the percent complete value if it's not a parent
        const $slickGroupToggleNotExpanded = $elm.children('.slick-cell:nth(0)').children('.slick-tree-toggle:not(.expanded)');
        if ($slickGroupToggleNotExpanded.length > 1) {
          const percentComplete = $elm.children('.slick-cell:nth(2)').first().text();
          expect(+percentComplete).to.be.lt(40);
        }
      });
    }
  });

  it('should open the Grid Menu "Clear all Filters" command a second time', () => {
    cy.get('.grid5').find('button.slick-grid-menu-button').trigger('click').click();

    let gridUid = '';

    cy.get('.grid5 .slickgrid-container')
      .should(($grid) => {
        const classes = $grid.prop('className').split(' ');
        gridUid = classes.find((className: string) => /slickgrid_.*/.test(className));
        expect(gridUid).to.not.be.null;
      })
      .then(() => {
        cy.get(`.slick-grid-menu.${gridUid}`).find('.slick-menu-item:nth(0)').find('span').contains('Clear all Filters').click();
      });
  });

  it('should add an item (Task 500) in the first parent it finds and so we should expect it to be inserted at tree level 1', () => {
    cy.get('[data-test=add-item-btn]').contains('Add New Item').click();

    cy.get('.slick-tree-title[level=1]').get('.slick-cell').contains('Task 500');
  });

  it('should be able to update the 1st row item (Task 0)', () => {
    cy.get('[data-test=update-item-btn]').contains('Update 1st Row Item').click();

    cy.get('.slick-vertical-scroller').scrollTo('top');

    const now = new Date();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const today = changeTimezone(now, tz);

    const currentDate = today.getDate();
    let currentMonth: number | string = today.getMonth() + 1; // month is zero based, let's add 1 to it
    if (currentMonth < 10) {
      currentMonth = `0${currentMonth}`; // add zero padding
    }
    const currentYear = today.getFullYear();

    cy.get(`[style="transform: translateY(${GRID_ROW_HEIGHT * 0}px);"] > .slick-cell:nth(0)`).should('contain', 'Task 0');
    cy.get(`[style="transform: translateY(${GRID_ROW_HEIGHT * 0}px);"] > .slick-cell:nth(1)`).should('contain', '11 days');
    cy.get(`[style="transform: translateY(${GRID_ROW_HEIGHT * 0}px);"] > .slick-cell:nth(2)`).should('contain', '77%');
    cy.get(`[style="transform: translateY(${GRID_ROW_HEIGHT * 0}px);"] > .slick-cell:nth(3)`).should(
      'contain',
      `${currentYear}-${zeroPadding(currentMonth)}-${zeroPadding(currentDate)}`
    );
    cy.get(`[style="transform: translateY(${GRID_ROW_HEIGHT * 0}px);"] > .slick-cell:nth(4)`).should(
      'contain',
      `${currentYear}-${zeroPadding(currentMonth)}-${zeroPadding(currentDate)}`
    );
  });

  it('should collapse the Tree and not expect to see the newly inserted item (Task 500) because all child will be collapsed', () => {
    cy.get('[data-test=collapse-all-btn]').contains('Collapse All').click();

    cy.get('.slick-tree-title[level=1]').should('have.length', 0);

    cy.get('.slick-tree-title')
      .get('.slick-cell')
      .contains(/^((?!Task 500).)*$/);
  });

  it('should open the Grid Menu "Clear all Filters" command again', () => {
    cy.get('.grid5').find('button.slick-grid-menu-button').trigger('click').click();

    let gridUid = '';

    cy.get('.grid5 .slickgrid-container')
      .should(($grid) => {
        const classes = $grid.prop('className').split(' ');
        gridUid = classes.find((className: string) => /slickgrid_.*/.test(className));
        expect(gridUid).to.not.be.null;
      })
      .then(() => {
        cy.get(`.slick-grid-menu.${gridUid}`).find('.slick-menu-item:nth(0)').find('span').contains('Clear all Filters').click();
      });

    cy.get('.slick-vertical-scroller').scrollTo('top');
  });

  it('should be able to open "Task 1" and "Task 3" parents', () => {
    /*
      we should find this structure
      Task 0
        Task 1
          Task 2
          Task 3
            Task 4
        ...
    */
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 1}px);"] > .slick-cell:nth(0)`).should('contain', 'Task 1');
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 1}px);"] > .slick-cell:nth(0) .slick-tree-toggle.collapsed`).should(
      'have.length',
      1
    );
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 1}px);"] > .slick-cell:nth(0) .slick-tree-toggle.collapsed`).click({
      force: true,
    });

    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 2}px);"] > .slick-cell:nth(0)`).should('contain', 'Task 2');
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 3}px);"] > .slick-cell:nth(0)`).should('contain', 'Task 3');
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 3}px);"] > .slick-cell:nth(0) .slick-tree-toggle.collapsed`).should(
      'have.length',
      1
    );
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 3}px);"] > .slick-cell:nth(0) .slick-tree-toggle.collapsed`).click({
      force: true,
    });
  });

  it('deterministic: hide Task 1 children with maxVisibleDepth=1 and restore on clear', () => {
    // Task 1 was just expanded by the previous test; now ensure children exist
    cy.get('[data-row="1"] > .slick-cell:nth(0) .slick-tree-title').should('contain', 'Task 1');

    // ensure level-2 children exist; if not, expand Task 1 and re-check
    cy.get('.slick-tree-title[level=2]')
      .its('length')
      .then((len) => {
        if (len === 0) {
          cy.get(
            `.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 1}px);"] > .slick-cell:nth(0) .slick-tree-toggle.collapsed`
          ).click({ force: true });
          cy.get('.grid5').find('.slick-tree-title[level=2]').its('length').should('be.greaterThan', 0);
        } else {
          expect(len).to.be.greaterThan(0);
        }
      });

    // apply maxVisibleDepth=1
    cy.get('#maxVisibleDepthInput').clear().type('1');
    cy.get('[data-test=set-max-visible-depth-btn]').click();

    // children (level=2) should be hidden
    cy.get('.slick-tree-title[level=2]').should('have.length', 0);

    // clear the maxVisibleDepth and expect children to reappear
    cy.get('[data-test=clear-max-visible-depth-btn]').click();
    cy.get('.slick-tree-title[level=2]').its('length').should('be.greaterThan', 0);
  });

  it('should set max visible depth via demo input and hide deeper nodes', () => {
    // ensure there are level-2 items before applying maxVisibleDepth
    cy.get('.slick-tree-title[level=2]').its('length').should('be.greaterThan', 0);

    // set max visible depth to 1 and apply
    cy.get('#maxVisibleDepthInput').clear().type('1');
    cy.get('[data-test=set-max-visible-depth-btn]').click();

    // after applying, level-2 items should be hidden
    cy.get('.slick-tree-title[level=2]').should('have.length', 0);
  });

  it('should be able to click on the "Collapse All (wihout event)" button', () => {
    cy.get('[data-test=collapse-all-noevent-btn]').contains('Collapse All (without triggering event)').click();
  });

  it('should be able to click on the "Reapply Previous Toggled Items" button and expect "Task 1" and "Task 3" parents to become open (via Grid State change) while every other parents remains collapsed', () => {
    cy.get('[data-test=reapply-toggled-items-btn]').contains('Reapply Previous Toggled Items').click();

    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 1}px);"] > .slick-cell:nth(0)`).should('contain', 'Task 1');
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 1}px);"] > .slick-cell:nth(0) .slick-tree-toggle.expanded`).should(
      'have.length',
      1
    );

    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 2}px);"] > .slick-cell:nth(0)`).should('contain', 'Task 2');
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 3}px);"] > .slick-cell:nth(0)`).should('contain', 'Task 3');
    cy.get(`.grid5 [style="transform: translateY(${GRID_ROW_HEIGHT * 3}px);"] > .slick-cell:nth(0) .slick-tree-toggle.expanded`).should(
      'have.length',
      1
    );

    cy.get(`.grid5 .slick-tree-toggle.expanded`).should('have.length', 2);
  });

  it('should be able to click on "Dynamically Toggle First Parent" expect only the first parent item to get collapsed', () => {
    cy.get('[data-test=dynamically-toggle-first-parent-btn]').contains('Dynamically Toggle First Parent').click();
    cy.get(`.grid5 .slick-tree-toggle.expanded`).should('have.length', 0);
  });

  it('should toggle group by clicking anywhere on the group row and expect it to collapse/expand', () => {
    cy.get('[data-row="1"] > .slick-cell:nth(0) .slick-tree-title').should('contain', 'Task 1');
    cy.get('[data-row="1"] > .slick-cell:nth(0) .slick-tree-toggle').should('have.class', 'collapsed');

    cy.get('[data-row="1"] > .slick-cell.l0 .slick-tree-title').click();
    cy.get('[data-row="1"] > .slick-cell:nth(0) .slick-tree-toggle').should('have.class', 'expanded');
  });
});
