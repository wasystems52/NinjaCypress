

describe('Login', () => {
  it('Deve logar com sucesso', () => {
    cy.comecar()
    cy.submeterlogin('papito@webdojo.com', 'katana123')

    cy.get('[data-cy="user-name"]')
      .should('be.visible')
      .and('have.text', 'Fernando Papito')

    cy.get('[data-cy="welcome-message"]')
      .should('be.visible')
      .and('have.text', 'Olá QA, esse é o seu Dojo para aprender Automação de Testes.')


  })

  it('Não deve logar com senha incorreta', () => {
    cy.comecar()
    cy.submeterlogin('papito@webdojo.com', 'katana12')

    cy.contains('Acesso negado! Tente novamente')
      .should('be.visible')

  })
  it('Não deve logar com email incorreta', () => {
    cy.comecar()
    cy.submeterlogin('papito@webdjo.com', 'katana123')

    cy.contains('Acesso negado! Tente novamente')
      .should('be.visible')


  })
})
