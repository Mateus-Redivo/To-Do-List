import { OpenAPIRegistry, OpenApiGeneratorV3 } from '@asteasolutions/zod-to-openapi'
import packageJson from '../../package.json' with { type: 'json' }
import { problemSchema, taskRequestSchema, taskResponseSchema, z } from '../dto/task.ts'

const registry = new OpenAPIRegistry()
const TaskRequest = registry.register('TaskRequest', taskRequestSchema)
const TaskResponse = registry.register('TaskResponse', taskResponseSchema)
const Problem = registry.register('ProblemDetail', problemSchema)

const json = (schema: z.ZodType) => ({ 'application/json': { schema } })
const problem = (description: string) => ({
  description,
  content: { 'application/problem+json': { schema: Problem } },
})
const params = z.object({ id: z.number().int() })
const body = { content: json(TaskRequest) }
const tags = ['Tarefas']

registry.registerPath({
  method: 'get', path: '/api/tasks', tags, summary: 'Lista todas as tarefas',
  responses: { 200: { description: 'Lista retornada', content: json(z.array(TaskResponse)) } },
})
registry.registerPath({
  method: 'get', path: '/api/tasks/{id}', tags, summary: 'Busca uma tarefa pelo id',
  request: { params },
  responses: {
    200: { description: 'Tarefa encontrada', content: json(TaskResponse) },
    404: problem('Tarefa não encontrada'),
  },
})
registry.registerPath({
  method: 'post', path: '/api/tasks', tags, summary: 'Cria uma tarefa',
  request: { body },
  responses: {
    201: { description: 'Tarefa criada', content: json(TaskResponse) },
    400: problem('Dados inválidos'),
  },
})
registry.registerPath({
  method: 'put', path: '/api/tasks/{id}', tags, summary: 'Atualiza uma tarefa',
  request: { params, body },
  responses: {
    200: { description: 'Tarefa atualizada', content: json(TaskResponse) },
    400: problem('Dados inválidos'),
    404: problem('Tarefa não encontrada'),
  },
})
registry.registerPath({
  method: 'patch', path: '/api/tasks/{id}/toggle', tags, summary: 'Alterna entre concluída e pendente',
  request: { params },
  responses: {
    200: { description: 'Estado alterado', content: json(TaskResponse) },
    404: problem('Tarefa não encontrada'),
  },
})
registry.registerPath({
  method: 'delete', path: '/api/tasks/{id}', tags, summary: 'Remove uma tarefa',
  request: { params },
  responses: { 204: { description: 'Tarefa removida' }, 404: problem('Tarefa não encontrada') },
})

export const openApiDocument = new OpenApiGeneratorV3(registry.definitions).generateDocument({
  openapi: '3.0.3',
  info: {
    title: 'To-Do List API',
    description: 'API REST para gerenciamento de tarefas.',
    version: packageJson.version,
    license: { name: 'MIT License', url: 'https://opensource.org/licenses/MIT' },
  },
})
