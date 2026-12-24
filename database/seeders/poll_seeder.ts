import { PollFactory } from '#database/factories/poll_factory'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  static environment = ['development']

  async run() {
    const users = await User.all()

    for (const user of users) {
      await PollFactory.merge({ userId: user.id }).createMany(5)
    }
  }
}
