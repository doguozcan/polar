import type User from '#models/user'
import type Poll from '#models/poll'
import { BasePolicy } from '@adonisjs/bouncer'

export default class PollPolicy extends BasePolicy {
  destroy(user: User, poll: Poll) {
    return user.id === poll.userId
  }
}
