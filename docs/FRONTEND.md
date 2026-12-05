# Front-end web

React 19.3, TypeScript 6, Vite 8, Tailwind CSS 4 e ícones Lucide.

## Comandos

```bash
npm install
npm run dev       # http://localhost:5173 (a API precisa estar na porta 8080)
npm run lint
npm test
npm run build
```

## Estrutura

```text
src/
  types/task.ts          formato dos dados (espelha os DTOs)
  services/taskApi.ts    única parte que usa fetch
  hooks/useTasks.ts      estado da lista e ações
  components/
    ui/                  Button, Card, Field: peças reutilizáveis
    TaskForm.tsx         criar e editar
    TaskList.tsx         lista, carregando e vazio
    TaskItem.tsx         uma tarefa
    ErrorMessage.tsx
  App.tsx                monta a tela
```

## Tailwind

As classes ficam no próprio JSX. Para não repetir, o visual dos botões, cartões e campos está em
`components/ui`. Cores e animações do projeto são definidas no bloco `@theme` de `src/index.css`.

## Ícones

Importe um a um de `lucide-react` (catálogo em <https://lucide.dev/icons>). Ícone decorativo usa
`aria-hidden`; botão só com ícone precisa de `aria-label`.

## Integração com a API

O código chama caminhos relativos (`/api/tasks`). Em desenvolvimento o proxy está em
`vite.config.ts`; no Docker, em `nginx.conf`.
