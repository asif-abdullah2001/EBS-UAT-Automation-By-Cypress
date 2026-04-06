class LoginPage {
  // Selectors
  elements = {
    firstLoginBtn: () => cy.xpath("//a[contains(@class, 'btn-login') and contains(text(), 'Login')]"),
    secondLoginBtn: () => cy.xpath("//a[contains(@class, 'ebs-login') and contains(text(), 'Log In')]")
  };

  // Actions
  visit() {
    cy.visit('https://uat-crm.oss.net.bd/login#ebsPortal');
  }

  clickFirstLogin() {
    this.elements.firstLoginBtn().click();
  }

  clickSecondLogin() {
    this.elements.secondLoginBtn().click();
  }

  /**
   * Encapsulates the entire login process including cross-origin redirection.
   * @param {string} username 
   * @param {string} password 
   */
  login(username, password) {
    cy.origin('https://idp.ba-systems.com', { args: { username, password } }, ({ username, password }) => {
      // Keycloak specific selectors
      cy.get('#username').type(username);
      cy.get('#password').type(password);
      cy.get('#password').type('{enter}'); // Or cy.get('#kc-login').click();
    });
  }
}

export default new LoginPage();
