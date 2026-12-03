import Poll from '#models/poll'
import PollOption from '#models/poll_option'
import Vote from '#models/vote'
import PollPolicy from '#policies/poll_policy'
import PollTransformer from '#transformers/poll_transformer'
import { createPollValidator } from '#validators/poll'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

export default class PollsController {
  async index({ inertia, request, auth }: HttpContext) {
    const page = request.input('page', 1)
    const filter = request.input('filter') === 'mine' ? 'mine' : 'all'

    const polls = await Poll.query()
      .if(filter === 'mine', (query) => query.where('userId', auth.getUserOrFail().id))
      .preload('user')
      .withCount('votes')
      .orderBy('createdAt', 'desc')
      .paginate(page, 5)

    return inertia.render('polls/Index', {
      polls: PollTransformer.paginate(polls.all(), polls.getMeta()),
      filter,
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('polls/Create', {})
  }

  async show({ inertia, params, auth, bouncer }: HttpContext) {
    const poll = await Poll.query()
      .where('publicId', params.id)
      .withCount('votes')
      .preload('options', (query) => query.orderBy('position').withCount('votes'))
      .firstOrFail()

    const vote = await Vote.query()
      .where('pollId', poll.id)
      .where('userId', auth.getUserOrFail().id)
      .preload('choices')
      .first()

    const canViewResults = await bouncer.with(PollPolicy).allows('viewResults', poll, !!vote)

    const optionVotes = poll.options.map((option) => Number(option.$extras.votes_count))

    return inertia.render('polls/Show', {
      poll: PollTransformer.transform(poll),
      votedOptionIds: vote ? vote.choices.map((choice) => choice.id) : null,
      canClose: await bouncer.with(PollPolicy).allows('close', poll),
      canDelete: await bouncer.with(PollPolicy).allows('delete', poll),
      results: canViewResults
        ? {
            voters: Number(poll.$extras.votes_count),
            totalVotes: optionVotes.reduce((total, count) => total + count, 0),
            votes: Object.fromEntries(
              poll.options.map((option, index) => [option.id, optionVotes[index]])
            ),
          }
        : null,
    })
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

  async close({ params, response, bouncer, session }: HttpContext) {
    const poll = await Poll.findByOrFail('publicId', params.id)

    if (await bouncer.with(PollPolicy).denies('close', poll)) {
      session.flash('error', 'You cannot close this poll!')

      return response.redirect().toRoute('polls.show', { id: poll.publicId })
    }

    poll.closedAt = DateTime.now()
    await poll.save()

    session.flash('success', 'The poll has been closed!')

    return response.redirect().toRoute('polls.show', { id: poll.publicId })
  }

  async destroy({ params, response, bouncer, session }: HttpContext) {
    const poll = await Poll.findByOrFail('publicId', params.id)

    if (await bouncer.with(PollPolicy).denies('delete', poll)) {
      session.flash('error', 'You cannot delete this poll!')

      return response.redirect().toRoute('polls.show', { id: poll.publicId })
    }

    await poll.delete()

    session.flash('success', 'The poll has been deleted successfully!')

    return response.redirect().toRoute('polls.index')
  }
}
