Cypress.Commands.add("preencherFormularioContato", (contato) => {
  const { nome, telefone, email } = contato;

  if (nome) {
    cy.get('input[placeholder="Nome"]').clear().type(nome);
  }
  if (email) {
    cy.get('input[placeholder="E-mail"]').clear().type(email);
  }
  if (telefone) {
    cy.get('input[placeholder="Telefone"]').clear().type(telefone);
  }
});

Cypress.Commands.add("salvarContato", () => {
  cy.get("body").then(($body) => {
    const botoes = $body
      .find("button")
      .filter((_, el) => /adicionar|atualizar|salvar/i.test(el.textContent));
    if (botoes.length) {
      cy.wrap(botoes.first()).click();
    } else {
      cy.get("button").first().click();
    }
  });
});

// Acha o "cartão" do contato: sobe a árvore a partir do texto do nome
// até achar um elemento que também contenha os botões (Editar/Deletar)
Cypress.Commands.add("cartaoDoContato", (nome) => {
  cy.contains(nome).then(($el) => {
    let el = $el[0];
    while (el && el.parentElement) {
      el = el.parentElement;
      if (el.querySelector("button")) {
        cy.wrap(el).as("cartao");
        return;
      }
    }
    cy.wrap($el).as("cartao");
  });
});