import factory from '@adonisjs/lucid/factories'
import Poll from '#models/poll'
import { UserFactory } from '#database/factories/user_factory'
import { PollOptionFactory } from '#database/factories/poll_option_factory'
import { VoteFactory } from '#database/factories/vote_factory'
import { DateTime } from 'luxon'

export const PollFactory = factory
  .define(Poll, async ({ faker }) => {
    return {
      title: faker.lorem.sentence(),
      description: faker.helpers.maybe(() => faker.lorem.paragraph(), { probability: 0.5 }) ?? null,
      allowMultiple: false,
      maxChoices: null,
      resultsVisibility: faker.helpers.arrayElement(['public', 'after_vote', 'owner']),
      closesAt: null,
      closedAt: null,
    }
  })
  .state('multiple', (poll) => {
    poll.allowMultiple = true
    poll.maxChoices = 2
  })
  .state('expiring', (poll, { faker }) => {
    poll.closesAt = DateTime.fromJSDate(faker.date.soon({ days: 14 }))
  })
  .state('closed', (poll) => {
    poll.closedAt = DateTime.now()
  })
  .relation('user', () => UserFactory)
  .relation('options', () => PollOptionFactory)
  .relation('votes', () => VoteFactory)
  .build()
