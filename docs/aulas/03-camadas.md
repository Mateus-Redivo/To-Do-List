# Aula 3 — Arquitetura em camadas

**Objetivo:** separar responsabilidades.

## Conceitos
- Controller fala HTTP; service aplica regras; repository acessa dados.
- Injeção de dependência pelo construtor.
- DTO: o que entra e sai não é a entidade.
- Mapper escrito à mão.
- `@Transactional` e *dirty checking*.

## Passo a passo
1. Criar `TaskRequest`, `TaskResponse` e `TaskMapper`.
2. Mover a lógica do controller para `TaskService`.
3. Criar `TaskNotFoundException` e o método `getTask`.
4. Deixar cada método do controller com uma linha.

## Exercício
Criar `GET /api/tasks/pendentes` passando pelas três camadas.

## Perguntas para a turma
- Por que não devolver a entidade direto?
- Por que `completed` é `Boolean` no request e `boolean` no response?
- Por que o `update` não chama `save()`?
