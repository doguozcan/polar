/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'home': {
    methods: ["GET","HEAD"],
    pattern: '/',
    tokens: [[0,"/"]],
    types: placeholder as Registry['home']['types'],
  },
  'locale.update': {
    methods: ["POST"],
    pattern: '/locale',
    tokens: [[0,"locale"]],
    types: placeholder as Registry['locale.update']['types'],
  },
  'registration.create': {
    methods: ["GET","HEAD"],
    pattern: '/sign-up',
    tokens: [[0,"sign-up"]],
    types: placeholder as Registry['registration.create']['types'],
  },
  'registration.store': {
    methods: ["POST"],
    pattern: '/sign-up',
    tokens: [[0,"sign-up"]],
    types: placeholder as Registry['registration.store']['types'],
  },
  'session.create': {
    methods: ["GET","HEAD"],
    pattern: '/sign-in',
    tokens: [[0,"sign-in"]],
    types: placeholder as Registry['session.create']['types'],
  },
  'session.store': {
    methods: ["POST"],
    pattern: '/sign-in',
    tokens: [[0,"sign-in"]],
    types: placeholder as Registry['session.store']['types'],
  },
  'polls.index': {
    methods: ["GET","HEAD"],
    pattern: '/polls',
    tokens: [[0,"polls"]],
    types: placeholder as Registry['polls.index']['types'],
  },
  'polls.create': {
    methods: ["GET","HEAD"],
    pattern: '/polls/create',
    tokens: [[0,"polls"],[0,"create"]],
    types: placeholder as Registry['polls.create']['types'],
  },
  'polls.store': {
    methods: ["POST"],
    pattern: '/polls',
    tokens: [[0,"polls"]],
    types: placeholder as Registry['polls.store']['types'],
  },
  'polls.show': {
    methods: ["GET","HEAD"],
    pattern: '/polls/:id',
    tokens: [[0,"polls"],[1,"id"]],
    types: placeholder as Registry['polls.show']['types'],
  },
  'polls.destroy': {
    methods: ["DELETE"],
    pattern: '/polls/:id',
    tokens: [[0,"polls"],[1,"id"]],
    types: placeholder as Registry['polls.destroy']['types'],
  },
  'votes.store': {
    methods: ["POST"],
    pattern: '/polls/:id/vote',
    tokens: [[0,"polls"],[1,"id"],[0,"vote"]],
    types: placeholder as Registry['votes.store']['types'],
  },
  'polls.close': {
    methods: ["POST"],
    pattern: '/polls/:id/close',
    tokens: [[0,"polls"],[1,"id"],[0,"close"]],
    types: placeholder as Registry['polls.close']['types'],
  },
  'session.destroy': {
    methods: ["POST"],
    pattern: '/sign-out',
    tokens: [[0,"sign-out"]],
    types: placeholder as Registry['session.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
