import Poll from '#models/poll'
import Vote from '#models/vote'
import PollPolicy from '#policies/poll_policy'
import { voteValidator } from '#validators/vote'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class VotesController {
  async store({ params, request, response, auth, bouncer, session }: HttpContext) {
    const poll = await Poll.query().where('publicId', params.id).preload('options').firstOrFail()

    await bouncer.with(PollPolicy).authorize('vote', poll)

    const user = auth.getUserOrFail()

    const { choices } = await request.validateUsing(voteValidator, {
      meta: {
        optionIds: poll.options.map((option) => option.id),
        maxChoices: poll.allowMultiple ? poll.maxChoices! : 1,
      },
    })

    const hasVoted = await Vote.query().where('pollId', poll.id).where('userId', user.id).first()

    if (hasVoted) {
      session.flash('error', 'You have already voted on this poll!')

      return response.redirect().toRoute('polls.show', { id: poll.publicId })
    }

    await db.transaction(async (trx) => {
      const vote = await Vote.create({ pollId: poll.id, userId: user.id }, { client: trx })

      await vote.related('choices').attach(choices)
    })

    session.flash('success', 'Your vote has been recorded!')

    return response.redirect().toRoute('polls.show', { id: poll.publicId })
  }
}
