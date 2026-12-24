import factory from '@adonisjs/lucid/factories'
import Poll from '#models/poll'

export const PollFactory = factory
  .define(Poll, async ({ faker }) => {
    return {
      question: faker.lorem.sentence(),
      description: faker.helpers.maybe(() => faker.lorem.paragraph(), { probability: 0.5 }),
    }
  })
  .build()
