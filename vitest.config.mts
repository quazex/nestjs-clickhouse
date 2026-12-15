import { createLogger } from 'vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  oxc: {
    decorator: {
      legacy: true,
      emitDecoratorMetadata: true,
    },
  },
  test: {
    isolate: false,
    testTimeout: 60_000,
    hookTimeout: 60_000,
    include: ['./tests/**/*.spec.ts'],
    maxWorkers: 1,
    fileParallelism: false,
    globalSetup: './tests/testing/global.setup.e2e.ts',
    env: {
      NODE_NO_WARNINGS: '1',
    },
  },
  customLogger: createLogger(),
})
