import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      include: ['src/**/*.ts'],
      // Cliente gerado pelo Prisma e os arquivos que só ligam as peças
      exclude: ['src/generated/**', 'src/server.ts', 'src/repository/PrismaTaskRepository.ts'],
      thresholds: { lines: 80 },
    },
  },
})
