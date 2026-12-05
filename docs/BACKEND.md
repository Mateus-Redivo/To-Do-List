# Backend

## Requisitos

JDK 25 e, para rodar a aplicação, o MySQL (`docker compose up -d database`).

## Comandos

```bash
./mvnw spring-boot:run     # sobe a API
./mvnw verify              # testes + cobertura mínima de 80%
./mvnw javadoc:javadoc     # documentação em target/reports/apidocs
```

## Estrutura

```text
src/main/java/com/todolist/api/
  controller/   TaskController, TaskControllerDocs
  service/      TaskService
  repository/   TaskRepository
  model/        Task
  dto/          TaskRequest, TaskResponse
  mapper/       TaskMapper
  exceptions/   TaskNotFoundException, GlobalExceptionHandler
  config/       CorsConfig, OpenApiConfig
src/main/resources/
  application.properties
  messages.properties      tradução dos erros do Spring
  db/migration/            scripts SQL do Flyway
```

## Configuração

| Variável de ambiente | Padrão |
|----------------------|--------|
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://localhost:3406/todolist_db?...` |
| `SPRING_DATASOURCE_USERNAME` | `todolist_user` |
| `SPRING_DATASOURCE_PASSWORD` | `todolist_password` |

## Decisões de projeto

- **Records nos DTOs:** são imutáveis e fazem parte do próprio Java.
- **Mapper manual:** cada campo é copiado à vista do aluno.
- **Exceção para "não encontrado":** o controller não precisa tratar `Optional`.
- **Sem `save()` na atualização:** a entidade carregada dentro da transação é monitorada pelo JPA.
- **Swagger em uma interface:** o controller fica só com o que é HTTP.

## Documentação interativa

<http://localhost:8080/swagger-ui.html> (JSON em `/v3/api-docs`).
