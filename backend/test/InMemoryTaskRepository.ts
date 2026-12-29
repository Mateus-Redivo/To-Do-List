import type { NewTask, Task } from '../src/model/Task.ts'
import type { TaskRepository } from '../src/repository/TaskRepository.ts'

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = []
  private nextId = 1

  async findAll() {
    return [...this.tasks]
  }

  async findById(id: number) {
    return this.tasks.find((task) => task.id === id) ?? null
  }

  async create(data: NewTask) {
    const task = { ...data, id: this.nextId++, version: 0 }
    this.tasks.push(task)
    return task
  }

  async update(task: Task) {
    const updated = { ...task, version: task.version + 1 }
    this.tasks = this.tasks.map((current) => (current.id === task.id ? updated : current))
    return updated
  }

  async delete(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id)
  }
}
