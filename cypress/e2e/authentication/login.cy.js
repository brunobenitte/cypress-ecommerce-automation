describe('Authentication - Login', () => {

    it('TC-003 - Should reject login with invalid credentials', () => {

        cy.visit('/login') 

        cy.get('[data-qa="login-email"]').type('invalid-user-qa@example.invalid')

        cy.get('[data-qa="login-password"]').type('InvalidPassword123!')

        cy.get('[data-qa="login-button"]').click()

        cy.contains('Your email or password is incorrect!').should('be.visible')

        cy.location('pathname').should('eq', '/login')

        cy.get('[data-qa="login-button"]').should('be.visible')

    })
})    