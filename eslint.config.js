import { configApp } from '@adonisjs/eslint-config'
import { vue } from '@adonisjs/eslint-config/vue'

export default configApp(
  ...vue,
  {
    files: ['**/*.ts', '**/*.vue'],
    ignores: ['.adonisjs/**'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  {
    files: ['inertia/**/*'],
    rules: {
      'vue/component-api-style': 'off',
      '@unicorn/filename-case': 'off',
      'vue/require-default-prop': 'off',
      '@adonisjs/no-backend-import-in-frontend': ['error', { allowed: ['#shared/**'] }],
    },
  },
  {
    ignores: ['inertia/components.d.ts', 'inertia/auto-imports.d.ts'],
  }
)
