# Aula 2 — Docker, MySQL, Prisma e migrations

**Objetivo:** guardar as tarefas em um banco de verdade.

## Conceitos
- Container, imagem, porta e volume.
- Tabela, chave primária e SQL.
- ORM: o `model` do Prisma e o cliente gerado a partir dele.
- Migration: o histórico versionado do banco.
- `Promise`, `async` e `await`: o banco responde depois.

## Passo a passo
1. `docker compose up -d database`.
2. `npm install prisma@7 @prisma/client@7 @prisma/adapter-mariadb@7`.
3. Escrever o `model Task` em `prisma/schema.prisma` e o `prisma.config.ts`.
4. `npm run migrate:dev -- --name criar_tabela_tasks` e ler o SQL criado.
5. `npm run generate` e trocar o array pelo `prisma.task`.

O `migrate:dev` precisa de um usuário que possa criar bancos. Em aula, use no `backend/.env`:
`DATABASE_URL=mysql://root:root_password@localhost:3406/todolist_db`.

## Exercício
Adicionar `createdAt DateTime @default(now())` e gerar a migration.

## Erros comuns
- Editar uma migration já aplicada (erro de checksum).
- Mudar o `schema.prisma` e esquecer o `npm run generate`.
- Esquecer o `await`: a resposta sai como `{}`.

**Referência:** `prisma/`, `repository/PrismaTaskRepository.ts`.
