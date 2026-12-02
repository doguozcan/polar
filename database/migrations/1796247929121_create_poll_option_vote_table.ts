import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'poll_option_vote'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table
        .integer('poll_option_id')
        .unsigned()
        .notNullable()
        .references('poll_options.id')
        .onDelete('CASCADE')
      table.integer('vote_id').unsigned().notNullable().references('votes.id').onDelete('CASCADE')
      table.primary(['vote_id', 'poll_option_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
