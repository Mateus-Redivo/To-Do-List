import type { Request, Response } from 'express'
import { taskRequestSchema, type TaskRequest } from '../dto/task.ts'
import { HttpError } from '../exceptions/errors.ts'
import type { TaskService } from '../service/TaskService.ts'

/** Recebe as requisições HTTP e delega ao service. */
export class TaskController {
  private readonly service: TaskService

  constructor(service: TaskService) {
    this.service = service
  }

  // Arrow functions para o "this" continuar certo quando o Express chamar o método
  findAll = async (_req: Request, res: Response) => {
    res.json(await this.service.findAll())
  }

  findById = async (req: Request, res: Response) => {
    res.json(await this.service.findById(readId(req)))
  }

  create = async (req: Request, res: Response) => {
    res.status(201).json(await this.service.create(readBody(req)))
  }

  update = async (req: Request, res: Response) => {
    res.json(await this.service.update(readId(req), readBody(req)))
  }

  toggle = async (req: Request, res: Response) => {
    res.json(await this.service.toggle(readId(req)))
  }

  delete = async (req: Request, res: Response) => {
    await this.service.delete(readId(req))
    res.status(204).end()
  }
}

// O que vem da URL é sempre texto
function readId(req: Request): number {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id > 2_147_483_647) {
    throw new HttpError(400, 'Parâmetro da URL com valor inválido')
  }
  return id
}

// O que vem no corpo pode ser qualquer coisa: o TypeScript não garante nada aqui
function readBody(req: Request): TaskRequest {
  if (!req.is('application/json')) {
    throw new HttpError(415, 'Formato não suportado. Envie application/json')
  }
  const result = taskRequestSchema.safeParse(req.body)
  if (!result.success) {
    const errors: Record<string, string> = {}
    for (const issue of result.error.issues) {
      errors[String(issue.path[0] ?? 'body')] ??= issue.message
    }
    throw new HttpError(400, 'Verifique os campos informados', errors)
  }
  return result.data
}
