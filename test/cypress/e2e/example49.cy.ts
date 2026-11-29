describe('Example 49 - Calculated Columns', () => {
  const grid = '.grid49';
  const dialog = '.slick-calculated-column-dialog';
  const title = `${dialog} [name="columnName"]`;
  const expression = `${dialog} [name="expression"]`;
  const type = `${dialog} [name="columnType"]`;

  const visitExample = () => cy.visit(`${Cypress.config('baseUrl')}/example49`);
  const header = (id: string) => cy.get(`${grid} .slick-header-column[data-id="${id}"]`);
  const cell = (row: number, column: number) => cy.get(`${grid} .slick-row[data-row="${row}"]`).find('.slick-cell').eq(column);
  const openMenu = (id: string) => header(id).find('.slick-header-menu-button').invoke('show').click();
  const chooseCommand = (command: string) => {
    cy.get('.slick-header-menu:visible [data-command="calculated-columns"]').click();
    cy.get(`.slick-submenu:visible [data-command="${command}-calculated-column"]`).click();
  };
  const openEditor = (id: string, command: 'add' | 'edit') => {
    openMenu(id);
    chooseCommand(command);
    cy.get(dialog).should('be.visible').and('have.attr', 'open');
  };
  const save = () => cy.get(`${dialog} [type="submit"]`).click();
  const cancel = () => cy.contains(`${dialog} button`, /^Cancel$/).click();
  const picker = (kind: 'columns' | 'functions' | 'operators') => cy.get(`${dialog} [data-expression-picker="${kind}"]`);
  const menuGroupShouldBe = () => {
    cy.get('.slick-header-menu [data-command="pin-column"]').should(($pinning) => {
      const expected = ['divider', 'calculated-columns', 'divider', 'column-resize-by-content'];
      const group = $pinning.nextAll().slice(0, expected.length);
      expect(
        group.toArray().map((item) => (item.classList.contains('slick-menu-item-divider') ? 'divider' : item.dataset.command))
      ).to.deep.equal(expected);
    });
  };

  afterEach(() => {
    cy.document().then((document) => {
      document.querySelector<HTMLDialogElement>(`${dialog}[open]`)?.close();
    });
  });

  describe('declared calculated columns', () => {
    before(visitExample);

    it('shows the expected columns and an ƒx icon on calculated headers', () => {
      cy.contains('h3', 'Example 49 - Calculated Columns').should('be.visible');
      cy.get(`${grid} .slick-header-column .slick-column-name`).should(($names) => {
        expect($names.toArray().map((name) => name.textContent)).to.deep.equal(['Product', 'Revenue', 'Cost', 'Profit', 'Margin']);
      });
      cy.get(`${grid} .slick-calculated-column-header`).should(($headers) => {
        expect($headers.toArray().map((element) => element.dataset.id)).to.deep.equal(['profit', 'margin']);
        for (const element of $headers.toArray()) {
          const label = element.querySelector('.slick-column-name')!;
          expect(element.ownerDocument.defaultView!.getComputedStyle(label, '::before').maskImage).to.contain('image/svg+xml');
        }
      });
    });

    it('evaluates Profit and the chained Margin for every row', () => {
      const values = [
        ['$400.00', '33.3%'],
        ['$350.00', '41.2%'],
        ['$120.00', '35.3%'],
        ['-$15.00', '-9.4%'],
      ];
      values.forEach(([profit, margin], row) => {
        cell(row, 3).should('have.text', profit);
        cell(row, 4).should('have.text', margin);
      });
    });

    it('leaves calculated cells read-only while source cells can be edited', () => {
      cell(0, 3).dblclick().find('input').should('not.exist');
      cell(0, 3).should('have.class', 'active');
      cy.press(Cypress.Keyboard.Keys.ENTER);
      cell(0, 3).should('not.have.class', 'editable');
      cell(0, 4).dblclick().find('input').should('not.exist');
      cell(0, 2).dblclick().find('input').should('be.visible').type('{esc}');
    });

    it('recalculates Profit and Margin after a source edit and preserves the other rows', () => {
      cell(0, 2).dblclick().find('input').clear().type('900{enter}');
      cell(0, 3).should('have.text', '$300.00');
      cell(0, 4).should('have.text', '25%');
      cell(1, 3).should('have.text', '$350.00');
      cell(1, 4).should('have.text', '41.2%');
      cell(0, 2).dblclick().find('input').clear().type('800{enter}');
    });

    it('shows a division error for zero revenue and recovers when revenue is corrected', () => {
      cell(0, 1).dblclick().find('input').clear().type('0{enter}');
      cell(0, 3).should('have.text', '-$800.00');
      cell(0, 4).should('have.text', '#DIV/0!');
      cell(0, 1).dblclick().find('input').clear().type('1200{enter}');
      cell(0, 4).should('have.text', '33.3%');
    });

    it('pastes into Cost without writing to Profit or Margin', () => {
      let pastedRow: Record<string, unknown> | undefined;
      cy.get(grid).then(($grid) => {
        $grid[0].addEventListener(
          'oncellchange',
          (event) => {
            pastedRow = (event as CustomEvent<{ args: { item: Record<string, unknown> } }>).detail.args.item;
          },
          { once: true }
        );
      });
      cy.window().then(({ navigator }) => {
        const readClipboard = cy.stub(navigator.clipboard, 'readText').resolves('900\t9999\t9999');
        cy.wrap(readClipboard).as('readClipboard');
      });
      cell(0, 2).click();
      // SlickGrid puts keyboard focus on a zero-sized element.
      cy.focused().trigger('keydown', { eventConstructor: 'KeyboardEvent', key: 'v', ctrlKey: true, force: true });
      cy.get('@readClipboard').should('have.been.calledOnce');
      cell(0, 3).should('have.text', '$300.00');
      cell(0, 4).should('have.text', '25%');
      cy.then(() => {
        expect(Number(pastedRow?.cost)).to.equal(900);
        expect(pastedRow).not.to.have.property('profit');
        expect(pastedRow).not.to.have.property('margin');
      });
      // Later tests use the original values because Cypress leaves the page running between tests.
      cell(0, 2).dblclick().find('input').clear().type('800{enter}');
      cell(0, 3).should('have.text', '$400.00');
      cell(0, 4).should('have.text', '33.3%');
    });

    it('refreshes calculated values after a source-only paste and undo', () => {
      cy.window().then(({ navigator }) => {
        const readClipboard = cy.stub(navigator.clipboard, 'readText').resolves('900');
        cy.wrap(readClipboard).as('readClipboard');
      });
      cell(0, 2).click();
      cy.focused().trigger('keydown', { eventConstructor: 'KeyboardEvent', key: 'v', ctrlKey: true, force: true });
      cy.get('@readClipboard').should('have.been.calledOnce');
      cell(0, 2).should('have.text', '900');
      cell(0, 3).should('have.text', '$300.00');
      cell(0, 4).should('have.text', '25%');

      cy.get('body').trigger('keydown', { eventConstructor: 'KeyboardEvent', key: 'Z', ctrlKey: true });
      cell(0, 2).should('have.text', '$800.00');
      cell(0, 3).should('have.text', '$400.00');
      cell(0, 4).should('have.text', '33.3%');
    });
  });

  describe('header menu and expression dialog', () => {
    before(visitExample);

    it('offers Add, Edit and Remove in a source header submenu, disabling unavailable actions', () => {
      openMenu('cost');
      menuGroupShouldBe();
      cy.get('.slick-header-menu:visible [data-command="calculated-columns"]').should('contain.text', 'Calculated Columns').click();
      cy.get('.slick-submenu:visible [data-command="add-calculated-column"]')
        .should('contain.text', 'Add')
        .and('not.have.class', 'slick-menu-item-disabled');
      cy.get('.slick-submenu:visible [data-command="edit-calculated-column"]')
        .should('contain.text', 'Edit')
        .and('have.class', 'slick-menu-item-disabled')
        .and('have.attr', 'aria-disabled', 'true');
      cy.get('.slick-submenu:visible [data-command="remove-calculated-column"]')
        .should('contain.text', 'Remove')
        .and('have.class', 'slick-menu-item-disabled')
        .and('have.attr', 'aria-disabled', 'true');
      cy.get('.slick-submenu:visible [data-command="add-calculated-column"]').click();
      cancel();
      cy.get(dialog).should('not.be.visible');
    });

    it('places the Calculated Columns submenu between Pinning and Resize and enables all actions on calculated columns', () => {
      openMenu('margin');
      menuGroupShouldBe();
      cy.get('.slick-header-menu:visible [data-command="calculated-columns"] .slick-menu-icon').should(($icons) => {
        expect(getComputedStyle($icons[0]).maskImage).to.contain('image/svg+xml');
      });
      cy.get('.slick-header-menu:visible [data-command="calculated-columns"]').click();
      cy.get('.slick-submenu:visible [data-command="add-calculated-column"]').should('contain.text', 'Add');
      cy.get('.slick-submenu:visible [data-command="edit-calculated-column"]')
        .should('contain.text', 'Edit')
        .and('not.have.class', 'slick-menu-item-disabled');
      cy.get('.slick-submenu:visible [data-command="remove-calculated-column"]')
        .should('contain.text', 'Remove')
        .and('not.have.class', 'slick-menu-item-disabled');
      cy.get('.slick-submenu:visible [data-command="edit-calculated-column"]').click();
      cy.get(dialog).should('be.visible');
      cancel();
    });

    it('focuses the title of an empty Add dialog and rejects a missing expression', () => {
      openEditor('cost', 'add');
      cy.get(title).should('have.value', '').and('be.focused').type('Incomplete');
      cy.get(type).should('have.value', 'number');
      cy.get(expression).should('have.value', '');
      save();
      cy.get(dialog).should('be.visible');
      cy.get(expression).should('be.focused');
      cy.get(`${grid} .slick-header-column`).should('have.length', 5);
      cancel();
    });

    it('prefills the existing expression and display type and omits a self-reference from the Columns picker', () => {
      openEditor('margin', 'edit');
      cy.get(title).should('have.value', 'Margin');
      cy.get(type).should('have.value', 'percentage');
      cy.get(expression).should('have.value', '[profit] / [revenue]');
      picker('columns').find('summary').click();
      picker('columns')
        .find('button')
        .should(($buttons) => {
          expect($buttons.toArray().map((button) => button.textContent)).to.deep.equal(['Product', 'Revenue', 'Cost', 'Profit']);
        });
      cancel();
    });

    it('keeps only one picker open and closes it with Escape while leaving the dialog open', () => {
      openEditor('cost', 'add');
      picker('columns').find('summary').click();
      picker('columns').should('have.attr', 'open');
      picker('functions').find('summary').click();
      picker('functions').should('have.attr', 'open');
      picker('columns').should('not.have.attr', 'open');
      picker('functions')
        .contains('button', /^ABS$/)
        .focus()
        .trigger('keydown', { eventConstructor: 'KeyboardEvent', key: 'Escape', cancelable: true });
      picker('functions').should('not.have.attr', 'open');
      picker('functions').find('summary').should('be.focused');
      cy.get(dialog).should('be.visible');
      cancel();
    });

    it('inserts functions, column references and operators at the caret', () => {
      openEditor('cost', 'add');
      picker('functions').contains('button', /^SUM$/).should('not.be.visible');
      picker('functions').find('summary').click();
      picker('functions').contains('button', /^SUM$/).click();
      cy.get<HTMLTextAreaElement>(expression)
        .should('have.value', 'SUM()')
        .and('be.focused')
        .and(($input) => expect($input[0].selectionStart).to.equal(4));
      picker('columns').find('summary').click();
      picker('columns')
        .contains('button', /^Profit$/)
        .click();
      cy.get(expression).should('have.value', 'SUM([profit])');
      picker('operators').find('summary').click();
      picker('operators').contains('button', '+').click();
      cy.get(expression).type('10').should('have.value', 'SUM([profit] + 10)');
      cancel();
    });

    it('discards edits when the dialog is closed', () => {
      openEditor('profit', 'edit');
      cy.get(title).clear().type('Discard this');
      cy.get(expression).clear().type('0');
      cy.get(type).select('number');
      cy.get(`${dialog} button[aria-label="Close"]`).click();
      cy.get(dialog).should('not.be.visible');
      header('profit').should('contain.text', 'Profit');
      cell(0, 3).should('have.text', '$400.00');
      openEditor('profit', 'edit');
      cy.get(expression).should('have.value', '[revenue] - [cost]');
      cy.get(type).should('have.value', 'currency');
      cancel();
    });
  });

  describe('runtime calculated columns', () => {
    before(visitExample);

    // Each step uses the column created in the preceding test.
    it('adds a column from a source header and evaluates it for multiple rows', () => {
      openEditor('cost', 'add');
      cy.get(title).type('Adjusted Profit');
      cy.get(expression).type('SUM([profit] + 10)');
      save();
      cy.get(dialog).should('not.be.visible');
      header('calculated-1').should('have.class', 'slick-calculated-column-header').and('contain.text', 'Adjusted Profit');
      cell(0, 5).should('have.text', '410');
      cell(1, 5).should('have.text', '360');
    });

    it('edits the existing name, formula and display format without adding another column', () => {
      openEditor('calculated-1', 'edit');
      cy.get(title).should('have.value', 'Adjusted Profit').clear().type('Adjusted');
      cy.get(expression).should('have.value', 'SUM([profit] + 10)').clear().type('[profit] + 20');
      cy.get(type).select('currency');
      save();
      header('calculated-1').should('contain.text', 'Adjusted');
      cy.get(`${grid} .slick-header-column`).should('have.length', 6);
      cell(0, 5).should('have.text', '$420.00');
      cell(1, 5).should('have.text', '$370.00');
    });

    it('shows a missing-reference error and recovers after the expression is fixed', () => {
      openEditor('calculated-1', 'edit');
      cy.get(expression).clear().type('[unknown]');
      save();
      cell(0, 5).should('have.text', '#REF!');
      openEditor('calculated-1', 'edit');
      cy.get(expression).clear().type('[profit] + 20');
      save();
      cell(0, 5).should('have.text', '$420.00');
    });

    it('removes a runtime column without affecting the declared calculated columns', () => {
      openMenu('calculated-1');
      chooseCommand('remove');
      header('calculated-1').should('not.exist');
      cy.get(`${grid} .slick-header-column`).should('have.length', 5);
      cell(0, 3).should('have.text', '$400.00');
      cell(0, 4).should('have.text', '33.3%');
    });

    it('recalculates dependents when a referenced column is removed', () => {
      openMenu('profit');
      chooseCommand('remove');
      header('profit').should('not.exist');
      header('margin').should('be.visible');
      cell(0, 3).should('have.text', '#REF!');
    });
  });
});
