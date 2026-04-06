describe('Cypress Initial Test', () => {
  it('Visits the Cypress example page', () => {
    cy.visit('/')
    cy.contains('kitchen sink').should('be.visible')
  })
})
