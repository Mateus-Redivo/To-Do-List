import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { ConcurrentUpdateError } from '../exceptions/errors.ts'
import { PrismaClient } from '../generated/prisma/client.ts'
import type { NewTask, Task } from '../model/Task.ts'
import type { TaskRepository } from './TaskRepository.ts'

export function createPrismaClient(databaseUrl: string): PrismaClient {
  const url = new URL(databaseUrl)
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
    allowPublicKeyRetrieval: true,
  })
  return new PrismaClient({ adapter })
}

export class PrismaTaskRepository implements TaskRepository {
  private readonly prisma: PrismaClient

  constructor(prisma: PrismaClient) {
    this.prisma = prisma
  }

  findAll(): Promise<Task[]> {
    return this.prisma.task.findMany({ orderBy: { id: 'asc' } })
  }

  findById(id: number): Promise<Task | null> {
    return this.prisma.task.findUnique({ where: { id } })
  }

  create(task: NewTask): Promise<Task> {
    return this.prisma.task.create({ data: task })
  }

  // Só grava se a versão ainda for a que foi lida
  async update({ id, version, title, description, completed }: Task): Promise<Task> {
    const { count } = await this.prisma.task.updateMany({
      where: { id, version },
      data: { title, description, completed, version: { increment: 1 } },
    })
    if (count === 0) {
      throw new ConcurrentUpdateError()
    }
    return { id, title, description, completed, version: version + 1 }
  }

  async delete(id: number): Promise<void> {
    await this.prisma.task.deleteMany({ where: { id } })
  }
}
