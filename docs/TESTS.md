# Testes

## Como rodar

```bash
cd backend && ./mvnw verify      # relatório de cobertura: target/site/jacoco/index.html
cd frontend && npm test
```

Os testes do backend usam o banco H2 em memória no modo MySQL (profile `test`), executando as mesmas
migrations. Não é preciso Docker.

## Um tipo de teste por camada (backend)

| Classe | O que sobe | O que ensina |
|--------|-----------|--------------|
| `TaskMapperTest` | nada | teste unitário puro |
| `TaskServiceTest` | nada; repository simulado | Mockito (`@Mock`, `@Spy`, `@InjectMocks`) |
| `TaskControllerTest` | só a camada web | `@WebMvcTest`, `MockMvc`, `@MockitoBean` |
| `TaskRepositoryTest` | só o JPA | `@DataJpaTest` e rollback automático |
| `ApiIntegrationTest` | a aplicação inteira | `@SpringBootTest` e `RestTestClient` |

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
