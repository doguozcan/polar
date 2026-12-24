import { client } from '~/client'
import { createInertiaApp } from '@inertiajs/vue3'
import { TuyauProvider } from '@adonisjs/inertia/vue'
import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h, type DefineComponent } from 'vue'
import { resolvePageComponent } from '@adonisjs/inertia/helpers'
import ui from '@nuxt/ui/vue-plugin'
import UApp from '@nuxt/ui/components/App.vue'
import { resolveLayout } from '~/layouts'

export default function render(page: any) {
  return createInertiaApp({
    page,
    render: renderToString,
    layout: resolveLayout,
    resolve: (name) => {
      return resolvePageComponent(
        `./pages/${name}.vue`,
        import.meta.glob<DefineComponent>('./pages/**/*.vue', { eager: true })
      )
    },
    setup: ({ App, props, plugin }) => {
      return createSSRApp({
        render: () =>
          h(TuyauProvider, { client }, { default: () => h(UApp, null, () => h(App, props)) }),
      })
        .use(plugin)
        .use(ui)
    },
  })
}
