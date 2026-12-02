import { VoteSchema } from '#database/schema'
import Poll from '#models/poll'
import PollOption from '#models/poll_option'
import User from '#models/user'
import { belongsTo, manyToMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'

export default class Vote extends VoteSchema {
  @belongsTo(() => Poll)
  declare poll: BelongsTo<typeof Poll>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @manyToMany(() => PollOption)
  declare choices: ManyToMany<typeof PollOption>
}
