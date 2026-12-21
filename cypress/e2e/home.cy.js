describe('Home Page', () => {
    it('TC-001 - Should display featured products on the home page', () => {

      cy.visit('/')

      cy.contains('h2', 'Features Items')
        .should('be.visible')
    })

})  