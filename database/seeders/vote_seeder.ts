import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { VoteFactory } from '#database/factories/vote_factory'
import Poll from '#models/poll'
import User from '#models/user'
import { faker } from '@faker-js/faker'

export default class extends BaseSeeder {
  async run() {
    const users = await User.all()
    const polls = await Poll.query().preload('options')

    for (const poll of polls) {
      const voters = faker.helpers.arrayElements(users)

      for (const voter of voters) {
        const vote = await VoteFactory.merge({ pollId: poll.id, userId: voter.id }).create()

        const choices = faker.helpers.arrayElements(poll.options, {
          min: 1,
          max: poll.allowMultiple ? poll.maxChoices! : 1,
        })

        await vote.related('choices').attach(choices.map((option) => option.id))
      }
    }
  }
}
