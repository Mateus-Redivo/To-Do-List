import express from 'express'
import swaggerUi from 'swagger-ui-express'
import { corsConfig } from './config/cors.ts'
import { openApiDocument } from './config/openapi.ts'
import { TaskController } from './controller/TaskController.ts'
import { errorHandler } from './exceptions/errorHandler.ts'
import { HttpError } from './exceptions/errors.ts'
import type { TaskRepository } from './repository/TaskRepository.ts'
import { taskRoutes } from './routes/taskRoutes.ts'
import { TaskService } from './service/TaskService.ts'

/** Monta a aplicação. Quem chama escolhe o repository: banco de verdade ou memória. */
export function createApp(repository: TaskRepository) {
  // Injeção de dependência pelo construtor, feita à mão
  const controller = new TaskController(new TaskService(repository))
  const app = express()

  app.use('/api', corsConfig)
  app.use(express.json())

  app.get('/health', (_req, res) => void res.json({ status: 'UP' }))
  app.get('/v3/api-docs', (_req, res) => void res.json(openApiDocument))
  app.get('/swagger-ui.html', (_req, res) => res.redirect('/swagger-ui/'))
  app.use('/swagger-ui', swaggerUi.serve, swaggerUi.setup(openApiDocument))
  app.use('/api/tasks', taskRoutes(controller))

  app.use(() => {
    throw new HttpError(404, 'Endereço não encontrado')
  })
  app.use(errorHandler)

  return app
}
