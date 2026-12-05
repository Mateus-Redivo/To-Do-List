# Aula 9 — Docker Compose e CI

**Objetivo:** subir tudo com um comando e conferir automaticamente a cada envio.

## Conceitos
- Dockerfile em etapas (build e execução).
- Serviços, rede, variáveis de ambiente e `healthcheck`.
- Integração contínua com GitHub Actions.

## Passo a passo
1. Ler os Dockerfiles de `backend/` e `frontend/`.
2. `docker compose up -d --build` e `docker compose ps`.
3. Rodar `bash scripts/smoke-test.sh http://localhost:3000`.
4. Ler `.github/workflows/ci.yml` e acompanhar uma execução.

## Exercício
Quebrar um teste de propósito, enviar para uma branch e interpretar a falha no GitHub.

## Erros comuns
- Usar `localhost` entre containers: use o nome do serviço.
- Senha no repositório: use `.env`, que fica fora do Git.
