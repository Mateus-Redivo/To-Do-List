import { createApp } from './app.ts'
import { databaseUrl, port } from './config/env.ts'
import { createPrismaClient, PrismaTaskRepository } from './repository/PrismaTaskRepository.ts'

const prisma = createPrismaClient(databaseUrl)
const server = createApp(new PrismaTaskRepository(prisma)).listen(port, (error) => {
  if (error) throw error
  console.log(`API em http://localhost:${port}/api/tasks`)
})

// "docker compose down" envia SIGTERM: fecha o servidor e a conexão com o banco
process.on('SIGTERM', () => {
  server.close(() => void prisma.$disconnect())
})
