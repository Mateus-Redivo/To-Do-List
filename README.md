# To-Do List — projeto didático full stack

Uma lista de tarefas completa, feita para aprender **arquitetura em camadas**, **banco de dados**,
**front-end web**, **integração front ↔ back** e **mobile**. O código é propositalmente manual (sem
Lombok nem MapStruct) para que nada aconteça "por mágica".

| Parte | Tecnologias |
|-------|-------------|
| API (`backend/`) | Java 25, Spring Boot 4.2, Spring Data JPA, Flyway, Swagger |
| Banco | MySQL 9.7 |
| Web (`frontend/`) | React 19.3, TypeScript 6, Vite 8, Tailwind CSS 4, Lucide |
| Mobile (`mobile/`) | Expo SDK 58, React Native 0.88, Lucide |

## Rodar tudo com Docker

Requisito: Docker Desktop.

```bash
docker compose up -d --build
```

| O que | Endereço |
|-------|----------|
| Web | <http://localhost:3000> |
| API | <http://localhost:8080/api/tasks> |
| Swagger UI | <http://localhost:8080/swagger-ui.html> |
| MySQL | `localhost:3406` |

Para parar: `docker compose down` (acrescente `-v` para apagar os dados).

## Rodar em modo de desenvolvimento

Requisitos: JDK 25, Node 26 (ou 24) e Docker.

```bash
# 1. banco
docker compose up -d database

# 2. API (em outro terminal)
cd backend
./mvnw spring-boot:run          # no Windows: .\mvnw.cmd spring-boot:run

# 3. web (em outro terminal)
cd frontend
npm install
npm run dev                     # http://localhost:5173

# 4. mobile (em outro terminal)
cd mobile
npm install
cp .env.example .env            # ajuste o endereço da API
npm start
```

## Endpoints

| Método | Caminho | O que faz | Sucesso |
|--------|---------|-----------|---------|
| GET | `/api/tasks` | lista | 200 |
| GET | `/api/tasks/{id}` | busca | 200 |
| POST | `/api/tasks` | cria | 201 |
| PUT | `/api/tasks/{id}` | atualiza | 200 |
| PATCH | `/api/tasks/{id}/toggle` | conclui / desfaz | 200 |
| DELETE | `/api/tasks/{id}` | remove | 204 |

Há uma coleção do [Bruno](https://www.usebruno.com/) pronta em [`bruno/`](bruno/): abra a pasta, escolha o ambiente **Local** e rode as requisições em ordem.

## Testes

```bash
cd backend  && ./mvnw verify                                  # testes + cobertura (não precisa de Docker)
cd frontend && npm run lint && npm test && npm run build
cd mobile   && npm run typecheck
```

## Estrutura

```text
backend/    API em camadas: controller → service → repository (+ dto, mapper, model, exceptions)
frontend/   web: types → services → hooks → components
mobile/     app: a mesma organização da web
docs/       arquitetura, guias e a trilha de aulas
```

## Documentação

- [Trilha de aulas](docs/aulas/README.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Backend](docs/BACKEND.md) · [Web](docs/FRONTEND.md) · [Mobile](docs/MOBILE.md) · [Testes](docs/TESTS.md)
- [Problemas comuns](docs/TROUBLESHOOTING.md)
- [Histórico de mudanças](docs/CHANGELOG.md)

## Licença

[MIT](LICENSE)
