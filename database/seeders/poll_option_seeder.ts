import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { PollOptionFactory } from '#database/factories/poll_option_factory'
import Poll from '#models/poll'
import { faker } from '@faker-js/faker'

export default class extends BaseSeeder {
  async run() {
    const polls = await Poll.all()

    for (const poll of polls) {
      const count = faker.number.int({ min: 2, max: 5 })

      await PollOptionFactory.merge(
        Array.from({ length: count }, (_, position) => ({
          pollId: poll.id,
          position,
        }))
      ).createMany(count)
    }
  }
}
