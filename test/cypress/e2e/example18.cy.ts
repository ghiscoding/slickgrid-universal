describe('Example 18 - Real-Time Trading Platform', () => {
  const titles = [
    'Company',
    'Symbol',
    'Market',
    'Type',
    'Change',
    'Price',
    'Quantity',
    'Amount',
    'Currency',
    'Price History',
    'Execution Timestamp',
  ];
  const GRID_ROW_HEIGHT = 40;

  it('should display Example title', () => {
    cy.visit(`${Cypress.config('baseUrl')}/example18`);
    cy.get('h3').should('contain', 'Example 18 - Real-Time Trading Platform');
  });

  it('should have exact column titles on 1st grid', () => {
    cy.get('.grid18')
      .find('.slick-header-columns')
      .children()
      .each(($child, index) => expect($child.text()).to.eq(titles[index]));
  });

  it('should check first 5 rows and expect certain data', () => {
    for (let i = 0; i < 5; i++) {
      cy.get(`[data-row="${i}"] > .slick-cell:nth(3)`).contains(/Buy|Sell$/);
      cy.get(`[data-row="${i}"] > .slick-cell:nth(4)`).contains(/\$\(?[0-9.]*\)?/);
      cy.get(`[data-row="${i}"] > .slick-cell:nth(5)`).contains(/\$[0-9.]*/);
      cy.get(`[data-row="${i}"] > .slick-cell:nth(6)`).contains(/\d$/);
      cy.get(`[data-row="${i}"] > .slick-cell:nth(7)`).contains(/\$[0-9.]*/);
      cy.get(`[data-row="${i}"] > .slick-cell:nth(8)`).contains(/CAD|USD$/);
    }
  });

  it('should find multiple green & pink backgrounds to show gains & losses when in real-time mode', () => {
    cy.get('#refreshRateRange').invoke('val', 5).trigger('change');

    cy.get('.changed-gain').should('have.length.gt', 2);
    cy.get('.changed-loss').should('have.length.gt', 2);
  });

  it('should NOT find any green neither pink backgrounds when in real-time is stopped', () => {
    cy.get('[data-test="highlight-input"]').type('{backspace}{backspace}');
    cy.get('[data-test="stop-btn"]').click();

    cy.wait(5);
    cy.get('.changed-gain').should('have.length', 0);
    cy.get('.changed-loss').should('have.length', 0);
    cy.wait(1);
    cy.get('.changed-gain').should('have.length', 0);
    cy.get('.changed-loss').should('have.length', 0);
  });

  it('should Group by 1st column "Currency" and expect 2 groups with Totals when collapsed', () => {
    cy.get('.slick-header-column:nth(8)').contains('Currency').drag('.slick-dropzone', { force: true });

    cy.get('.slick-group-toggle-all').click();

    cy.get(`[data-row="${0}"] > .slick-cell:nth(0) .slick-group-toggle.collapsed`).should('have.length', 1);
    cy.get(`[data-row="${0}"] > .slick-cell:nth(0) .slick-group-title`).should('contain', 'Currency: CAD');
    cy.get(`[data-row="${1}"] > .slick-cell:nth(7)`).contains(/\$[0-9,.]*/);

    cy.get(`[data-row="${2}"] > .slick-cell:nth(0) .slick-group-toggle.collapsed`).should('have.length', 1);
    cy.get(`[data-row="${2}"] > .slick-cell:nth(0) .slick-group-title`).should('contain', 'Currency: USD');
    cy.get(`[data-row="${3}"] > .slick-cell:nth(7)`).contains(/\$[0-9,.]*/);
  });
});
