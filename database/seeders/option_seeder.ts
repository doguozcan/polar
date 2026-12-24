import { OptionFactory } from '#database/factories/option_factory'
import Poll from '#models/poll'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  static environment = ['development']

  async run() {
    const polls = await Poll.all()

    for (const poll of polls) {
      await OptionFactory.merge({ pollId: poll.id }).createMany(3)
    }
  }
}
