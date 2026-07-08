# Testes E2E - Agenda de Contatos (EBAC) com Cypress

Projeto de testes automatizados criado com [Cypress](https://www.cypress.io/) para
validar as funcionalidades de **inclusão**, **alteração** e **remoção** de
contatos da aplicação:

🔗 https://ebac-agenda-contatos-tan.vercel.app/

## Estrutura do projeto

```
cypress-agenda-contatos/
├── cypress/
│   ├── e2e/
│   │   └── agenda-contatos.cy.js   # Testes de inclusão, alteração e remoção
│   ├── fixtures/
│   │   └── contatos.json           # Massa de dados usada nos testes
│   └── support/
│       ├── commands.js             # Comandos customizados (preencher/salvar contato)
│       └── e2e.js                  # Configurações globais dos testes
├── cypress.config.js                # Configuração do Cypress (baseUrl, viewport, etc.)
├── package.json
└── README.md
```

## Pré-requisitos

- Node.js 16+ instalado
- NPM

## Instalação

```bash
npm install
```

## Executando os testes

**Modo interativo (recomendado para acompanhar visualmente):**

```bash
npm run cy:open
```

Depois selecione **E2E Testing** > o navegador desejado > o arquivo
`agenda-contatos.cy.js`.

**Modo headless (linha de comando, útil para CI):**

```bash
npm run cy:run
```

## Sobre os seletores utilizados

A aplicação alvo é uma SPA em React. Os testes foram escritos com seletores
flexíveis (`cy.contains`, `placeholder`, `type` do input, texto do botão) para
funcionar mesmo com pequenas variações de nomenclatura dos campos/botões.

Caso algum teste falhe por não encontrar um elemento, abra o Cypress em modo
interativo (`npm run cy:open`), use o **Selector Playground** para conferir o
seletor real usado pela aplicação e ajuste os arquivos:

- `cypress/support/commands.js` — para os campos do formulário e botão de salvar
- `cypress/e2e/agenda-contatos.cy.js` — para os botões de editar/excluir e
  textos de confirmação

## Cenários cobertos

| Funcionalidade | Cenário |
|---|---|
| Inclusão | Adicionar um novo contato preenchendo o formulário e validar que ele aparece na listagem |
| Inclusão | Tentar salvar um contato sem preencher os campos obrigatórios |
| Alteração | Editar os dados de um contato já cadastrado e validar que a listagem reflete os novos valores |
| Remoção | Excluir um contato existente e validar que ele deixa de aparecer na listagem |

## Publicando no repositório do curso (branch `exercicio_cypress`)

A partir da raiz do repositório do curso:

```bash
# 1. Atualize sua branch principal
git checkout main
git pull origin main

# 2. Crie e mude para a nova branch
git checkout -b exercicio_cypress

# 3. Copie o conteúdo desta pasta (cypress-agenda-contatos) para dentro
#    do repositório do curso, por exemplo em um diretório próprio:
#    cp -r cypress-agenda-contatos/* caminho/do/repositorio/exercicio-cypress/

# 4. Adicione, faça commit e envie a branch
git add .
git commit -m "Adiciona testes Cypress para Agenda de Contatos (inclusão, alteração e remoção)"
git push origin exercicio_cypress
```

Depois disso, é só copiar o link do repositório (e, se desejar, o link direto
para a branch `exercicio_cypress`) e enviá-lo pela plataforma do curso.
