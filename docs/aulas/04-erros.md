# Aula 4 — Validação, erros e Swagger

**Objetivo:** responder bem quando algo dá errado e documentar a API.

## Conceitos
- Bean Validation: `@NotBlank`, `@Size`, `@Valid`.
- `@RestControllerAdvice` e `ProblemDetail`.
- Nunca expor detalhes internos em um erro 500.
- OpenAPI e Swagger UI.

## Passo a passo
1. Anotar o `TaskRequest`.
2. Criar o `GlobalExceptionHandler`.
3. Provocar cada erro pelo `requests.http` e conferir o status.
4. Criar a interface `TaskControllerDocs`.

## Exercício
Impedir título com menos de 3 caracteres, com mensagem em português.

## Erros comuns
- Esquecer o `@Valid`: as anotações são ignoradas.
- Um `@ExceptionHandler(Exception.class)` sem a classe base transforma 404 em 500.
