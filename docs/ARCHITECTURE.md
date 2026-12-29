# Arquitetura

## Visão geral

```mermaid
flowchart LR
    Web["Web · React<br/>:5173 dev · :3000 Docker"]
    Mobile["Mobile · Expo"]

    subgraph API["API Express :8080"]
        direction TB
        Controller["TaskController<br/>HTTP"] --> Service["TaskService<br/>regras"]
        Service --> Mapper["TaskMapper<br/>Task ↔ DTOs"]
        Service --> Repository["TaskRepository<br/>acesso a dados"]
    end

    DB[("MySQL :3406")]

    Web -->|"/api/tasks"| Controller
    Mobile -->|"/api/tasks"| Controller
    Repository --> DB
```

## Camadas do backend

| Peça | Responsabilidade | Não deve |
|------|------------------|----------|
| `TaskController` | receber HTTP, validar a entrada, definir o status | ter regra de negócio |
| `taskRoutes` | ligar endereço e método ao controller | ter lógica |
| `TaskService` | regras | conhecer HTTP |
| `taskMapper` | converter entidade ↔ DTO, campo a campo | acessar o banco |
| `TaskRepository` | acessar o banco | ter regra de negócio |
| `Task` | representar a linha da tabela | sair do backend |
| `TaskRequest` / `TaskResponse` | contrato de entrada e saída da API | conhecer o banco |
| `errorHandler` | transformar erros em respostas de erro | |

## Camadas na web e no mobile

| Pasta | Papel | Paralelo com o backend |
|-------|-------|------------------------|
| `types/` | formato dos dados | DTOs |
| `services/` | falar com a API | repository |
| `hooks/` | estado e ações | service |
| `components/` | tela | controller (a "porta" para o usuário) |

O paralelo é uma ajuda para entender a divisão de responsabilidades, não uma equivalência exata.

## Fluxo de uma requisição

```mermaid
sequenceDiagram
    participant T as Tela
    participant H as useTasks
    participant A as taskApi
    participant C as TaskController
    participant S as TaskService
    participant R as TaskRepository
    participant DB as MySQL

    T->>H: toggleTask(1)
    H->>A: taskApi.toggle(1)
    A->>C: PATCH /api/tasks/1/toggle
    C->>S: toggle(1)
    S->>R: findById(1)
    R->>DB: SELECT
    S->>S: completed = !completed
    S->>R: update(task)
    R->>DB: UPDATE
    S-->>C: TaskResponse
    C-->>A: 200 + JSON
    A-->>H: Task
    H-->>T: atualiza só esse item
```

## Erros

Todos seguem o formato `ProblemDetail` ([RFC 9457](https://www.rfc-editor.org/rfc/rfc9457)):

```json
{
  "status": 400,
  "title": "Bad Request",
  "detail": "Verifique os campos informados",
  "errors": { "title": "O título é obrigatório" }
}
```

| Status | Quando |
|--------|--------|
| 400 | validação, JSON inválido, id que não é número |
| 404 | tarefa ou endereço inexistente |
| 405 | método HTTP não permitido |
| 409 | a mesma tarefa foi alterada ao mesmo tempo |
| 415 | `Content-Type` diferente de JSON |
| 500 | erro inesperado (detalhes só no log) |

## Concorrência

Duas requisições podem ler a mesma tarefa e uma sobrescrever a outra. O campo `version` evita isso: o
`UPDATE` só funciona se a versão ainda for a que foi lida; caso contrário a API responde 409.

Detectar que o usuário editou um formulário desatualizado exigiria enviar a versão ao cliente (bom
exercício).

## Banco de dados

As tabelas são criadas pelas migrations do Prisma em `backend/prisma/migrations`. Para mudar o banco,
altere o `schema.prisma` e gere uma nova migration; nunca edite uma já aplicada.

## CORS e proxy

Na web, o Vite (desenvolvimento) e o nginx (Docker) repassam `/api` para o backend, então o navegador
enxerga uma só origem. O CORS configurado em `config/cors.ts` vale para chamadas diretas de outra origem,
como o Expo no navegador. O app nativo não passa por CORS.
