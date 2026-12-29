import { existsSync } from 'node:fs'

// Carrega o backend/.env, se existir (vale para a API e para os comandos do Prisma)
if (existsSync('.env')) process.loadEnvFile('.env')

// Se existir a variável de ambiente, ela vale; senão, o padrão do docker-compose
export const databaseUrl =
  process.env.DATABASE_URL ?? 'mysql://todolist_user:todolist_password@localhost:3406/todolist_db'

export const port = Number(process.env.PORT ?? 8080)
