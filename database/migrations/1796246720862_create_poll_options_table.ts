import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'poll_options'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.integer('poll_id').unsigned().notNullable().references('polls.id').onDelete('CASCADE')
      table.string('label').notNullable()
      table.integer('position').unsigned().notNullable().defaultTo(0)
      table.index(['poll_id', 'position'])
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
