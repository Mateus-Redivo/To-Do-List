import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'

extendZodWithOpenApi(z)
export { z }

/** Entrada da API. O Zod valida em tempo de execução e ainda gera o tipo do TypeScript. */
export const taskRequestSchema = z.object({
  title: z
    .string({ error: 'O título é obrigatório' })
    .refine((title) => title.trim() !== '', 'O título é obrigatório')
    .max(100, 'O título deve ter no máximo 100 caracteres')
    .openapi({ example: 'Estudar APIs' }),
  description: z
    .string({ error: 'A descrição deve ser um texto' })
    .max(500, 'A descrição deve ter no máximo 500 caracteres')
    .nullish()
    .openapi({ example: 'Completar o tutorial' }),
  completed: z
    .boolean({ error: 'O campo completed deve ser true ou false' })
    .nullish()
    .openapi({ example: false, description: 'Se omitido na atualização, o valor atual é mantido' }),
})

/** Saída da API. */
export const taskResponseSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  description: z.string().nullable(),
  completed: z.boolean(),
})

export const problemSchema = z.object({
  status: z.number().int(),
  title: z.string(),
  detail: z.string(),
  instance: z.string(),
  errors: z.record(z.string(), z.string()).optional(),
})

export type TaskRequest = z.infer<typeof taskRequestSchema>
export type TaskResponse = z.infer<typeof taskResponseSchema>
