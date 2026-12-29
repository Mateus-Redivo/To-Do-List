# Backend

## Requisitos

Node 26 (ou 24) e, para rodar a aplicação, o MySQL (`docker compose up -d database`).

## Comandos

```bash
npm install          # instala e gera o cliente do Prisma
npm run migrate      # cria as tabelas
npm run dev          # sobe a API e reinicia a cada alteração
npm run verify       # tipos + testes + cobertura mínima de 80%
```

## Estrutura

```text
src/
  routes/       taskRoutes
  controller/   TaskController
  service/      TaskService
  repository/   TaskRepository (interface), PrismaTaskRepository
  model/        Task
  dto/          schemas Zod de entrada, saída e erro
  mapper/       taskMapper
  exceptions/   classes de erro e errorHandler
  config/       env, cors, openapi
  app.ts        monta a aplicação
  server.ts     liga ao banco e sobe o servidor
prisma/         schema.prisma e migrations
test/           testes e repository em memória
```

## Configuração

| Variável de ambiente | Padrão |
|----------------------|--------|
| `DATABASE_URL` | `mysql://todolist_user:todolist_password@localhost:3406/todolist_db` |
| `PORT` | `8080` |

## Decisões de projeto

- **Sem etapa de build:** o Node executa o TypeScript; o `tsc` só confere os tipos.
- **Zod nos DTOs:** o mesmo schema valida, gera o tipo e documenta.
- **Mapper manual:** cada campo é copiado à vista do aluno.
- **Repository como interface:** os testes usam uma versão em memória.
- **Erro para "não encontrado":** o controller não precisa tratar `null`.

## Documentação interativa

<http://localhost:8080/swagger-ui.html> (JSON em `/v3/api-docs`).
