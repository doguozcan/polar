import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'votes'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').notNullable().unsigned().references('users.id').onDelete('CASCADE')
      table.integer('poll_id').notNullable().unsigned().references('polls.id').onDelete('CASCADE')
      table
        .integer('option_id')
        .notNullable()
        .unsigned()
        .references('options.id')
        .onDelete('CASCADE')
      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.unique(['user_id', 'poll_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
