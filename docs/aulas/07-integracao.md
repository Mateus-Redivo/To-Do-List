# Aula 7 — Integração front ↔ back

**Objetivo:** trocar os dados fixos pela API.

## Conceitos
- `fetch`, `async/await` e `response.ok`.
- `useEffect` para a carga inicial e `AbortController` para cancelar.
- Estados de carregando, erro e vazio.
- Proxy e CORS.

## Passo a passo
1. Configurar o proxy em `vite.config.ts`.
2. Escrever `services/taskApi.ts`.
3. Escrever `hooks/useTasks.ts`.
4. Observar as chamadas na aba *Network* do navegador.

## Exercício
Mostrar um aviso de sucesso depois de criar uma tarefa.

## Experimento
Remova o proxy, chame `http://localhost:8080` direto de uma origem não liberada e leia o erro de
CORS no console.
