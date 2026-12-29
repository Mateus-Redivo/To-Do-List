/** Erro que já sabe qual status HTTP deve virar. */
export class HttpError extends Error {
  readonly status: number
  readonly errors: Record<string, string> | undefined

  constructor(status: number, detail: string, errors?: Record<string, string>) {
    super(detail)
    this.status = status
    this.errors = errors
  }
}

export class TaskNotFoundError extends HttpError {
  constructor(id: number) {
    super(404, `Tarefa ${id} não encontrada`)
  }
}

export class ConcurrentUpdateError extends HttpError {
  constructor() {
    super(409, 'A tarefa foi alterada ao mesmo tempo por outra operação. Tente novamente.')
  }
}
