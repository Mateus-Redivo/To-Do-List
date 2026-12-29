# Aula 1 — HTTP, REST e Spring Boot

**Objetivo:** criar a primeira API e entender requisição e resposta.

## Conceitos
- Método (GET, POST, PUT, PATCH, DELETE), caminho, corpo e status (2xx, 4xx, 5xx).
- JSON como formato de troca.
- `@RestController`, `@RequestMapping`, `@GetMapping`, `@PostMapping`, `@RequestBody`.

## Passo a passo
1. Gerar o projeto em <https://start.spring.io> (Maven, Java 25, dependência *Spring Web*).
2. Criar um record `TaskResponse`.
3. Criar um controller que guarda as tarefas em uma `List`.
4. Testar no Bruno com a coleção da pasta `bruno/` (ambiente **Local**).
   A aba **Docs** da coleção explica headers, vars, auth, scripts e testes.

## Exercício
Implementar o `DELETE`, respondendo 204.

## Erros comuns
- Classe fora do pacote da aplicação: o Spring não a encontra.
- Esquecer o header `Content-Type: application/json`.

**Pergunta para a turma:** o que acontece com a lista quando a aplicação reinicia?
