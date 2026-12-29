/** Representa a linha da tabela. Não sai do backend. */
export interface Task {
  id: number
  title: string
  description: string | null
  completed: boolean
  // Usada para não sobrescrever uma alteração feita ao mesmo tempo
  version: number
}

export type NewTask = Pick<Task, 'title' | 'description' | 'completed'>
