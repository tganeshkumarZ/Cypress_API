describe('flip_login', () => {
  beforeEach(()=>{
    cy.visit('https://www.flipkart.com/')
  })
  it('User go to the WebPage', () => {
    //cy.visit('https://www.flipkart.com/')
    cy.get('[aria-label="Flipkart"]').should('be.visible')
  })
  it('User go the login',()=>{
    //cy.wait(5000)
    cy.get('[title="Login"]').eq(0).trigger('Mouseover')
    cy.get('[title="Sign Up"]').click()
    cy.wait(4000)
    cy.contains("Looks like you're new here!").should('be.visible')
  })
})