# Aula 3 — Arquitetura em camadas

**Objetivo:** separar responsabilidades.

## Conceitos
- Rota liga o endereço; controller fala HTTP; service aplica regras; repository acessa dados.
- Classe e injeção de dependência pelo construtor.
- `interface` como contrato: o service não sabe qual banco existe por trás.
- DTO: o que entra e sai não é a linha do banco.
- Mapper escrito à mão.

## Passo a passo
1. Criar `TaskRequest`, `TaskResponse` e `taskMapper`.
2. Criar a interface `TaskRepository` e o `PrismaTaskRepository`.
3. Mover a lógica para `TaskService` e criar `TaskNotFoundError` e o método `getTask`.
4. Criar `TaskController` e `taskRoutes`.
5. Juntar as peças em `createApp`.

## Exercício
Criar `GET /api/tasks/pendentes` passando pelas três camadas.

## Perguntas para a turma
- Por que não devolver a linha do banco direto?
- Por que os métodos do controller são arrow functions?
- Por que a rota `/pendentes` precisa vir antes de `/:id`?
