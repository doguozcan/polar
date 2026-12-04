/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  home: typeof routes['home']
  locale: {
    update: typeof routes['locale.update']
  }
  registration: {
    create: typeof routes['registration.create']
    store: typeof routes['registration.store']
  }
  session: {
    create: typeof routes['session.create']
    store: typeof routes['session.store']
    destroy: typeof routes['session.destroy']
  }
  polls: {
    index: typeof routes['polls.index']
    create: typeof routes['polls.create']
    store: typeof routes['polls.store']
    show: typeof routes['polls.show']
    destroy: typeof routes['polls.destroy']
    close: typeof routes['polls.close']
  }
  votes: {
    store: typeof routes['votes.store']
  }
}
