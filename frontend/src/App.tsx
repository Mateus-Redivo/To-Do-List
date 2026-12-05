import { ErrorMessage } from './components/ErrorMessage'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { Card } from './components/ui/Card'
import { useTasks } from './hooks/useTasks'

export default function App() {
  const { tasks, loading, error, clearError, createTask, updateTask, toggleTask, deleteTask } =
    useTasks()

  return (
    <main className="min-h-screen bg-linear-to-br from-sky-50 to-indigo-100 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-800">Lista de Tarefas</h1>
          <p className="text-gray-500">Organize suas atividades de forma simples e eficiente</p>
        </header>

        {error && <ErrorMessage message={error} onDismiss={clearError} />}

        <Card>
          <h2 className="mb-4 text-xl font-semibold text-gray-800">Nova tarefa</h2>
          <TaskForm onSubmit={createTask} />
        </Card>

        <Card>
          <TaskList
            tasks={tasks}
            loading={loading}
            onUpdate={updateTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </Card>
      </div>
    </main>
  )
}
