/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import { throttle } from '#start/limiter'

router.on('/').renderInertia('Home', {}).as('home')

router
  .group(() => {
    router.get('sign-up', [controllers.Registration, 'create'])
    router.post('sign-up', [controllers.Registration, 'store'])

    router.get('sign-in', [controllers.Session, 'create'])
    router.post('sign-in', [controllers.Session, 'store'])
  })
  .use(middleware.guest())
  .use(throttle)

router
  .group(() => {
    router.resource('polls', controllers.Polls).except(['edit', 'update'])
    router.post('vote', [controllers.Votes, 'store'])

    router.post('sign-out', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())
