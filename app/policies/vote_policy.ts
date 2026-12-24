import type Poll from '#models/poll'
import type User from '#models/user'
import Vote from '#models/vote'
import { BasePolicy } from '@adonisjs/bouncer'

export default class VotePolicy extends BasePolicy {
  async store(user: User, poll: Poll) {
    const vote = await Vote.query().where('pollId', poll.id).where('userId', user.id).first()

    return !vote
  }
}
