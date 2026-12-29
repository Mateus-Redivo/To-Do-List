# Aula 1 — HTTP, REST, Node e Express

**Objetivo:** criar a primeira API e entender requisição e resposta.

## Conceitos
- Método (GET, POST, PUT, PATCH, DELETE), caminho, corpo e status (2xx, 4xx, 5xx).
- JSON como formato de troca.
- Node, `npm` e `package.json`.
- TypeScript no Node: `interface`, tipos e `import type`.
- `express()`, `app.get`, `app.post`, `req`, `res` e o middleware `express.json()`.

## Passo a passo
1. `npm init -y` e, no `package.json`, `"type": "module"`.
2. `npm install express` e `npm install -D typescript @types/node @types/express`.
3. Copiar o `tsconfig.json` do projeto pronto.
4. Criar a `interface TaskResponse`.
5. Criar `src/server.ts` guardando as tarefas em um array.
6. Rodar com `node --watch src/server.ts` (o Node executa TypeScript direto).
7. Testar no Bruno com a coleção da pasta `bruno/` (ambiente **Local**).
   A aba **Docs** da coleção explica headers, vars, auth, scripts e testes.

## Exercício
Implementar o `DELETE`, respondendo 204.

## Erros comuns
- Esquecer o `express.json()`: `req.body` chega `undefined`.
- Importar sem a extensão: no Node é `./app.ts`, e não `./app`.
- Achar que o Node confere os tipos: ele só os apaga. Quem confere é o `npm run typecheck`.

**Pergunta para a turma:** o que acontece com o array quando a aplicação reinicia?
