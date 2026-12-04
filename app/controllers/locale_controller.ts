import { updateLocaleValidator } from '#validators/locale'
import type { HttpContext } from '@adonisjs/core/http'

export default class LocaleController {
  async update({ request, response }: HttpContext) {
    const { locale } = await request.validateUsing(updateLocaleValidator)

    response.cookie('locale', locale, { maxAge: '1y' })

    return response.redirect().back()
  }
}
