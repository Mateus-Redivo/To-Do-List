import { describe, expect, it } from 'vitest'
import { taskMapper } from '../src/mapper/taskMapper.ts'

const task = { id: 1, title: 'Título', description: 'Texto', completed: true, version: 0 }

describe('taskMapper', () => {
  it('não expõe a versão na resposta', () => {
    expect(taskMapper.toResponse(task)).not.toHaveProperty('version')
  })

  it('cria tarefas pendentes e sem descrição por padrão', () => {
    expect(taskMapper.toEntity({ title: 'Nova' })).toEqual({
      title: 'Nova',
      description: null,
      completed: false,
    })
  })

  it('mantém "completed" quando ele não é enviado na atualização', () => {
    expect(taskMapper.updateEntity(task, { title: 'Outro' }).completed).toBe(true)
  })
})
