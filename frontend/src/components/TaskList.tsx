import { ClipboardList, LoaderCircle } from 'lucide-react'
import type { Task } from '../types/task'
import { TaskItem, type TaskActions } from './TaskItem'

interface TaskListProps extends TaskActions {
  tasks: Task[]
  loading: boolean
}

export function TaskList({ tasks, loading, ...actions }: TaskListProps) {
  const completed = tasks.filter((task) => task.completed).length

  if (loading) {
    return (
      <p className="flex items-center justify-center gap-3 py-12 text-gray-500" role="status">
        <LoaderCircle aria-hidden className="size-6 animate-spin text-primary" />
        Carregando tarefas...
      </p>
    )
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Suas tarefas ({tasks.length})</h2>
        {tasks.length > 0 && <span className="text-sm text-gray-500">{completed} {completed === 1 ? 'concluída' : 'concluídas'}</span>}
      </div>

      {tasks.length === 0 ? (
        <div className="py-12 text-center text-gray-500">
          <ClipboardList aria-hidden className="mx-auto mb-3 size-12 text-gray-300" />
          <p className="font-medium text-gray-800">Nenhuma tarefa encontrada</p>
          <p>Adicione sua primeira tarefa acima para começar!</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            // A key ajuda o React a saber qual item mudou
            <TaskItem key={task.id} task={task} {...actions} />
          ))}
        </ul>
      )}
    </>
  )
}
