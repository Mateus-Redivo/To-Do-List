import { STATUS_CODES } from 'node:http'
import type { ErrorRequestHandler, Request, Response } from 'express'
import { HttpError } from './errors.ts'

// Todas as respostas de erro seguem o mesmo formato (RFC 9457)
function sendProblem(req: Request, res: Response, error: HttpError) {
  res
    .status(error.status)
    .type('application/problem+json')
    .send(
      JSON.stringify({
        status: error.status,
        title: STATUS_CODES[error.status],
        detail: error.message,
        instance: req.originalUrl,
        errors: error.errors,
      }),
    )
}

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  if (error instanceof HttpError) {
    return sendProblem(req, res, error)
  }
  // Erro do express.json() ao ler o corpo da requisição
  if (error.type === 'entity.parse.failed') {
    return sendProblem(req, res, new HttpError(400, 'Corpo da requisição ausente ou com JSON inválido'))
  }
  // O detalhe fica só no log: nunca é enviado ao cliente
  console.error('Erro não tratado', error)
  sendProblem(req, res, new HttpError(500, 'Erro interno no servidor. Tente novamente.'))
}
