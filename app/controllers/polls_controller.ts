import Poll from '#models/poll'
import Vote from '#models/vote'
import PollPolicy from '#policies/poll_policy'
import { PER_PAGE } from '#shared/constants/polls'
import PollTransformer from '#transformers/poll_transformer'
import { createPollValidator, getPollsValidator } from '#validators/poll'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class PollsController {
  async index({ inertia, request }: HttpContext) {
    const { page = 1 } = await request.validateUsing(getPollsValidator)

    const polls = await Poll.query()
      .preload('user')
      .orderBy('createdAt', 'desc')
      .paginate(page, PER_PAGE)

    return inertia.render('polls/Index', {
      polls: PollTransformer.paginate(polls.all(), polls.getMeta()),
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('polls/Create', {})
  }

  async store({ request, auth, response, session }: HttpContext) {
    const { question, description, options } = await request.validateUsing(createPollValidator)

    const poll = await db.transaction(async (trx) => {
      const createdPoll = await Poll.create(
        {
          userId: auth.user!.id,
          question,
          description,
        },
        { client: trx }
      )

      await createdPoll.related('options').createMany(
        options.map((label) => ({ label })),
        { client: trx }
      )

      return createdPoll
    })

    session.flash('success', "You've created the poll successfully!")

    return response.redirect().toRoute('polls.show', { id: poll.id })
  }

  async show({ params, inertia, auth }: HttpContext) {
    const poll = await Poll.query()
      .where('id', params.id)
      .preload('user')
      .preload('options', (optionsQuery) => optionsQuery.withCount('votes').orderBy('id', 'asc'))
      .firstOrFail()

    const voteResults = poll.options.map((option) => ({
      optionId: option.id,
      votes: Number(option.$extras.votes_count),
    }))

    const totalVotes = voteResults.reduce((total, option) => total + option.votes, 0)

    const userVote = await Vote.query()
      .where('pollId', poll.id)
      .where('userId', auth.user!.id)
      .first()

    return inertia.render('polls/Show', {
      poll: PollTransformer.transform(poll),
      voteResults,
      totalVotes,
      userVoteOptionId: userVote?.optionId ?? null,
    })
  }

  async destroy({ params, bouncer, response, session }: HttpContext) {
    const poll = await Poll.findOrFail(params.id)

    await bouncer.with(PollPolicy).authorize('destroy', poll)

    await poll.delete()

    session.flash('success', 'Poll deleted successfully!')

    return response.redirect().toRoute('polls.index')
  }
}
