import quazexConfig from '@quazex/eslint-config'
import { defineConfig, globalIgnores } from 'eslint/config'

const ignore = globalIgnores([
  'lib',
  'node_modules',
  'eslint.config.mjs',
  'vitest.config.mts',
])

export default defineConfig(
  quazexConfig,
  ignore,
  {
    files: [
      'source/**/*.ts',
      'tests/**/*.ts',
    ],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': ['off'],
      'max-classes-per-file': ['off'],
    },
  },
)
