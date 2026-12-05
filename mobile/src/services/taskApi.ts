import { API_URL } from '../config'
import type { ApiProblem, Task, TaskInput } from '../types/task'

/** Único ponto que fala HTTP: faz a chamada e transforma erros em Error com mensagem legível. */
async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json' },
  })

  // O fetch não lança erro para status 4xx e 5xx: é preciso conferir
  if (!response.ok) {
    throw new Error(await readErrorMessage(response))
  }

  // 204 No Content não tem corpo
  return response.status === 204 ? (undefined as T) : response.json()
}

async function readErrorMessage(response: Response): Promise<string> {
  const problem: ApiProblem = await response.json().catch(() => ({}))

  if (problem.errors) {
    return Object.values(problem.errors).join('. ')
  }
  return problem.detail ?? 'Não foi possível falar com a API. O servidor está rodando?'
}

export const taskApi = {
  list: (signal?: AbortSignal) => request<Task[]>(API_URL, { signal }),

  create: (input: TaskInput) =>
    request<Task>(API_URL, { method: 'POST', body: JSON.stringify(input) }),

  update: (id: number, input: TaskInput) =>
    request<Task>(`${API_URL}/${id}`, { method: 'PUT', body: JSON.stringify(input) }),

  toggle: (id: number) => request<Task>(`${API_URL}/${id}/toggle`, { method: 'PATCH' }),

  remove: (id: number) => request<void>(`${API_URL}/${id}`, { method: 'DELETE' }),
}
