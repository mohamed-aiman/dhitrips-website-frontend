describe('Property Search', () => {
  beforeEach(() => {
    cy.visit('/search')
  })

  it('should display search results page', () => {
    cy.contains('Search Results').should('be.visible')
  })

  it('should filter properties by price', () => {
    cy.get('input[placeholder="Min"]').type('100')
    cy.get('input[placeholder="Max"]').type('500')
    cy.contains('Apply').click()

    // Verify URL updated with filters
    cy.url().should('include', 'min_price=100')
    cy.url().should('include', 'max_price=500')
  })

  it('should navigate to property detail page', () => {
    // Wait for properties to load
    cy.get('[data-testid="property-card"]').first().click()

    // Verify we're on property detail page
    cy.url().should('include', '/properties/')
  })
})
