describe('Formulario de consultoria', () => {

    it('Deve solicitar consultoria individual', () => {

        cy.comecar()
        cy.submeterlogin('papito@webdojo.com', 'katana123')

        /** cy.contains('h4', 'Formulários')
         .parent()
         .parent()
         .parent()
         .should('be.visible')   */

        // cy.goTo('Formulários', 'Consultoria')
        cy.goTo('Formulários', 'Consultoria')

        // cy.get('#name').type('Fernando Papito')

        cy.get('input[placeholder="Digite seu nome completo"]').type('Fernando Papito')

        // cy.get('#email').type('papito@teste.com.br')

        cy.get('input[placeholder="Digite seu email"]').type('papito@teste.com.br')

        cy.get('input[placeholder="(00) 00000-0000"]')
            .type('(11) 99999-1000')
            .should('have.value', '(11) 99999-1000')

        //cy.get('#consultancyType').select('inCompany')
        cy.contains('label', 'Tipo de Consultoria')
            .parent()
            .find('select')
            .select('Individual')

        cy.contains('span', 'Pessoa Jurídica')
            .parent()
            .find('input')
            .should('not.be.checked');


        // Agora você valida que o Pessoa Física mudou de estado
        cy.contains('span', 'Pessoa Física')
            .parent()
            .find('input')
            .check();



        //cy.get('input[placeholder="00.000.000/0000-00"]')
        //   .type('12.345.678/0001-90') - pode ser feito assim, mas vamos fazer de outra forma para treinar o uso do contains

        /*cy.contains('label', 'CNPJ') // mais uma vez, vamos usar o contains para localizar o label e depois navegar para o input
           .parent()
           .find('input[placeholder="00.000.000/0000-00"]')
           .type('12.345.678/0001-90')
           .should('have.value', '12.345.678/0001-90') // mais certo do que validar o valor do input, é validar o valor do input com o placeholder correto, assim se o placeholder mudar, o teste vai falhar e você vai saber que precisa atualizar o teste
*/

        cy.contains('label', 'CPF')
            .parent()
            .find('input[placeholder="000.000.000-00"]')
            .type('65602530070')
            .should('have.value', '656.025.300-70')


        const discoveryChannels = [

            'Instagram',
            'LinkedIn',
            'Udemy',
            'YouTube',
            'Amigo'
        ]

        discoveryChannels.forEach((channel) => {
            cy.contains('label', channel)
                .find('input')
                .check()
                .should('be.checked')

            cy.get('input[type="file"')
                .selectFile('./cypress/fixtures/1.pdf', { force: true })

            cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
                .type('It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for lorem ipsum will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).', { delay: 0 })

            const techs = ['Cypress', 'React', 'Node.js', 'Vue.js', 'Angular']

            techs.forEach((tech) => {

                cy.get('#technologies')

                    .type(`${tech}{enter}`);

                cy.contains('span', tech)
                    .should('be.visible')
            })

            cy.get('input[type="checkbox"]').check();

            cy.contains('button', 'Enviar formulário').click()

        })

    })
})
