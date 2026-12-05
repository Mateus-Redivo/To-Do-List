# Aula 5 — Testes

**Objetivo:** provar que o código funciona e continuar provando.

## Conceitos
Ver [Testes](../TESTS.md): unitário, mock, fatia web, fatia JPA e integração.

## Passo a passo
1. Testar o mapper (sem Spring).
2. Testar o service com o repository simulado.
3. Testar o controller com `@WebMvcTest`.
4. Rodar `./mvnw verify` e abrir o relatório de cobertura.

## Exercício
Escrever o teste do endpoint criado na aula 3.

## Pergunta para a turma
Cobertura de 100% garante que não há bugs?
