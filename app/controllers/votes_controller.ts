import Option from '#models/option'
import Poll from '#models/poll'
import Vote from '#models/vote'
import VotePolicy from '#policies/vote_policy'
import { storeVoteValidator } from '#validators/vote'
import type { HttpContext } from '@adonisjs/core/http'

export default class VotesController {
  async store({ request, auth, response, session, bouncer }: HttpContext) {
    const { pollId, optionId } = await request.validateUsing(storeVoteValidator)

    const poll = await Poll.findOrFail(pollId)

    await bouncer.with(VotePolicy).authorize('store', poll)

    const option = await Option.query().where('id', optionId).where('pollId', pollId).firstOrFail()

    await Vote.create({
      userId: auth.user!.id,
      pollId: poll.id,
      optionId: option.id,
    })

    session.flash('success', "You've voted successfully!")

    return response.redirect().back()
  }
}
