import factory from '@adonisjs/lucid/factories'
import Vote from '#models/vote'
import { PollFactory } from '#database/factories/poll_factory'
import { UserFactory } from '#database/factories/user_factory'

export const VoteFactory = factory
  .define(Vote, async () => {
    return {}
  })
  .relation('poll', () => PollFactory)
  .relation('user', () => UserFactory)
  .build()
