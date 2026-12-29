import type { TaskRequest, TaskResponse } from '../dto/task.ts'
import type { NewTask, Task } from '../model/Task.ts'

// Cada campo é copiado à vista do aluno
export const taskMapper = {
  toResponse(task: Task): TaskResponse {
    return {
      id: task.id,
      title: task.title,
      description: task.description,
      completed: task.completed,
    }
  },

  toEntity(request: TaskRequest): NewTask {
    return {
      title: request.title,
      description: request.description ?? null,
      completed: request.completed ?? false,
    }
  },

  updateEntity(task: Task, request: TaskRequest): Task {
    return {
      ...task,
      title: request.title,
      description: request.description ?? null,
      completed: request.completed ?? task.completed,
    }
  },
}
