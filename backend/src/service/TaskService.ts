import type { TaskRequest, TaskResponse } from '../dto/task.ts'
import { TaskNotFoundError } from '../exceptions/errors.ts'
import { taskMapper } from '../mapper/taskMapper.ts'
import type { Task } from '../model/Task.ts'
import type { TaskRepository } from '../repository/TaskRepository.ts'

/** Regras da aplicação. Não conhece HTTP. */
export class TaskService {
  private readonly repository: TaskRepository

  constructor(repository: TaskRepository) {
    this.repository = repository
  }

  async findAll(): Promise<TaskResponse[]> {
    const tasks = await this.repository.findAll()
    return tasks.map(taskMapper.toResponse)
  }

  async findById(id: number): Promise<TaskResponse> {
    return taskMapper.toResponse(await this.getTask(id))
  }

  async create(request: TaskRequest): Promise<TaskResponse> {
    const task = await this.repository.create(taskMapper.toEntity(request))
    return taskMapper.toResponse(task)
  }

  async update(id: number, request: TaskRequest): Promise<TaskResponse> {
    const task = taskMapper.updateEntity(await this.getTask(id), request)
    return taskMapper.toResponse(await this.repository.update(task))
  }

  async toggle(id: number): Promise<TaskResponse> {
    const task = await this.getTask(id)
    const updated = await this.repository.update({ ...task, completed: !task.completed })
    return taskMapper.toResponse(updated)
  }

  async delete(id: number): Promise<void> {
    await this.getTask(id)
    await this.repository.delete(id)
  }

  private async getTask(id: number): Promise<Task> {
    const task = await this.repository.findById(id)
    if (!task) {
      throw new TaskNotFoundError(id)
    }
    return task
  }
}
