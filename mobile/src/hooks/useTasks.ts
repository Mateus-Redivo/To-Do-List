import { useEffect, useState } from 'react'
import { taskApi } from '../services/taskApi'
import type { Task, TaskInput } from '../types/task'

function messageOf(error: unknown) {
  // Sem conexão, o fetch lança TypeError com uma mensagem técnica em inglês
  if (error instanceof TypeError) return 'Não foi possível conectar à API. Confira o endereço.'
  return error instanceof Error ? error.message : 'Erro inesperado'
}

/** Estado da lista de tarefas e as ações sobre ela. */
export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Cancela a busca se o componente sair da tela antes da resposta
    const controller = new AbortController()

    taskApi
      .list(controller.signal)
      .then(setTasks)
      .catch((cause) => {
        if (!controller.signal.aborted) setError(messageOf(cause))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [])

  /** Executa uma ação e informa se deu certo; em caso de falha, guarda a mensagem. */
  async function run(action: () => Promise<void>) {
    setError(null)
    try {
      await action()
      return true
    } catch (cause) {
      setError(messageOf(cause))
      return false
    }
  }

  // Depois de cada ação atualizamos só o item alterado, sem buscar a lista inteira de novo
  function replace(updated: Task) {
    setTasks((current) => current.map((task) => (task.id === updated.id ? updated : task)))
  }

  /** Busca a lista de novo (gesto de puxar para atualizar). */
  async function refresh() {
    setLoading(true)
    await run(async () => setTasks(await taskApi.list()))
    setLoading(false)
  }

  const createTask = (input: TaskInput) =>
    run(async () => {
      const created = await taskApi.create(input)
      setTasks((current) => [...current, created])
    })

  const updateTask = (id: number, input: TaskInput) =>
    run(async () => replace(await taskApi.update(id, input)))

  const toggleTask = (id: number) => run(async () => replace(await taskApi.toggle(id)))

  const deleteTask = (id: number) =>
    run(async () => {
      await taskApi.remove(id)
      setTasks((current) => current.filter((task) => task.id !== id))
    })

  return {
    tasks,
    loading,
    error,
    clearError: () => setError(null),
    refresh,
    createTask,
    updateTask,
    toggleTask,
    deleteTask,
  }
}
