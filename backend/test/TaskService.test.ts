import { describe, expect, it, vi } from 'vitest'
import { TaskNotFoundError } from '../src/exceptions/errors.ts'
import type { TaskRepository } from '../src/repository/TaskRepository.ts'
import { TaskService } from '../src/service/TaskService.ts'

// Repository simulado: cada função é um vi.fn() que o teste controla
function mockRepository() {
  return {
    findAll: vi.fn<TaskRepository['findAll']>(),
    findById: vi.fn<TaskRepository['findById']>(),
    create: vi.fn<TaskRepository['create']>(),
    update: vi.fn<TaskRepository['update']>(async (task) => task),
    delete: vi.fn<TaskRepository['delete']>(),
  }
}

const task = { id: 1, title: 'Título', description: null, completed: false, version: 0 }

describe('TaskService', () => {
  it('alterna o estado da tarefa', async () => {
    const repository = mockRepository()
    repository.findById.mockResolvedValue(task)

    const response = await new TaskService(repository).toggle(1)

    expect(response.completed).toBe(true)
    expect(repository.update).toHaveBeenCalledWith({ ...task, completed: true })
  })

  it('avisa quando a tarefa não existe', async () => {
    const repository = mockRepository()
    repository.findById.mockResolvedValue(null)

    await expect(new TaskService(repository).delete(9)).rejects.toThrow(TaskNotFoundError)
    expect(repository.delete).not.toHaveBeenCalled()
  })
})
