// Importa comandos customizados
import "./commands";

// Evita que exceções não tratadas da aplicação (fora do controle do teste)
// derrubem a execução da suíte de testes.
Cypress.on("uncaught:exception", () => {
  return false;
});
