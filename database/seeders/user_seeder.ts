import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { UserFactory } from '#database/factories/user_factory'

export default class extends BaseSeeder {
  async run() {
    await UserFactory.merge({
      fullName: 'John Doe',
      email: 'johndoe@example.com',
      password: 'password',
    }).create()
    await UserFactory.createMany(9)
  }
}
