Cypress.Commands.add('login', () => {

  cy.visit('/login')

  cy.env(['LOGIN_EMAIL', 'LOGIN_PASSWORD'], {
    log: false
  }).then(({ LOGIN_EMAIL, LOGIN_PASSWORD }) => {

    cy.get('[data-qa="login-email"]')
      .type(LOGIN_EMAIL, { log: false })

    cy.get('[data-qa="login-password"]')
      .type(LOGIN_PASSWORD, {
        log: false,
        parseSpecialCharSequences: false
      })

    cy.get('[data-qa="login-button"]').click()

    cy.get('a[href="/logout"]').should('be.visible')
  })
})