FROM node:26-alpine
WORKDIR /app
# Copiar as dependências antes do código aproveita o cache do Docker
COPY package.json package-lock.json ./
COPY prisma ./prisma
COPY prisma.config.ts ./
COPY src/config/env.ts ./src/config/env.ts
RUN npm ci --omit=dev
COPY src ./src
# O código foi copiado depois: gera o cliente do Prisma de novo
RUN npx prisma generate
USER node
EXPOSE 8080
# O Node 26 executa TypeScript direto, sem etapa de compilação
CMD ["sh", "-c", "node_modules/.bin/prisma migrate deploy && node src/server.ts"]
