import { Router, type Request } from 'express'
import type { TaskController } from '../controller/TaskController.ts'
import { HttpError } from '../exceptions/errors.ts'

function methodNotAllowed(_req: Request): never {
  throw new HttpError(405, 'Método HTTP não permitido neste endereço')
}

export function taskRoutes(controller: TaskController): Router {
  const router = Router()

  router.route('/').get(controller.findAll).post(controller.create).all(methodNotAllowed)
  router
    .route('/:id')
    .get(controller.findById)
    .put(controller.update)
    .delete(controller.delete)
    .all(methodNotAllowed)
  router.route('/:id/toggle').patch(controller.toggle).all(methodNotAllowed)

  return router
}
