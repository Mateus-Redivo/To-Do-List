# Plano de revisão, atualização e refatoração didática

## Situação: implementado na branch `PropostaMigracao`

O restante deste documento é o plano original, mantido como registro do diagnóstico. Diferenças na
execução:

- Os 10 problemas da seção 2 foram corrigidos.
- A API passou para a versão 2.0.0; os testes foram reescritos (não são mais os 54 originais).
- O mobile edita a tarefa no próprio item, como a web, e usa `StyleSheet`.
- Web e mobile não têm `createListHeader`, `ListEmpty` nem rodapé.
- `docker compose` funciona sem `.env`; o MySQL 9.7 usa um volume novo (`mysql9_data`).
- Não foram criadas tags por aula: a branch tem o resultado final, e a trilha está em `docs/aulas/`.
- Não testado: app em emulador ou aparelho, Expo Go e o CI no GitHub.

Revisão feita em 05/12/2026 sobre o commit `0ea7e0e`. **Nenhum código do projeto foi alterado**; os
testes e a migração experimental rodaram em cópias fora do repositório.

## 1. Diagnóstico

A base é boa: camadas bem separadas, injeção por construtor, DTO + mapper, tratamento central de
erros, Javadoc explicativo, 54 testes passando e CI com smoke test contra MySQL. O que mais atrapalha
o aluno hoje é: bugs de configuração, documentação que descreve outro projeto e web e mobile
organizados de formas diferentes.

## 2. Bugs e armadilhas (corrigir antes de tudo)

| # | Problema | Onde | Como foi confirmado |
|---|----------|------|---------------------|
| 1 | `.env.example` não tem `SPRING_DATASOURCE_USERNAME` e `SPRING_DATASOURCE_PASSWORD`, que o compose exige. Quem copia o exemplo fica com credenciais vazias. Também falta `API_URL`; `ADMIN_*` não é usado | `.env.example`, `docker-compose.yml` | leitura |
| 2 | O serviço `backend-tests` quebra: as variáveis do compose sobrescrevem o H2 do profile `test` (driver H2 com URL MySQL), 11 erros | `docker-compose.yml`, `Dockerfile.test` | reproduzido com as mesmas variáveis |
| 3 | Rota inexistente e `Content-Type` errado retornam **500** (deveriam ser 404 e 415): o `@ExceptionHandler(Exception.class)` engole as exceções do Spring | `GlobalExceptionHandler` | teste temporário |
| 4 | Erros de validação vêm como `{"title": "..."}`, mas web e mobile só leem `error`. A mensagem de validação se perde | handler, `useTasks.ts`, `taskApi.ts` | leitura |
| 5 | A documentação diz que `@Transactional` evita *lost update*. Sem `@Version` ou lock, não evita. Ensina um conceito errado | `TaskService`, `ARCHITECTURE.md` | leitura |
| 6 | A web recarrega a lista inteira após cada ação e liga `loading`, trocando a lista pelo spinner (pisca e desmonta o item em edição) | `frontend/src/hooks/useTasks.ts` | leitura |
| 7 | No mobile, concluir ou remover liga `submitting`, e o botão do formulário mostra "Adicionando..." | `mobile/src/hooks/useTasks.ts` | leitura |
| 8 | `text: '#21cf12'` deixa o texto principal verde-limão (confirmar se é proposital) | `mobile/src/styles/theme.ts` | leitura |
| 9 | `API_URL` do `.env` da raiz nunca é lida: o `dotenv` procura em `mobile/`. Há ainda `app.json` e `app.config.js` duplicados | `mobile/app.config.js` | leitura |
| 10 | A versão no Swagger é sempre o fallback `1.0.0`: `build.version` não é definida (o comentário diz que vem do `pom.xml`) | `OpenApiConfig`, `pom.xml` | leitura |

Correção do item 10: injetar `BuildProperties` (com o goal `build-info`) ou usar `@project.version@`
com filtragem de resources; só adicionar o goal não deve bastar para o `@Value` atual (validar ao implementar).

## 3. Versões-alvo

| Item | Hoje | Alvo | Observação |
|------|------|------|------------|
| Java | 21 | **25 LTS** | já instalado na máquina |
| Spring Boot | 3.5.10 | **4.2.0** | |
| springdoc | 2.8.13 | **3.2.1** | |
| JaCoCo | 0.8.13 | **0.8.16** | |
| MySQL | 8.0 (fim de vida em abril/2026) | **9.7 LTS** (alternativa: 8.4 LTS) | volume antigo: recriar em ambiente de aula; 8.0 → 9.7 não deve pular o 8.4 se quiser preservar dados |
| Node (Docker e CI) | 20 | **26 LTS** (alternativa: 24) | |
| React web | 19.1 | **19.3.1** | |
| Vite | 7 | **8.4** | |
| TypeScript | 5.8 / 5.6 | **6.0.x** | **não usar 7**: `typescript-eslint` exige `<6.1.0` |
| ESLint | 9 | **10** | `react-hooks` 5 → 7; revisar `eslint.config.js` |
| Tailwind CSS (web) | 3.4, sem uso | **4.3.5** com `@tailwindcss/vite` | passa a ser o padrão de estilo |
| Lucide | não usa | **1.87.0** | `lucide-react` e `lucide-react-native` |
| Expo | 54 | **58** | |
| React Native | 0.81.5 | **0.88.1** | |
| React mobile | 19.1.0 | **19.3.0** | fixado pelo template do SDK 58; não igualar à web |

### Migração do backend: já testada

Em uma cópia, com Java 25 + Boot 4.2.0, o código principal compilou sem mudanças. Só os testes
quebraram. Com os ajustes abaixo, `mvn verify` passou (**54 testes, 0 falhas, cobertura atendida**), assim
como `surefire-report:report-only` e `javadoc:javadoc`, usados no CI.

- `backend/Dockerfile` e CI (`setup-java`): JDK 25, na mesma etapa do `pom.xml`
- `pom.xml`: `java.version` 25; parent 4.2.0; springdoc 3.2.1; JaCoCo 0.8.16
- `spring-boot-starter-web` → `spring-boot-starter-webmvc` (o antigo está depreciado)
- Novas dependências de teste: `spring-boot-starter-webmvc-test`, `spring-boot-starter-data-jpa-test`,
  `spring-boot-resttestclient`, `spring-boot-starter-restclient`
- `OpenApiDocsTest`: `TestRestTemplate` agora é `org.springframework.boot.resttestclient.TestRestTemplate`
  e precisa de `@AutoConfigureTestRestTemplate`. Ambos estão depreciados para remoção: migrar para
  `RestTestClient`
- `TaskRepositoryTest`: `org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest` e
  `org.springframework.boot.jdbc.test.autoconfigure.AutoConfigureTestDatabase`
- `TaskControllerTest`: Jackson 3, `tools.jackson.databind.ObjectMapper`
- Limpar avisos: remover `hibernate.dialect` e definir `spring.jpa.open-in-view=false`

Ainda falta validar: imagens Docker com Java 25 e a aplicação contra o MySQL novo.

## 4. Melhorias didáticas

### Backend
- **Reescrever para leitura e réplica** (esboço na subseção abaixo): `TaskRequest` e `TaskResponse`
  como records, `TaskNotFoundException`, controller com uma linha por método, service com um
  `getTask(id)` único e sem `Optional`.
- Erros com **`ProblemDetail`** (RFC 9457), estendendo `ResponseEntityExceptionHandler` (feito já na fase 1).
- Update e toggle sem `save()`, com um comentário explicando *dirty checking*.
- Swagger em uma interface `TaskControllerDocs`, deixando no controller só o que é HTTP.
- Comentários curtos: explicar o porquê no código; a teoria vai para `docs/aulas/`.
- **Flyway** no lugar de `ddl-auto=update`: o aluno vê o SQL da tabela. Remover `spring.sql.init.mode=always`.
- `@Version` na entidade, como aula de concorrência (resolve o item 5).
- `application.yml` (opcional) e profiles `dev`/`prod`.
- Testes: remover os de getter/setter, usar `@WebMvcTest` no controller, `@DisplayName` em português.
- **Não** adicionar interface + `Impl` no service nem MapStruct/Lombok: escondem o que o aluno está aprendendo.

#### Esboço do backend reescrito (testado)

Montado em uma cópia com Java 25 e Boot 4.2.0. Criar (201), alternar (persistido sem `save()`),
validação (400), id inexistente (404), rota inexistente (404), `Content-Type` errado (415), remover
(204) e o documento OpenAPI se comportaram como esperado. Os 54 testes atuais **não** foram
adaptados a esse esboço; reescrevê-los faz parte da fase.

```java
@RestController
@RequestMapping("/api/tasks")
public class TaskController implements TaskControllerDocs {

    private final TaskService service;

    public TaskController(TaskService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    public TaskResponse findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TaskResponse create(@Valid @RequestBody TaskRequest request) {
        return service.create(request);
    }
    // update, toggle, delete e findAll seguem o mesmo formato
}
```

```java
public TaskResponse toggle(Long id) {          // classe anotada com @Transactional
    Task task = getTask(id);
    task.setCompleted(!task.getCompleted());   // o JPA grava ao fim da transação
    return mapper.toResponse(task);
}

private Task getTask(Long id) {
    return repository.findById(id).orElseThrow(() -> new TaskNotFoundException(id));
}
```

```java
public class TaskNotFoundException extends ResponseStatusException {
    public TaskNotFoundException(Long id) {
        super(HttpStatus.NOT_FOUND, "Tarefa " + id + " não encontrada");
    }
}
```

Com isso o controller cai de 136 para cerca de 50 linhas. Os `@ApiResponse` com códigos e exemplos de
erro vão para a interface (o esboço levou só os `@Operation`), e precisam refletir o formato novo.
As mensagens geradas pelo próprio Spring (rota inexistente, `Content-Type`) saem em inglês. O handler
final deve manter a rede de segurança para erro 500 com log.

### Frontend web
- Mesma estrutura do mobile, espelhando o backend:

  | Backend | Web / Mobile |
  |---------|--------------|
  | DTO | `types/` |
  | Repository (acesso a dados) | `services/taskApi.ts` |
  | Service (regras) | `hooks/useTasks.ts` |
  | Controller / saída | `components/` |

  É uma analogia para aula, não uma equivalência exata.
- `taskApi.ts` com uma única função `request()` que trata erro; atualizar o estado local sem recarregar tudo.
- Estado de edição e formulário: extrair `useTaskForm` ou reutilizar `TaskForm` para criar e editar.
- Props tipadas junto de cada componente; `types/` só com o domínio. Remover `createdAt`/`updatedAt`.
- **Adotar Tailwind CSS v4:** plugin `@tailwindcss/vite`, `@import "tailwindcss"` no `index.css`;
  remover `tailwind.config.js`, `postcss.config.js`, `postcss`, `autoprefixer` e, ao final, o `TaskApp.css`.
  Migrar um componente por vez, conferindo o visual.
- Para as classes não poluírem o JSX, criar poucos componentes base (`Button` com variantes, `Card`,
  campo de formulário), com as classes em um só lugar. Cores do projeto em `@theme`.
- **Ícones com `lucide-react`:** `Pencil`, `Check`, `Undo2`, `Trash2`, `Plus`, `X`, `CircleAlert`,
  `LoaderCircle` (com `animate-spin`), `ClipboardList` (lista vazia). Importar um a um. Botão só com
  ícone precisa de `aria-label`; ícone decorativo ao lado de texto não precisa de rótulo.
- `maxLength` nos campos (100 e 500) e contador de caracteres.
- Testes com Vitest + Testing Library (poucos e comentados).
- Renomear o pacote `pwini`.
- Não adicionar React Router, Redux ou TanStack Query agora. TanStack Query rende uma aula extra depois.

### Mobile
- Criar um projeto de referência com `expo-template-blank-typescript@sdk-58`, comparar e migrar `src/`.
  Revisar chaves antigas do `app.json` (`newArchEnabled`, `edgeToEdgeEnabled`).
- **Verificar antes da aula** se o Expo Go das lojas (principalmente iOS) abre o SDK escolhido.
- Um só `app.json` e `EXPO_PUBLIC_API_URL` em `mobile/.env.example`; remover `dotenv` e `expo-constants`
  se nada mais usar.
- Explicar em um quadro: emulador Android (`10.0.2.2`), iOS Simulator (`localhost`), celular físico (IP da máquina).
- **Ícones com `lucide-react-native`**, os mesmos da web. Instalar com
  `npx expo install react-native-svg` (versão compatível com o SDK) e `npm install lucide-react-native`.
- **Estilo continua com `StyleSheet` e `theme.ts`** (recomendação): Tailwind no mobile exige NativeWind,
  cuja versão estável (4.x) segue o Tailwind 3, e a compatível com o v4 (5.x) ainda é *release candidate*.
- `TouchableOpacity` → `Pressable`; usar ou apagar `TaskFooter`; simplificar as funções
  `createListHeader`/`createListEmpty`.
- `keyboardType`/`maxLength`, `accessibilityLabel` nos botões e *pull to refresh*.
- Padronizar comentários: explicar o porquê, não repetir a linha.

### Infraestrutura e CI
- Backend Dockerfile: imagens Java 25, cache de dependências, usuário não root; remover `wait-for-mysql.sh`
  e `netcat` (o `depends_on: service_healthy` já resolve).
- Frontend Dockerfile: Node LTS, `npm ci`; nginx em `conf.d/default.conf`, bem menor.
- Remover `backend-tests`, `backend-test-db` e `Dockerfile.test` (recomendado: `./mvnw verify` basta).
  Testcontainers fica como aula avançada.
- CORS: a web usa proxy (Vite e nginx), então quase não depende dele; o Expo web (porta 8081) não está
  liberado. Bom tema de aula: "proxy x CORS".
- CI: renomear o workflow, adicionar jobs de web (lint, tsc, build, testes) e mobile (tsc); atualizar actions.
- Remover o `package-lock.json` vazio da raiz; adicionar `.editorconfig` e `.nvmrc`.

### Documentação
- O `README.md` descreve outro projeto (`com/rev/revisao`, Create React App, `prop-types`, caminhos
  antigos) e inverte o mapeamento de portas. `MOBILE.md` e `ARCHITECTURE.md` citam Expo 52 / RN 0.76.
- README curto: o que é, pré-requisitos, rodar em 3 comandos, links.
- Criar `docs/aulas/`, uma por etapa, com objetivo, conceito, passo a passo, exercício e erros comuns.
- Criar `docs/TROUBLESHOOTING.md` (porta ocupada, MySQL, CORS, IP no celular).
- Renomear a coleção Postman ("Revisao") ou trocar por um arquivo `requests.http`.

## 5. Trilha sugerida para os alunos

| Aula | Tema | Entrega |
|------|------|---------|
| 1 | HTTP, REST e Spring Boot | endpoint com lista em memória |
| 2 | Banco: Docker, MySQL, JPA, Flyway | CRUD persistindo |
| 3 | Camadas: controller, service, repository, DTO, mapper | refatoração da aula 2 |
| 4 | Validação, erros e Swagger | `ProblemDetail` |
| 5 | Testes por camada | testes de service e controller |
| 6 | React, TypeScript, Tailwind e Lucide | componentes com dados fixos |
| 7 | Integração: `fetch`, hooks, proxy, CORS | web conectada |
| 8 | Mobile com Expo | mesma API no celular |
| 9 | Docker Compose e CI | stack completa |

Marcar cada etapa com tag Git (`aula-01`, `aula-02`...) para o aluno comparar ou recuperar o ponto.

Exercícios para os alunos (deixar fora do código base): `createdAt`, filtro e busca, prioridade,
categorias (relacionamento 1:N), paginação, login.

## 6. Ordem de execução

Cada fase termina com o projeto funcionando. Antes de começar: tag `v1-original`.

| Fase | Conteúdo | Critério de pronto |
|------|----------|--------------------|
| 1 | Bugs da seção 2, nas versões atuais (o item 2 se resolve removendo o serviço). Os itens 3 e 4 já adotam `ProblemDetail` no backend, web e mobile, para o contrato de erro mudar uma vez só | testes verdes, CRUD manual e mesmo contrato de erro nos três |
| 2 | Java 25 e Spring Boot 4.2, incluindo imagens do `backend/Dockerfile` e JDK do CI | `./mvnw verify`, CI verde e `docker compose up --build` |
| 3 | MySQL novo, melhorias de Docker, compose e CI | `docker compose up` do zero e smoke test |
| 4 | Web: versões novas, Tailwind v4 e `lucide-react` | lint, tsc, build e conferência visual |
| 5 | Mobile: Expo 58 e `lucide-react-native` | tsc e teste em emulador ou aparelho |
| 6 | Reescrita do backend (seção 4) e reorganização de web e mobile | testes verdes |
| 7 | Documentação, aulas e tags | alguém de fora segue o README sem ajuda |

## 7. Decisões em aberto

| Decisão | Recomendação |
|---------|--------------|
| Tailwind na web | **decidido:** adotar o v4, com Lucide |
| Tailwind no mobile (NativeWind) | não por enquanto |
| MySQL 9.7 ou 8.4 | 9.7 LTS |
| Testes em Docker: remover ou Testcontainers | remover |
| Flyway agora | sim |
| Código compartilhado entre web e mobile (monorepo) | não; a duplicação é mais clara para iniciantes |
| Idioma | código em inglês; mensagens, comentários e docs em português |
| Verde do texto no mobile | tratar como bug, se não for proposital |

## 8. Fontes das versões

Conferidas no Maven Central e no npm em 05/12/2026, além de:
[Spring Boot](https://endoflife.date/spring-boot),
[springdoc](https://springdoc.org/),
[Expo SDK 58](https://expo.dev/changelog/sdk-58),
[MySQL outubro/2026](https://blogs.oracle.com/mysql/mysql-october-2026-ga-releases-now-available),
[Node.js, alerta de segurança](https://cybersecuritynews.com/node-js-issues-security-alert).
