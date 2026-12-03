import Poll from '#models/poll'
import PollOption from '#models/poll_option'
import PollTransformer from '#transformers/poll_transformer'
import { createPollValidator } from '#validators/poll'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class PollsController {
  async index({ inertia, request }: HttpContext) {
    const page = request.input('page', 1)
    const polls = await Poll.query().orderBy('createdAt', 'desc').paginate(page, 5)

    return inertia.render('polls/Index', {
      polls: PollTransformer.paginate(polls.all(), polls.getMeta()),
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('polls/Create', {})
  }

  async show({ inertia, params }: HttpContext) {
    const poll = await Poll.query()
      .where('publicId', params.id)
      .preload('options', (query) => query.orderBy('position'))
      .firstOrFail()

    return inertia.render('polls/Show', { poll: PollTransformer.transform(poll) })
  }

  async store({ request, response, auth, session }: HttpContext) {
    const { options, allowMultiple, maxChoices, ...payload } =
      await request.validateUsing(createPollValidator)

    const user = auth.getUserOrFail()

    await db.transaction(async (trx) => {
      const poll = await Poll.create(
        {
          ...payload,
          allowMultiple: allowMultiple ?? false,
          maxChoices: allowMultiple ? maxChoices : null,
          userId: user.id,
        },
        { client: trx }
      )

      await PollOption.createMany(
        options.map((label, position) => ({
          label,
          position,
          pollId: poll.id,
        })),
        { client: trx }
      )
    })

    session.flash('success', 'Your poll has been created successfully!')

    return response.redirect().toRoute('polls.index')
  }
}
