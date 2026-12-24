import factory from '@adonisjs/lucid/factories'
import Vote from '#models/vote'

export const VoteFactory = factory
  .define(Vote, async () => {
    return {
      userId: 1,
      pollId: 1,
      optionId: 1,
    }
  })
  .build()
