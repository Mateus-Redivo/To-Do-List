import type { NewTask, Task } from '../model/Task.ts'

/**
 * O que o service precisa do banco. Como é uma interface, os testes usam uma versão em memória.
 */
export interface TaskRepository {
  findAll(): Promise<Task[]>
  findById(id: number): Promise<Task | null>
  create(task: NewTask): Promise<Task>
  update(task: Task): Promise<Task>
  delete(id: number): Promise<void>
}
