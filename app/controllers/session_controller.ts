import User from '#models/user'
import { signInValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class SessionController {
  async create({ inertia }: HttpContext) {
    return inertia.render('auth/SignIn', {})
  }

  async store({ request, auth, response, session, i18n }: HttpContext) {
    const { email, password } = await request.validateUsing(signInValidator)

    const user = await User.verifyCredentials(email, password)

    await auth.use('web').login(user, !!request.input('rememberMe'))

    session.flash('success', i18n.t('flash.signedIn'))

    return response.redirect().toIntendedRoute('home')
  }

  async destroy({ auth, response, session, i18n }: HttpContext) {
    await auth.use('web').logout()

    session.flash('success', i18n.t('flash.signedOut'))

    return response.redirect().toRoute('home')
  }
}
