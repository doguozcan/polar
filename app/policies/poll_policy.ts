import type User from '#models/user'
import type Poll from '#models/poll'
import { BasePolicy } from '@adonisjs/bouncer'

export default class PollPolicy extends BasePolicy {
  update(user: User, poll: Poll) {
    return user.id === poll.userId
  }

  close(user: User, poll: Poll) {
    return user.id === poll.userId && poll.isOpen
  }

  delete(user: User, poll: Poll) {
    return user.id === poll.userId
  }

  vote(_user: User, poll: Poll) {
    return poll.isOpen
  }

  viewResults(user: User, poll: Poll, hasVoted: boolean) {
    if (user.id === poll.userId) {
      return true
    }

    if (poll.resultsVisibility === 'public') {
      return true
    }

    if (poll.resultsVisibility === 'after_vote') {
      return hasVoted || !poll.isOpen
    }

    return false
  }
}
