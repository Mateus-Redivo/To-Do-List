import request from 'supertest'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp } from '../src/app.ts'
import { InMemoryTaskRepository } from './InMemoryTaskRepository.ts'

let repository: InMemoryTaskRepository
let app: ReturnType<typeof createApp>

beforeEach(() => {
  repository = new InMemoryTaskRepository()
  app = createApp(repository)
})

describe('API de tarefas', () => {
  it('faz o CRUD de ponta a ponta', async () => {
    const created = await request(app).post('/api/tasks').send({ title: 'Teste' }).expect(201)
    const url = `/api/tasks/${created.body.id}`

    await request(app).get('/api/tasks').expect(200, [created.body])
    await request(app).get(url).expect(200, created.body)
    const updated = await request(app).put(url).send({ title: 'Novo' }).expect(200)
    expect(updated.body.title).toBe('Novo')
    const toggled = await request(app).patch(`${url}/toggle`).expect(200)
    expect(toggled.body.completed).toBe(true)
    await request(app).delete(url).expect(204)
    await request(app).get(url).expect(404)
  })

  it('devolve as mensagens de validação', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: ' ', description: 'a'.repeat(501) })
      .expect(400)
      .expect('Content-Type', /application\/problem\+json/)

    expect(response.body.errors).toEqual({
      title: 'O título é obrigatório',
      description: 'A descrição deve ter no máximo 500 caracteres',
    })
  })

  it.each([
    ['JSON inválido', () => request(app).post('/api/tasks').type('json').send('{'), 400],
    ['id que não é número', () => request(app).get('/api/tasks/abc'), 400],
    ['endereço inexistente', () => request(app).get('/nada'), 404],
    ['método não permitido', () => request(app).delete('/api/tasks'), 405],
    ['corpo que não é JSON', () => request(app).post('/api/tasks').type('text').send('oi'), 415],
  ])('trata %s', async (_caso, call, status) => {
    await call().expect(status)
  })

  it('não mostra detalhes de um erro inesperado', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(repository, 'findAll').mockRejectedValue(new Error('senha do banco'))

    const response = await request(app).get('/api/tasks').expect(500)

    expect(response.text).not.toContain('senha')
  })

  it('publica a documentação', async () => {
    const response = await request(app).get('/v3/api-docs').expect(200)
    expect(response.body.paths).toHaveProperty('/api/tasks/{id}/toggle')
  })
})
