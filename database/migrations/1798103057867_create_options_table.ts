import { MAXIMUM_OPTION_LENGTH } from '#shared/constants/options'
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'options'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('poll_id').notNullable().unsigned().references('polls.id').onDelete('CASCADE')
      table.string('label', MAXIMUM_OPTION_LENGTH)
      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.unique(['poll_id', 'label'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
