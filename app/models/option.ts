import { OptionSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import Poll from '#models/poll'
import Vote from '#models/vote'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'

export default class Option extends OptionSchema {
  @belongsTo(() => Poll)
  declare poll: BelongsTo<typeof Poll>

  @hasMany(() => Vote)
  declare votes: HasMany<typeof Vote>
}
