import homePage from "../page-objects/HomePage";

describe('POM and XPath Test', () => {
  beforeEach(() => {
    homePage.visit();
  });

  it('Verify header content using Page Object and XPath', () => {
    homePage.getHeader().should('be.visible').and('contain.text', 'Kitchen Sink');
  });

  it('Click on utilities using Page Object and XPath', () => {
    homePage.clickUtilities();
    cy.url().should('include', '/utilities');
  });
});
