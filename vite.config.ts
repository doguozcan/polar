import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import adonisjs from '@adonisjs/vite/client'
import ui from '@nuxt/ui/vite'

export default defineConfig({
  plugins: [
    ui({
      router: 'inertia',
      ui: {
        colors: {
          primary: 'green',
          neutral: 'slate',
        },
      },
      components: {
        dirs: ['inertia/components'],
        dts: 'inertia/components.d.ts',
      },
      autoImport: {
        dts: 'inertia/auto-imports.d.ts',
      },
    }),
    vue(),
    adonisjs({ entryPoints: ['inertia/app.ts'], reload: ['resources/views/**/*.edge'] }),
  ],

  resolve: {
    alias: {
      '~/': `${import.meta.dirname}/inertia/`,
      '@generated': `${import.meta.dirname}/.adonisjs/client/`,
    },
  },

  server: {
    watch: {
      ignored: ['**/storage/**', '**/tmp/**'],
    },
  },
})
