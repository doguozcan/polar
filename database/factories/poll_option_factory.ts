import factory from '@adonisjs/lucid/factories'
import PollOption from '#models/poll_option'
import { PollFactory } from '#database/factories/poll_factory'

export const PollOptionFactory = factory
  .define(PollOption, async ({ faker }) => {
    return {
      label: faker.lorem.words({ min: 1, max: 3 }),
      position: 0,
    }
  })
  .relation('poll', () => PollFactory)
  .build()
