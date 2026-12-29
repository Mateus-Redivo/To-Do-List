# Aula 4 — Validação, erros e Swagger

**Objetivo:** responder bem quando algo dá errado e documentar a API.

## Conceitos
- Tipo do TypeScript não valida o que chega pela rede: para isso usamos o Zod.
- `safeParse` e `z.infer`.
- Middleware de erro do Express e o formato `ProblemDetail`.
- Nunca expor detalhes internos em um erro 500.
- OpenAPI e Swagger UI.

## Passo a passo
1. Criar o `taskRequestSchema`.
2. Criar as classes de erro e o `errorHandler`.
3. Provocar cada erro pelo Bruno e conferir o status.
4. Descrever as rotas em `config/openapi.ts`.

## Exercício
Impedir título com menos de 3 caracteres, com mensagem em português.

## Erros comuns
- Usar `req.body` sem validar.
- Registrar o `errorHandler` antes das rotas.
- Declarar o middleware de erro com três parâmetros: o Express só o reconhece com quatro.
