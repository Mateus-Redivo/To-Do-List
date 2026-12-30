import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

/** Simula a API: cada chamada de fetch recebe a próxima resposta da lista. */
function mockApi(...responses: Array<{ body: unknown; status?: number }>) {
  const fetchMock = vi.fn()
  for (const { body, status = 200 } of responses) {
    fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(body), { status }))
  }
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

const task = { id: 1, title: 'Estudar React', description: null, completed: false }

describe('App', () => {
  it('lista as tarefas vindas da API', async () => {
    mockApi({ body: [task] })

    render(<App />)

    expect(await screen.findByText('Estudar React')).toBeInTheDocument()
  })

  it('cria uma tarefa sem recarregar a lista', async () => {
    const fetchMock = mockApi({ body: [] }, { body: task, status: 201 })
    render(<App />)

    await userEvent.type(screen.getByLabelText('Título'), 'Estudar React')
    await userEvent.click(screen.getByRole('button', { name: 'Adicionar tarefa' }))

    expect(await screen.findByText('Estudar React')).toBeInTheDocument()
    expect(screen.getByLabelText('Título')).toHaveValue('')
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('mostra a mensagem de validação enviada pela API', async () => {
    mockApi(
      { body: [] },
      { body: { detail: 'Verifique os campos', errors: { title: 'O título é obrigatório' } }, status: 400 },
    )
    render(<App />)

    await userEvent.type(screen.getByLabelText('Título'), 'x')
    await userEvent.click(screen.getByRole('button', { name: 'Adicionar tarefa' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('O título é obrigatório')
  })

  it('conclui uma tarefa', async () => {
    mockApi({ body: [task] }, { body: { ...task, completed: true } })
    render(<App />)

    await userEvent.click(await screen.findByRole('button', { name: 'Concluir "Estudar React"' }))

    expect(await screen.findByText('1 concluída')).toBeInTheDocument()
  })

  it('só remove depois de confirmar no diálogo', async () => {
    const fetchMock = mockApi({ body: [task] })
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }))
    render(<App />)
    const remove = await screen.findByRole('button', { name: 'Remover "Estudar React"' })

    await userEvent.click(remove)
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)

    await userEvent.click(remove)
    await userEvent.click(screen.getByRole('button', { name: 'Remover' }))
    expect(await screen.findByText('Nenhuma tarefa encontrada')).toBeInTheDocument()
  })
})
