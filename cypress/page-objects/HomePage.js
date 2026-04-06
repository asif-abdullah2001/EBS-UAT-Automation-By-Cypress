class HomePage {
  // Selectors
  elements = {
    kitchenSinkHeader: () => cy.xpath("//h1[contains(text(), 'kitchen sink')]"),
    utilitiesLink: () => cy.xpath("//a[contains(text(), 'Utilities')]")
  };

  // Actions
  visit() {
    cy.visit('/');
  }

  getHeader() {
    return this.elements.kitchenSinkHeader();
  }

  clickUtilities() {
    this.elements.utilitiesLink().click();
  }
}

export default new HomePage();
