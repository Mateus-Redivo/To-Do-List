import { LoaderCircle, Plus, Save, X } from 'lucide-react'
import { useState, type FormEvent, type KeyboardEvent } from 'react'
import type { TaskInput } from '../types/task'
import { Button } from './ui/Button'
import { Field } from './ui/Field'

interface TaskFormProps {
  /** Devolve true se a tarefa foi salva. */
  onSubmit: (input: TaskInput) => Promise<boolean>
  initialValues?: TaskInput
  /** Quando informado, o formulário está no modo de edição. */
  onCancel?: () => void
}

const emptyTask: TaskInput = { title: '', description: '' }

/** Usado tanto para criar quanto para editar. */
export function TaskForm({ onSubmit, initialValues = emptyTask, onCancel }: TaskFormProps) {
  const [values, setValues] = useState(initialValues)
  const [saving, setSaving] = useState(false)
  const editing = onCancel !== undefined

  async function handleSubmit(event: FormEvent) {
    event.preventDefault() // impede o navegador de recarregar a página
    setSaving(true)
    const saved = await onSubmit(values)
    setSaving(false)
    if (saved && !editing) setValues(emptyTask)
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') onCancel?.()
  }

  const SubmitIcon = saving ? LoaderCircle : editing ? Save : Plus

  return (
    <form onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
      <Field
        label="Título"
        placeholder="Digite o título da tarefa..."
        maxLength={100}
        value={values.title}
        onChange={(title) => setValues({ ...values, title })}
        autoFocus={editing}
        disabled={saving}
      />
      <Field
        label="Descrição"
        placeholder="Adicione uma descrição (opcional)..."
        maxLength={500}
        multiline
        value={values.description}
        onChange={(description) => setValues({ ...values, description })}
        disabled={saving}
      />

      <div className="flex gap-2">
        <Button type="submit" className="flex-1 py-3" disabled={saving || !values.title.trim()}>
          <SubmitIcon aria-hidden className={`size-4 ${saving ? 'animate-spin' : ''}`} />
          {editing ? 'Salvar' : 'Adicionar tarefa'}
        </Button>

        {editing && (
          <Button variant="secondary" onClick={onCancel} disabled={saving}>
            <X aria-hidden className="size-4" />
            Cancelar
          </Button>
        )}
      </div>
    </form>
  )
}
