import { Check, Pencil, Trash2, Undo2 } from 'lucide-react'
import { useState } from 'react'
import type { Task, TaskInput } from '../types/task'
import { TaskForm } from './TaskForm'
import { Button } from './ui/Button'
import { ConfirmDialog } from './ui/ConfirmDialog'

export interface TaskActions {
  onUpdate: (id: number, input: TaskInput) => Promise<boolean>
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export function TaskItem({ task, onUpdate, onToggle, onDelete }: TaskActions & { task: Task }) {
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)

  async function handleUpdate(input: TaskInput) {
    const saved = await onUpdate(task.id, input)
    if (saved) setEditing(false)
    return saved
  }

  if (editing) {
    return (
      <li className="rounded-lg border-2 border-blue-300 bg-blue-50 p-4">
        <TaskForm
          initialValues={{ title: task.title, description: task.description ?? '' }}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      </li>
    )
  }

  const ToggleIcon = task.completed ? Undo2 : Check
  const toggleLabel = task.completed ? 'Desfazer conclusão' : 'Concluir'

  return (
    <li
      className={`flex animate-fade-in flex-col gap-3 rounded-lg border-2 p-4 sm:flex-row sm:items-start sm:justify-between ${
        task.completed ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
      }`}
    >
      <div className="min-w-0 wrap-break-word">
        <h3
          className={`text-lg font-semibold ${
            task.completed ? 'text-green-700 line-through' : 'text-gray-800'
          }`}
        >
          {task.title}
        </h3>
        {task.description && <p className="text-sm text-gray-500">{task.description}</p>}
      </div>

      {/* Botões só com ícone: o aria-label diz o que fazem para leitores de tela */}
      <div className="flex shrink-0 gap-2">
        <Button
          variant="edit"
          onClick={() => setEditing(true)}
          aria-label={`Editar "${task.title}"`}
          title="Editar"
        >
          <Pencil aria-hidden className="size-4" />
        </Button>
        <Button
          variant={task.completed ? 'warning' : 'success'}
          onClick={() => onToggle(task.id)}
          aria-label={`${toggleLabel} "${task.title}"`}
          title={toggleLabel}
        >
          <ToggleIcon aria-hidden className="size-4" />
        </Button>
        <Button
          variant="danger"
          onClick={() => setConfirming(true)}
          aria-label={`Remover "${task.title}"`}
          title="Remover"
        >
          <Trash2 aria-hidden className="size-4" />
        </Button>
      </div>

      {confirming && (
        <ConfirmDialog
          title="Remover tarefa?"
          message={`"${task.title}" será removida. Essa ação não pode ser desfeita.`}
          confirmLabel="Remover"
          onConfirm={() => {
            setConfirming(false)
            onDelete(task.id)
          }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </li>
  )
}
