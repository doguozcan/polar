import { VoteFactory } from '#database/factories/vote_factory'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { faker } from '@faker-js/faker'

export default class extends BaseSeeder {
  static environment = ['development']

  async run() {
    const users = await User.query().preload('polls', (pollsQuery) => pollsQuery.preload('options'))

    for (const voter of users) {
      for (const poll of users.flatMap((user) => user.polls)) {
        const option = faker.helpers.arrayElement(poll.options)

        await VoteFactory.merge({
          userId: voter.id,
          pollId: poll.id,
          optionId: option.id,
        }).create()
      }
    }
  }
}
