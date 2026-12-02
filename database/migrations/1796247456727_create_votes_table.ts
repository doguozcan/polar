import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'votes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.integer('poll_id').unsigned().notNullable().references('polls.id').onDelete('CASCADE')
      table.integer('user_id').unsigned().nullable().references('users.id').onDelete('SET NULL')
      table.string('voter_id', 36).notNullable()
      table.string('ip_hash', 64).notNullable()
      table.unique(['poll_id', 'voter_id'])
      table.unique(['poll_id', 'ip_hash'])
      table.unique(['poll_id', 'user_id'])
      table.timestamp('created_at').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
