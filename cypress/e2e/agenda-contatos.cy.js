/// <reference types="cypress" />

describe("Agenda de Contatos - EBAC", () => {
  const sufixo = () => Date.now();

  beforeEach(() => {
    cy.visit("/");
  });

  context("Inclusão de contato", () => {
    it("deve incluir um novo contato com sucesso e exibi-lo na listagem", () => {
      const nome = `Maria Teste ${sufixo()}`;
      const telefone = "11987654321";
      const email = `maria.${sufixo()}@teste.com`;

      cy.preencherFormularioContato({ nome, telefone, email });
      cy.salvarContato();

      cy.contains(nome).should("be.visible");
      cy.contains(telefone).should("exist");
      cy.contains(email).should("exist");
    });
  });

  context("Alteração de contato", () => {
    it("deve alterar os dados de um contato existente", () => {
      const nome = `Alteracao Teste ${sufixo()}`;
      const telefone = "11912345678";
      const email = `alteracao.${sufixo()}@teste.com`;

      cy.preencherFormularioContato({ nome, telefone, email });
      cy.salvarContato();
      cy.contains(nome).should("be.visible");

      const novoTelefone = "11999998888";
      const novoEmail = `alterado.${sufixo()}@teste.com`;

      cy.cartaoDoContato(nome);
      cy.get("@cartao").within(() => {
        cy.contains("button", /editar/i).click();
      });

      cy.preencherFormularioContato({
        nome,
        telefone: novoTelefone,
        email: novoEmail,
      });

      cy.salvarContato();

      cy.contains(novoTelefone).should("be.visible");
      cy.contains(novoEmail).should("exist");
    });
  });

  context("Remoção de contato", () => {
    it("deve remover um contato existente da listagem", () => {
      const nome = `Remocao Teste ${sufixo()}`;
      const telefone = "11911112222";
      const email = `remocao.${sufixo()}@teste.com`;

      cy.preencherFormularioContato({ nome, telefone, email });
      cy.salvarContato();
      cy.contains(nome).should("be.visible");

      cy.cartaoDoContato(nome);
      cy.get("@cartao").within(() => {
        cy.contains("button", /deletar|excluir|remover/i).click();
      });

      cy.contains(nome).should("not.exist");
    });
  });
});