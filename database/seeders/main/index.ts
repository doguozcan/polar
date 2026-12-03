import { BaseSeeder } from '@adonisjs/lucid/seeders'
import UserSeeder from '#database/seeders/user_seeder'
import PollSeeder from '#database/seeders/poll_seeder'
import PollOptionSeeder from '#database/seeders/poll_option_seeder'
import VoteSeeder from '#database/seeders/vote_seeder'

export default class extends BaseSeeder {
  async run() {
    await new UserSeeder(this.client).run()
    await new PollSeeder(this.client).run()
    await new PollOptionSeeder(this.client).run()
    await new VoteSeeder(this.client).run()
  }
}
