/** Espelha o TaskResponse do backend. */
export interface Task {
  id: number
  title: string
  description: string | null
  completed: boolean
}

/** Espelha o TaskRequest do backend. */
export interface TaskInput {
  title: string
  description: string
}

/** Formato de erro da API (ProblemDetail). */
export interface ApiProblem {
  detail?: string
  errors?: Record<string, string>
}
