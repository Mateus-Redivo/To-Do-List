# Problemas comuns

| Sintoma | Causa provável | Solução |
|---------|----------------|---------|
| `port is already allocated` | outra aplicação usa 3000, 8080 ou 3406 | pare a outra aplicação (inclusive a versão em Java) ou troque a porta no `docker-compose.yml` |
| `pool timeout` ou `ECONNREFUSED` | banco não está no ar | `docker compose up -d database` e aguarde ficar *healthy* |
| `Access denied for user` | o `.env` mudou depois que o volume foi criado | volte os valores, ou `docker compose down -v` (apaga os dados) |
| `Cannot find module '../generated/prisma/client.ts'` | cliente do Prisma não gerado | `npm run generate` |
| `ERR_MODULE_NOT_FOUND` | import sem a extensão `.ts` | escreva o caminho completo |
| `The table 'tasks' does not exist` | migrations não aplicadas | `npm run migrate` |
| Web mostra "Não foi possível falar com a API" | backend desligado | confira <http://localhost:8080/health> |
| Mobile não conecta no celular | endereço `localhost` ou firewall | use o IP do computador em `mobile/.env` e libere a porta 8080 |
| Mudança no `mobile/.env` não faz efeito | cache do Metro | `npx expo start --clear` |
| Expo Go diz que o projeto é incompatível | versão do SDK | atualize o Expo Go ou use emulador / *development build* |
| `npm run dev` abre na porta 5174 | a 5173 já está em uso | use o endereço que o Vite mostrar |
