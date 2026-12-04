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

router.on('/').renderInertia('Home', {}).as('home')

router.post('locale', [controllers.Locale, 'update'])

router
  .group(() => {
    router.get('sign-up', [controllers.Registration, 'create'])
    router.post('sign-up', [controllers.Registration, 'store'])

    router.get('/sign-in', [controllers.Session, 'create'])
    router.post('/sign-in', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router
      .resource('polls', controllers.Polls)
      .only(['index', 'show', 'create', 'store', 'destroy'])
    router.post('polls/:id/vote', [controllers.Votes, 'store'])
    router.post('polls/:id/close', [controllers.Polls, 'close'])

    router.post('sign-out', [controllers.Session, 'destroy'])
  })
  .use(middleware.auth())
