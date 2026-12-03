import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { PollFactory } from '#database/factories/poll_factory'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    const users = await User.all()

    for (const user of users) {
      await PollFactory.merge({ userId: user.id }).create()
      await PollFactory.merge({ userId: user.id }).apply('multiple').create()
      await PollFactory.merge({ userId: user.id }).apply('expiring').create()
      await PollFactory.merge({ userId: user.id }).apply('closed').create()
    }
  }
}
