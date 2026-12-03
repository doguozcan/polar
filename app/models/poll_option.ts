import { PollOptionSchema } from '#database/schema'
import Poll from '#models/poll'
import Vote from '#models/vote'
import { belongsTo, manyToMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'

export default class PollOption extends PollOptionSchema {
  @belongsTo(() => Poll)
  declare poll: BelongsTo<typeof Poll>

  @manyToMany(() => Vote)
  declare votes: ManyToMany<typeof Vote>
}
