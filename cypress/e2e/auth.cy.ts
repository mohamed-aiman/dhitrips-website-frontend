describe('Authentication', () => {
  describe('Login', () => {
    beforeEach(() => {
      cy.visit('/auth/login')
    })

    it('should display login form', () => {
      cy.contains('Log In').should('be.visible')
      cy.get('input[type="email"]').should('be.visible')
      cy.get('input[type="password"]').should('be.visible')
    })

    it('should show validation errors for empty form', () => {
      cy.get('button[type="submit"]').click()
      // Browser native validation should prevent submission
      cy.url().should('include', '/auth/login')
    })

    it('should navigate to register page', () => {
      cy.contains('Sign Up').click()
      cy.url().should('include', '/auth/register')
    })
  })

  describe('Register', () => {
    beforeEach(() => {
      cy.visit('/auth/register')
    })

    it('should display register form', () => {
      cy.contains('Sign Up').should('be.visible')
      cy.get('input[type="email"]').should('be.visible')
      cy.get('input[type="password"]').should('have.length.at.least', 1)
    })

    it('should navigate to login page', () => {
      cy.contains('Log In').click()
      cy.url().should('include', '/auth/login')
    })
  })
})
