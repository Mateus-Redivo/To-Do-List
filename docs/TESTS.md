# Testes

## Como rodar

```bash
cd backend && npm run verify     # relatório de cobertura: coverage/index.html
cd frontend && npm test
```

Os testes do backend não usam banco nem Docker.

## Testes do backend (Vitest)

| Arquivo | O que sobe | O que ensina |
|---------|-----------|--------------|
| `taskMapper.test.ts` | nada | teste unitário puro |
| `TaskService.test.ts` | nada; repository simulado | `vi.fn` |
| `api.test.ts` | a aplicação com repository em memória | Supertest |

O `PrismaTaskRepository` é conferido pelo teste de ponta a ponta, com o MySQL de verdade.

## Estrutura de um teste

1. **Preparar:** montar os dados e o comportamento dos mocks.
2. **Agir:** chamar o que está sendo testado.
3. **Conferir:** verificar o resultado.

## Web

`src/App.test.tsx` renderiza a tela, simula o `fetch` e interage como um usuário
(Vitest + Testing Library). Prefira procurar elementos pelo que o usuário vê: rótulo, texto e papel.

## Ponta a ponta

Com a stack no ar:

```bash
bash scripts/smoke-test.sh http://localhost:3000
```

Ou rode a coleção do Bruno (pasta `bruno/`).
