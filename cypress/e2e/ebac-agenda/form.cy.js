/// <reference types="cypress" />

describe('Testes da agenda de contatos', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve preencher e adicionar um novo contato', () => {
        cy.get('input[type="text"]').type('Matheus')
        cy.get('input[type="email"]').type('mateus@gmail.com')
        cy.get('input[type="tel"]').type('51 984304723')

        cy.get('button[type="submit"]').click()
    })

    it('Deve editar o contato e salvar', () => {
        cy.get(':nth-child(2) > .sc-gueYoa > .edit').click()

        cy.get('input[type="text"]').type('{selectAll}{del}')
        cy.get('input[type="email"]').type('{selectAll}{del}')
        cy.get('input[type="tel"]').type('{selectAll}{del}')

        cy.get('input[type="text"]').type('Kratos')
        cy.get('input[type="email"]').type('atreus@olympus.com')
        cy.get('input[type="tel"]').type('VIXLIII-XCVIIIV-CDXI')

        cy.get('.alterar').click()
    })

    it('Deve editar o contato e cancelar a edição', () => {
        cy.get(':nth-child(3) > .sc-gueYoa > .edit').click()

        cy.get('.cancelar').click()
    })

    it('Deve deletar um contato', () => {
        cy.get(':nth-child(4) > .sc-gueYoa > .delete').click()
    })
})