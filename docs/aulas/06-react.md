# Aula 6 — React, TypeScript, Tailwind e Lucide

**Objetivo:** montar a tela com dados fixos.

## Conceitos
- Componente, props, estado (`useState`) e `key`.
- Tipos e interfaces.
- Classes utilitárias do Tailwind e responsividade (`sm:`).
- Ícones e acessibilidade (`aria-label`).

## Passo a passo
1. `npm create vite@latest` com o modelo React + TypeScript.
2. Instalar `tailwindcss`, `@tailwindcss/vite` e `lucide-react`.
3. Criar `types/task.ts` e uma lista fixa.
4. Criar `Button`, `Card`, `Field`, `TaskItem`, `TaskList` e `TaskForm`.

## Exercício
Criar um filtro "todas / pendentes / concluídas".

## Erros comuns
- Alterar o estado diretamente (`tasks.push`) em vez de criar um novo array.
- Usar o índice do array como `key`.
- Montar nomes de classe do Tailwind por concatenação (`bg-${cor}-100`): eles não são gerados.
