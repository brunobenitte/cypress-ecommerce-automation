describe('Authentication - Login', () => {

    it('TC-002 - Should log in with valid credentials', () => {
  cy.visit('/login')

  cy.env(['LOGIN_EMAIL', 'LOGIN_PASSWORD', 'LOGIN_USERNAME'], {
    log: false
  }).then(({ LOGIN_EMAIL, LOGIN_PASSWORD, LOGIN_USERNAME }) => {

    cy.get('[data-qa="login-email"]')
      .type(LOGIN_EMAIL, { log: false })

    cy.get('[data-qa="login-password"]')
      .type(LOGIN_PASSWORD, {
        log: false,
        parseSpecialCharSequences: false
      })

    cy.get('[data-qa="login-button"]').click()

    cy.contains(`Logged in as ${LOGIN_USERNAME}`)
      .should('be.visible')

    cy.get('a[href="/logout"]').should('be.visible')
  })
})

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