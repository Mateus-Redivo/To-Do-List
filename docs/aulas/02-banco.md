# Aula 2 — Docker, MySQL, JPA e Flyway

**Objetivo:** guardar as tarefas em um banco de verdade.

## Conceitos
- Container, imagem, porta e volume.
- Tabela, chave primária e SQL.
- Entidade JPA (`@Entity`, `@Id`, `@GeneratedValue`, `@Column`).
- Migration: o histórico versionado do banco.

## Passo a passo
1. `docker compose up -d database`.
2. Adicionar JPA, MySQL e Flyway ao `pom.xml`.
3. Escrever `V1__criar_tabela_tasks.sql`.
4. Criar a entidade `Task` e a interface `TaskRepository`.
5. Trocar a lista em memória pelo repository.

## Exercício
Criar `V2__adicionar_data_de_criacao.sql` e o campo correspondente na entidade.

## Erros comuns
- Editar uma migration já aplicada (erro de checksum).
- Coluna e entidade divergentes: `ddl-auto=validate` aponta na inicialização.

**Referência:** `model/Task.java`, `repository/TaskRepository.java`, `db/migration/`.
