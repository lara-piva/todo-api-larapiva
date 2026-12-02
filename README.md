# API de Tarefas

**Aluno(a):** Lara Caroliny Cardoso Piva

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.

## Endpoints

| Método | Rota | O que faz | Status de sucesso |
| :--- | :--- | :--- | :---: |
| GET | `/tarefas` | Lista todas as tarefas (com filtro opcional por `status` e `prioridade`) | 200 |
| GET | `/tarefas/:id` | Busca uma tarefa específica pelo ID | 200 |
| POST | `/tarefas` | Cadastra uma nova tarefa | 201 |
| PUT | `/tarefas/:id` | Atualiza todos os dados de uma tarefa existente | 200 |
| PATCH | `/tarefas/:id` | Atualiza parcialmente os dados de uma tarefa existente | 200 |
| DELETE | `/tarefas/:id` | Remove uma tarefa pelo ID | 204 |
| GET | `/categorias` | Lista todas as categorias cadastradas | 200 |
| GET | `/categorias/:id` | Busca uma categoria específica pelo ID | 200 |
| POST | `/categorias` | Cadastra uma nova categoria | 201 |
| DELETE | `/categorias/:id` | Remove uma categoria pelo ID (desde que não possua tarefas) | 204 |
| PUT | `/categorias/:id` | Atualiza o nome de uma categoria existente | 200 |
| PATCH | `/categorias/:id` | Atualiza parcialmente o nome de uma categoria existente | 200 |

## Diagrama de classes

![Diagrama de classes](docs/diagrama-classes.png)

---

# Acompanhamento do projeto

**Quadro usado:** _(preencher: GitHub Projects ou Trello)_

## Sprint 1 — Tarefas

**Quadro no início:**

![Quadro no início do Sprint 1](docs/sprint1-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: _(preencher)_ de 14 · Bônus: _(preencher)_ de 5

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](docs/sprint2-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](docs/sprint2-fim.png)

**Placar do `npm run conferir`:** Sprint 1: _(preencher)_ de 14 · Sprint 2: _(preencher)_ de 8 · Bônus: _(preencher)_ de 5

## Reflexão final

- **O que aprendi:** Aprendi a estruturar e desenvolver uma API REST completa seguindo o padrão MVC (separando rotas, controllers e services) conectada ao MySQL. Também consolidei o uso de chaves estrangeiras e `LEFT JOIN` para relacionar tabelas (`tarefas` e `categorias`), além de aplicar validações de dados e tratamento de erros HTTP específicos (como 400, 404 e 409). Na parte de gestão, pratiquei o planejamento com diagrama de classes, a organização de tarefas em Sprints usando quadro Kanban e o versionamento contínuo com commits organizados por história.
- **O que foi mais difícil:** A maior dificuldade foi no Sprint 2, durante a integração entre as tabelas de tarefas e categorias. Foi preciso ter bastante atenção ao ajustar as consultas SQL com `LEFT JOIN` para evitar ambiguidade na coluna `id` (`WHERE tarefas.id = ?`) e ao configurar o middleware `tratarErros.js` para capturar os erros de integridade referencial do banco (`ER_NO_REFERENCED_ROW_2` e `ER_ROW_IS_REFERENCED_2`) e convertê-los nas respostas 400 e 409.
- **O que eu faria diferente:** Eu teria dedicado mais tempo no início do planejamento para revisar minuciosamente cada detalhe do contrato da API (como os nomes exatos das colunas, status sem acento e tipos de retorno) antes de escrever o código, evitando retrabalho nos ajustes das queries e validações. Além disso, organizaria melhor o tempo dos Sprints para implementar todos os desafios bônus com mais calma.