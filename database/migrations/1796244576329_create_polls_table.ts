import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'polls'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('public_id', 16).notNullable().unique()
      table
        .integer('user_id')
        .unsigned()
        .nullable()
        .references('users.id')
        .onDelete('SET NULL')
        .index()
      table.string('title').notNullable()
      table.text('description').nullable()
      table.boolean('allow_multiple').notNullable().defaultTo(false)
      table.integer('max_choices').unsigned().nullable()
      table
        .enum('results_visibility', ['public', 'after_vote', 'owner'])
        .notNullable()
        .defaultTo('public')
      table.timestamp('closes_at').nullable()
      table.timestamp('closed_at').nullable()
      table.string('manage_token_hash', 64).nullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
