describe('Example 49 - Calculated Columns', () => {
  const grid = '.grid49';
  const dialog = '.slick-calculated-column-dialog';
  const title = `${dialog} [name="columnName"]`;
  const expression = `${dialog} [name="expression"]`;
  const type = `${dialog} [name="columnType"]`;
  const gridStateStorageKey = 'slickgrid-universal-example49-grid-state';

  const visitExample = () =>
    cy.visit(`${Cypress.config('baseUrl')}/example49`, {
      onBeforeLoad: (window) => window.sessionStorage.removeItem(gridStateStorageKey),
    });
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
      if (document.querySelector(`${grid}.slick-dark-mode`)) {
        document.querySelector<HTMLButtonElement>('[data-test="toggle-dark-mode"]')?.click();
      }
      if (document.querySelector(`${grid} .slick-group`)) {
        document.querySelector<HTMLButtonElement>('[data-test="clear-grouping-btn"]')?.click();
      }
    });
    cy.get('[data-test="tax-rate-input"]').then(($taxRateInput) => {
      if ($taxRateInput.val() !== '15') {
        cy.wrap($taxRateInput).clear().type('15');
        cy.get('[data-test="update-tax-rate-btn"]').click();
      }
    });
    cy.window().then((window) => window.sessionStorage.removeItem(gridStateStorageKey));
  });

  describe('declared calculated columns', () => {
    before(visitExample);

    it('shows the expected columns and an ƒx icon on calculated headers', () => {
      cy.contains('h3', 'Example 49 - Calculated Columns').should('be.visible');
      cy.get(`${grid} .slick-header-column .slick-column-name`).should(($names) => {
        expect($names.toArray().map((name) => name.textContent)).to.deep.equal([
          'Order ID',
          'Product Name',
          'Category',
          'Quantity',
          'Unit Price',
          'Gross Amount',
          'Tax Amount',
          'Total Amount',
          'Budget Status',
        ]);
      });
      cy.get(`${grid} .slick-calculated-column-header`).should(($headers) => {
        expect($headers.toArray().map((element) => element.dataset.id)).to.deep.equal([
          'grossAmount',
          'taxAmount',
          'totalAmount',
          'budgetStatus',
        ]);
        for (const element of $headers.toArray()) {
          const label = element.querySelector('.slick-column-name')!;
          expect(element.ownerDocument.defaultView!.getComputedStyle(label, '::before').maskImage).to.contain('image/svg+xml');
        }
        const totalAmountLabel = $headers.toArray()[2].querySelector('.example49-total-amount-title');
        expect(totalAmountLabel?.textContent).to.equal('Total Amount');
        expect((totalAmountLabel as HTMLElement).style.color.toLowerCase()).to.equal('mediumseagreen');
      });
    });

    it('shows all 20 orders when scrolling through the grid', () => {
      const verticalScroller = `${grid} .slick-vertical-scroller`;
      cy.get(verticalScroller).scrollTo('0%', '100%').trigger('scroll');
      cy.get(verticalScroller).should(($scroller) => expect($scroller[0].scrollTop).to.be.greaterThan(0));
      cell(19, 1).should('have.text', 'Coffee Maker');
      cy.get(verticalScroller).scrollTo('top').trigger('scroll');
      cell(0, 1).should('have.text', 'Chai');
    });

    it('applies dark mode to the grid and calculated-column dialog', () => {
      cy.get('[data-test="toggle-dark-mode"]').click();
      cy.get(grid).should('have.class', 'slick-dark-mode');
      openEditor('grossAmount', 'edit');
      cy.get(dialog).should('have.class', 'slick-dark-mode');
    });

    it('groups by Category and aggregates the calculated amounts', () => {
      cy.get('[data-test="group-by-category-btn"]').click();
      cy.contains(`${grid} .slick-group`, 'Category: Beverages').should('be.visible');

      cy.get(`${grid} .slick-group-totals`)
        .eq(1)
        .within(() => {
          cy.get('.slick-cell').eq(3).should('have.text', '23');
          cy.get('.slick-cell').eq(5).should('have.text', '$583.66');
          cy.get('.slick-cell').eq(6).should('have.text', '$87.55');
          cy.get('.slick-cell').eq(7).should('have.text', '$671.21');
        });

      cy.get('[data-test="clear-grouping-btn"]').click();
      cy.get(`${grid} .slick-group`).should('not.exist');
      cy.get(`${grid} .slick-group-totals`).should('not.exist');
      cell(0, 1).should('have.text', 'Chai');
    });

    it('uses the Tax Rate input in calculated values and group totals', () => {
      cy.get('[data-test="tax-rate-input"]').clear().type('20');
      cy.get('[data-test="update-tax-rate-btn"]').click();
      cell(0, 6).should('have.text', '$42.61');
      cell(0, 7).should('have.text', '$255.67');

      cy.get('[data-test="group-by-category-btn"]').click();
      cy.get(`${grid} .slick-group-totals`)
        .eq(1)
        .within(() => {
          cy.get('.slick-cell').eq(6).should('have.text', '$116.73');
          cy.get('.slick-cell').eq(7).should('have.text', '$700.39');
        });
    });

    it('evaluates Gross Amount, Tax Amount and the chained Total Amount', () => {
      cy.get('[data-test="tax-rate-input"]').should('have.value', '15');
      const values = [
        ['$213.06', '$31.96', '$245.02'],
        ['$91.50', '$13.73', '$105.23'],
        ['$90.00', '$13.50', '$103.50'],
        ['$37.50', '$5.63', '$43.13'],
      ];
      values.forEach(([grossAmount, taxAmount, totalAmount], row) => {
        cell(row, 5).should('have.text', grossAmount);
        cell(row, 6).should('have.text', taxAmount);
        cell(row, 7).should('have.text', totalAmount);
      });
    });

    it('exports calculated column values to Excel', () => {
      const downloadsFolder = Cypress.config('downloadsFolder');
      cy.get('[data-test="export-calculated-columns-excel-btn"]').click();

      cy.task('readLatestXlsxExport', { downloadsFolder, timeoutMs: 15000, maxDataRows: 2 }).then((xlsx: any) => {
        expect(xlsx.fileName).to.match(/calculated-columns-example\.xlsx$/i);
        expect(xlsx.header).to.deep.equal([
          'Order ID',
          'Product Name',
          'Category',
          'Quantity',
          'Unit Price',
          'Gross Amount',
          'Tax Amount',
          'Total Amount',
          'Budget Status',
        ]);
        const firstRow = xlsx.dataRows[0];
        expect(Number(firstRow[5])).to.be.closeTo(213.06, 0.01);
        expect(Number(firstRow[6])).to.be.closeTo(31.959, 0.01);
        expect(Number(firstRow[7])).to.be.closeTo(245.019, 0.01);
        expect(firstRow[8]).to.equal('Over Budget');
      });
    });

    it('bolds Total Amount and highlights values over $200', () => {
      cell(0, 7)
        .find('.example49-total-amount-value')
        .should('have.text', '$245.02')
        .and('have.css', 'font-weight', '700')
        .and('have.class', 'example49-total-amount-value--high');
      cell(1, 7)
        .find('.example49-total-amount-value')
        .should('have.text', '$105.23')
        .and('have.css', 'font-weight', '700')
        .and('not.have.class', 'example49-total-amount-value--high');
    });

    it('uses IF to show whether each order is over budget', () => {
      cell(0, 8).should('have.text', 'Over Budget');
      cell(1, 8).should('have.text', 'Within Budget');
    });

    it('leaves calculated cells read-only while source cells can be edited', () => {
      cell(0, 5).dblclick().find('input').should('not.exist');
      cell(0, 5).should('have.class', 'active');
      cy.press(Cypress.Keyboard.Keys.ENTER);
      cell(0, 5).should('not.have.class', 'editable');
      cell(0, 7).dblclick().find('input').should('not.exist');
      cell(0, 3).dblclick().find('input').should('be.visible').type('{esc}');
    });

    it('recalculates all amounts after a source edit and preserves other orders', () => {
      cell(0, 3).dblclick().find('input').clear().type('5{enter}');
      cell(0, 5).should('have.text', '$355.10');
      cell(0, 6).should('have.text', '$53.26');
      cell(0, 7).should('have.text', '$408.36');
      cell(1, 5).should('have.text', '$91.50');
      cell(1, 7).should('have.text', '$105.23');
      cell(0, 3).dblclick().find('input').clear().type('3{enter}');
    });

    it('updates each calculated amount when the quantity is zero and restores them', () => {
      cell(0, 3).dblclick().find('input').clear().type('0{enter}');
      cell(0, 5).should('have.text', '$0.00');
      cell(0, 6).should('have.text', '$0.00');
      cell(0, 7).should('have.text', '$0.00');
      cell(0, 3).dblclick().find('input').clear().type('3{enter}');
      cell(0, 7).should('have.text', '$245.02');
    });

    it('pastes source values without writing into calculated amount fields', () => {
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
        const readClipboard = cy.stub(navigator.clipboard, 'readText').resolves('5\t99\t9999\t9999\t9999');
        cy.wrap(readClipboard).as('readClipboard');
      });
      cell(0, 3).click();
      // SlickGrid puts keyboard focus on a zero-sized element.
      cy.focused().trigger('keydown', { eventConstructor: 'KeyboardEvent', key: 'v', ctrlKey: true, force: true });
      cy.get('@readClipboard').should('have.been.calledOnce');
      cell(0, 3).should('have.text', '5');
      cell(0, 4).should('have.text', '99');
      cell(0, 5).should('have.text', '$495.00');
      cell(0, 6).should('have.text', '$74.25');
      cell(0, 7).should('have.text', '$569.25');
      cy.then(() => {
        expect(Number(pastedRow?.quantity)).to.equal(5);
        expect(Number(pastedRow?.unitPrice)).to.equal(99);
        expect(pastedRow).not.to.have.property('grossAmount');
        expect(pastedRow).not.to.have.property('taxAmount');
        expect(pastedRow).not.to.have.property('totalAmount');
      });
      // Later tests use the original order because Cypress leaves the page running between tests.
      cell(0, 3).dblclick().find('input').clear().type('3{enter}');
      cell(0, 4).dblclick().find('input').clear().type('71.02{enter}');
      cell(0, 4).should('have.text', '$71.02');
      cell(0, 5).should('have.text', '$213.06');
      cell(0, 7).should('have.text', '$245.02');
    });

    it('refreshes calculated values after a source-only paste and undo', () => {
      cy.window().then(({ navigator }) => {
        const readClipboard = cy.stub(navigator.clipboard, 'readText').resolves('5');
        cy.wrap(readClipboard).as('readClipboard');
      });
      cell(0, 3).click();
      cy.focused().trigger('keydown', { eventConstructor: 'KeyboardEvent', key: 'v', ctrlKey: true, force: true });
      cy.get('@readClipboard').should('have.been.calledOnce');
      cell(0, 3).should('have.text', '5');
      cell(0, 5).should('have.text', '$355.10');
      cell(0, 6).should('have.text', '$53.26');
      cell(0, 7).should('have.text', '$408.36');

      cy.get('body').trigger('keydown', { eventConstructor: 'KeyboardEvent', key: 'Z', ctrlKey: true });
      cell(0, 3).should('have.text', '3');
      cell(0, 5).should('have.text', '$213.06');
      cell(0, 6).should('have.text', '$31.96');
      cell(0, 7).should('have.text', '$245.02');
    });
  });

  describe('header filters', () => {
    before(visitExample);

    const filterInput = (id: string) => cy.get(`${grid} .slick-headerrow-column input[data-columnid="${id}"]`);
    const expectFirstOrderRestored = () => cell(0, 1).should('have.text', 'Chai');
    const setGreaterThanFilter = (id: string, value: string) => {
      const operator = filterInput(id).parents('.slick-headerrow-column').find('select');
      operator.select('>').should('have.value', '>');
      filterInput(id).type(value).should('have.value', value);
    };

    it('filters source rows with the Product Name text filter and restores them when cleared', () => {
      const productNameFilter = filterInput('productName');
      productNameFilter.type('Coffee Maker');
      cell(0, 1).should('have.text', 'Coffee Maker');

      productNameFilter.clear();
      expectFirstOrderRestored();
    });

    it('filters source rows with the Order ID numeric filter', () => {
      filterInput('orderId').type('1020');
      cell(0, 0).should('have.text', '1020');
      cell(0, 1).should('have.text', 'Coffee Maker');

      filterInput('orderId').clear();
      expectFirstOrderRestored();
    });

    it('filters Gross Amount by its computed numeric value', () => {
      setGreaterThanFilter('grossAmount', '1000');
      cell(0, 1).should('have.text', 'Coffee Maker');
      cell(0, 5).should('have.text', '$1,299.00');

      filterInput('grossAmount').clear();
      expectFirstOrderRestored();
    });

    it('filters Tax Amount by its computed numeric value', () => {
      setGreaterThanFilter('taxAmount', '100');
      cell(0, 1).should('have.text', 'Coffee Maker');
      cell(0, 6).should('have.text', '$194.85');

      filterInput('taxAmount').clear();
      expectFirstOrderRestored();
    });

    it('filters Total Amount by its chained calculated value', () => {
      setGreaterThanFilter('totalAmount', '1400');
      cell(0, 1).should('have.text', 'Coffee Maker');
      cell(0, 7).should('have.text', '$1,493.85');

      filterInput('totalAmount').clear();
      expectFirstOrderRestored();
    });

    it('offers every order category in a multi-select filter', () => {
      cy.get('.ms-filter.filter-category:visible').click();
      const categoryDropdown = '[data-name="filter-category"].ms-drop';
      const expectedCategories = ['Bakery', 'Beverages', 'Condiments', 'Dairy', 'Equipment', 'Pantry', 'Produce', 'Seafood'];
      cy.get(categoryDropdown)
        .find('li:visible span')
        .should(($options) => {
          expect($options.toArray().map((option) => option.textContent?.trim())).to.deep.equal(expectedCategories);
        });
      cy.get(categoryDropdown)
        .find('li:visible span')
        .contains(/^Bakery$/)
        .click();
      cy.get(categoryDropdown).contains('button:visible', /^OK$/).click();
      cell(0, 0).should('have.text', '1010');
      cell(0, 1).should('have.text', 'Sourdough Loaf');
      cell(0, 2).should('have.text', 'Bakery');

      // Cypress keeps the SPA route mounted between tests, so restore the filter state explicitly.
      cy.get('.ms-filter.filter-category:visible').click();
      cy.get(categoryDropdown)
        .find('li:visible span')
        .contains(/^Bakery$/)
        .click();
      cy.get(categoryDropdown).contains('button:visible', /^OK$/).click();
      expectFirstOrderRestored();
    });
  });

  describe('header menu and expression dialog', () => {
    before(visitExample);

    it('offers Add, Edit and Remove in a source header submenu, disabling unavailable actions', () => {
      openMenu('quantity');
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
      openMenu('totalAmount');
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
      openEditor('quantity', 'add');
      cy.get(title).should('have.value', '').and('be.focused').type('Incomplete');
      cy.get(type).should('have.value', 'number');
      cy.get(expression).should('have.value', '');
      save();
      cy.get(dialog).should('be.visible');
      cy.get(expression).should('be.focused');
      cy.get(`${grid} .slick-header-column`).should('have.length', 9);
      cancel();
    });

    it('rejects invalid expression syntax and saves after the expression is corrected', () => {
      openEditor('grossAmount', 'edit');
      cy.get(expression).clear().type('[quantity] +');
      save();
      cy.get(dialog).should('be.visible');
      cy.get(expression).should('have.attr', 'aria-invalid', 'true');
      cy.get(`${dialog} [data-expression-error]`).should('be.visible').and('contain.text', 'syntax');
      cell(0, 5).should('have.text', '$213.06');

      cy.get(expression).clear().type('[quantity][unitPrice]');
      save();
      cy.get(expression).should('have.attr', 'aria-invalid', 'true');
      cy.get(`${dialog} [data-expression-error]`).should('be.visible');
      cell(0, 5).should('have.text', '$213.06');

      cy.get(expression).clear().type('[quantity] * [unitPrice]');
      cy.get(expression).should('have.attr', 'aria-invalid', 'false');
      cy.get(`${dialog} [data-expression-error]`).should('not.be.visible');
      save();
      cy.get(dialog).should('not.be.visible');
      cell(0, 5).should('have.text', '$213.06');
    });

    it('suggests columns and functions and inserts the active suggestion', () => {
      openEditor('quantity', 'add');
      const autocomplete = `${dialog} [data-expression-autocomplete]`;
      cy.get(expression).type('[');
      cy.get(autocomplete).should('be.visible').find('[role="option"]').should('have.length', 9);
      cy.get(expression).type('{downarrow}{enter}').should('have.value', '[category]');

      cy.get(expression).type(' + AB');
      cy.get(autocomplete).should('be.visible').find('[role="option"]').should('have.length', 1).and('contain.text', 'ABS');
      cy.get(expression).type('{enter}').should('have.value', '[category] + ABS()');
      cy.get<HTMLTextAreaElement>(expression).should(($input) => expect($input[0].selectionStart).to.equal('[category] + ABS('.length));
      cy.get(autocomplete).should('not.be.visible');
      cancel();
    });

    it('supports keyboard operation across the Columns, Operators, and Functions pickers', () => {
      openEditor('quantity', 'add');

      picker('columns')
        .find('summary')
        .then(($summary) => $summary[0].focus());
      cy.realPress('Enter');
      picker('columns').should('have.attr', 'open');
      picker('columns')
        .contains('button', /^Gross Amount$/)
        .focus();
      cy.realPress('Enter');
      cy.get(expression).should('be.focused').and('have.value', '[grossAmount]');

      picker('operators')
        .find('summary')
        .then(($summary) => $summary[0].focus());
      cy.realPress('Enter');
      picker('operators').should('have.attr', 'open');
      picker('operators').contains('button', /^\+$/).focus();
      cy.realPress('Enter');
      cy.get(expression).should('be.focused').and('have.value', '[grossAmount] + ');

      picker('functions')
        .find('summary')
        .then(($summary) => $summary[0].focus());
      cy.realPress('Enter');
      picker('functions').should('have.attr', 'open');
      picker('functions').contains('button', /^SUM$/).focus();
      cy.realPress('Enter');
      cy.get<HTMLTextAreaElement>(expression).should(($input) => {
        expect($input).to.be.focused;
        expect($input.val()).to.equal('[grossAmount] + SUM()');
        expect($input[0].selectionStart).to.equal('[grossAmount] + SUM('.length);
      });

      picker('functions')
        .find('summary')
        .then(($summary) => $summary[0].focus());
      cy.realPress('Enter');
      picker('functions').find('button').first().focus().realPress('Escape');
      picker('functions').should('not.have.attr', 'open');
      picker('functions').find('summary').should('be.focused');
      cancel();
    });

    it('prefills the existing expression and display type and omits a self-reference from the Columns picker', () => {
      openEditor('totalAmount', 'edit');
      cy.get(title).should('have.value', 'Total Amount');
      cy.get(type).should('have.value', 'currency');
      cy.get(expression).should('have.value', '[grossAmount] + [taxAmount]');
      cy.get(`${dialog} [data-expression-mirror]`).should(($mirror) => {
        expect($mirror.text()).to.equal('[grossAmount] + [taxAmount]');
        expect(
          [...$mirror[0].querySelectorAll('.slick-calculated-column-token-reference')].map((token) => token.textContent)
        ).to.deep.equal(['[grossAmount]', '[taxAmount]']);
      });
      picker('columns').find('summary').click();
      picker('columns')
        .find('button')
        .should(($buttons) => {
          expect($buttons.toArray().map((button) => button.textContent)).to.deep.equal([
            'Order ID',
            'Product Name',
            'Category',
            'Quantity',
            'Unit Price',
            'Gross Amount',
            'Tax Amount',
            'Budget Status',
          ]);
        });
      cancel();
    });

    it('keeps only one picker open and closes it with Escape while leaving the dialog open', () => {
      openEditor('quantity', 'add');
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
      openEditor('quantity', 'add');
      picker('functions').contains('button', /^SUM$/).should('not.be.visible');
      picker('functions').find('summary').click();
      picker('functions').contains('button', /^SUM$/).click();
      cy.get<HTMLTextAreaElement>(expression)
        .should('have.value', 'SUM()')
        .and('be.focused')
        .and(($input) => expect($input[0].selectionStart).to.equal(4));
      picker('columns').find('summary').click();
      picker('columns')
        .contains('button', /^Gross Amount$/)
        .click();
      cy.get(expression).should('have.value', 'SUM([grossAmount])');
      picker('operators').find('summary').click();
      picker('operators').contains('button', '+').click();
      cy.get(expression).type('10').should('have.value', 'SUM([grossAmount] + 10)');
      cancel();
    });

    it('discards edits when the dialog is closed', () => {
      openEditor('grossAmount', 'edit');
      cy.get(title).clear().type('Discard this');
      cy.get(expression).clear().type('0');
      cy.get(type).select('number');
      cy.get(`${dialog} button[aria-label="Close"]`).click();
      cy.get(dialog).should('not.be.visible');
      header('grossAmount').should('contain.text', 'Gross Amount');
      cell(0, 5).should('have.text', '$213.06');
      openEditor('grossAmount', 'edit');
      cy.get(expression).should('have.value', '[quantity] * [unitPrice]');
      cy.get(type).should('have.value', 'currency');
      cancel();
    });
  });

  describe('runtime calculated columns', () => {
    before(visitExample);

    // Each step uses the column created in the preceding test.
    it('adds a column from a source header and evaluates it for multiple rows', () => {
      openEditor('quantity', 'add');
      cy.get(title).type('Order Total Estimate');
      cy.get(expression).type('SUM([totalAmount] + 10)');
      cy.get(type).select('currency');
      save();
      cy.get(dialog).should('not.be.visible');
      header('calculated-1').should('have.class', 'slick-calculated-column-header').and('contain.text', 'Order Total Estimate');
      cell(0, 9).should('have.text', '$255.02');
      cell(1, 9).should('have.text', '$115.23');
    });

    it('edits the existing name, formula and display format without adding another column', () => {
      openEditor('calculated-1', 'edit');
      cy.get(title).should('have.value', 'Order Total Estimate').clear().type('Adjusted');
      cy.get(expression).should('have.value', 'SUM([totalAmount] + 10)').clear().type('[totalAmount] + 20');
      cy.get(type).select('currency');
      save();
      header('calculated-1').should('contain.text', 'Adjusted');
      cy.get(`${grid} .slick-header-column`).should('have.length', 10);
      cell(0, 9).should('have.text', '$265.02');
      cell(1, 9).should('have.text', '$125.23');
    });

    it('shows a missing-reference error and recovers after the expression is fixed', () => {
      openEditor('calculated-1', 'edit');
      cy.get(expression).clear().type('[unknown]');
      save();
      cell(0, 9).should('have.text', '#REF!');
      openEditor('calculated-1', 'edit');
      cy.get(expression).clear().type('[totalAmount] + 20');
      save();
      cell(0, 9).should('have.text', '$265.02');
    });

    it('adds a runtime calculated column that depends on another runtime column', () => {
      openEditor('quantity', 'add');
      cy.get(title).type('Dependent Estimate');
      cy.get(expression).type('[calculated-1] + 10');
      cy.get(type).select('currency');
      save();
      header('calculated-2').should('have.class', 'slick-calculated-column-header').and('contain.text', 'Dependent Estimate');
      cy.get(`${grid} .slick-header-column`).should('have.length', 11);
      cell(0, 10).should('have.text', '$275.02');
      cell(1, 10).should('have.text', '$135.23');
    });

    it('shows reference errors when a runtime dependency is removed and leaves declared columns intact', () => {
      openMenu('calculated-1');
      chooseCommand('remove');
      header('calculated-1').should('not.exist');
      header('calculated-2').should('be.visible');
      cell(0, 9).should('have.text', '#REF!');
      cy.get(`${grid} .slick-header-column`).should('have.length', 10);
      cell(0, 5).should('have.text', '$213.06');
      cell(0, 6).should('have.text', '$31.96');
      cell(0, 7).should('have.text', '$245.02');
      cell(0, 8).should('have.text', 'Over Budget');

      openMenu('calculated-2');
      chooseCommand('remove');
      header('calculated-2').should('not.exist');
      cy.get(`${grid} .slick-header-column`).should('have.length', 9);
      cell(0, 5).should('have.text', '$213.06');
      cell(0, 6).should('have.text', '$31.96');
      cell(0, 7).should('have.text', '$245.02');
      cell(0, 8).should('have.text', 'Over Budget');
    });

    it('restores a saved calculated-column GridState preset after reload', () => {
      let savedEstimateColumnId = '';
      openEditor('quantity', 'add');
      cy.get(title).type('Saved Estimate');
      cy.get(expression).type('[totalAmount] + 10');
      cy.get(type).select('currency');
      save();
      cy.get(`${grid} .slick-calculated-column-header`)
        .should(($headers) => {
          expect(
            $headers.toArray().some((element) => element.querySelector('.slick-column-name')?.textContent?.trim() === 'Saved Estimate')
          ).to.equal(true);
        })
        .then(($headers) => {
          const savedEstimateHeader = $headers
            .toArray()
            .find((element) => element.querySelector('.slick-column-name')?.textContent?.trim() === 'Saved Estimate');
          savedEstimateColumnId = savedEstimateHeader!.dataset.id!;
        });
      cy.then(() => header(savedEstimateColumnId).should('contain.text', 'Saved Estimate'));

      openMenu('category');
      cy.get('.slick-header-menu:visible [data-command="hide-column"]').click();
      header('category').should('not.exist');

      let savedColumns: Array<{ columnId: string; hidden?: boolean }> = [];
      let savedVisibleColumnIds: string[] = [];
      cy.get('[data-test="save-calculated-columns-grid-state-btn"]').click();
      cy.window().then((window) => {
        const example = (window as any).Example49;
        const state = example.gridBundle.gridStateService.getCurrentGridState(true);
        savedColumns = state.columns.map(({ columnId, hidden }: { columnId: string; hidden?: boolean }) => ({ columnId, hidden }));
        savedVisibleColumnIds = savedColumns.filter(({ hidden }) => !hidden).map(({ columnId }) => columnId);

        expect(savedVisibleColumnIds).to.include(savedEstimateColumnId);
        expect(savedColumns.find(({ columnId }) => columnId === 'category')?.hidden).to.equal(true);
        expect(state.extensions.CalculatedColumnsPlugin.map(({ id }: { id: string }) => id)).to.include(savedEstimateColumnId);
      });

      cy.reload();
      cy.get(`${grid} .slick-header-column`).should(($headers) => {
        expect($headers.toArray().map((element) => element.dataset.id)).to.deep.equal(savedVisibleColumnIds);
      });
      header('category').should('not.exist');
      cy.then(() => header(savedEstimateColumnId).should('contain.text', 'Saved Estimate'));

      cy.then(() => {
        const savedEstimateCell = savedVisibleColumnIds.indexOf(savedEstimateColumnId);
        cell(0, savedEstimateCell).should('have.text', '$255.02');
        cell(1, savedEstimateCell).should('have.text', '$115.23');
      });

      cy.window().then((window) => {
        const bundle = (window as any).Example49.gridBundle;
        const allColumnIds = bundle.slickGrid.getColumns().map((column: { id: string }) => column.id);
        bundle.gridService.showColumnByIds(allColumnIds, { autoResizeColumns: false, triggerEvent: false });
      });
    });
  });
});
