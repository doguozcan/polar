import '@adonisjs/inertia/types'

import type { VNodeProps, AllowedComponentProps, ComponentInstance } from 'vue'

type ExtractProps<T> = Omit<
  ComponentInstance<T>['$props'],
  keyof VNodeProps | keyof AllowedComponentProps
>

declare module '@adonisjs/inertia/types' {
  export interface InertiaPages {
    'auth/SignIn': ExtractProps<(typeof import('../../inertia/pages/auth/SignIn.vue'))['default']>
    'auth/SignUp': ExtractProps<(typeof import('../../inertia/pages/auth/SignUp.vue'))['default']>
    'errors/NotFound': ExtractProps<(typeof import('../../inertia/pages/errors/NotFound.vue'))['default']>
    'errors/ServerError': ExtractProps<(typeof import('../../inertia/pages/errors/ServerError.vue'))['default']>
    'Home': ExtractProps<(typeof import('../../inertia/pages/Home.vue'))['default']>
    'polls/Create': ExtractProps<(typeof import('../../inertia/pages/polls/Create.vue'))['default']>
    'polls/index': ExtractProps<(typeof import('../../inertia/pages/polls/index.vue'))['default']>
    'polls/Index': ExtractProps<(typeof import('../../inertia/pages/polls/Index.vue'))['default']>
    'polls/Show': ExtractProps<(typeof import('../../inertia/pages/polls/Show.vue'))['default']>
  }
}
