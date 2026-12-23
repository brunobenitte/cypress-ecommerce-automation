describe ('Authentication - Logout', () => {

    it('TC-004 - Should log out the authenticated user', () => {

        cy.login()

        cy.get('a[href="/logout"]').click()

        cy.location('pathname').should('eq', '/login')

        cy.get('[data-qa="login-button"]').should('be.visible')

        cy.reload()

        cy.get('a[href="/logout"]').should('not.exist')

    })
})    
