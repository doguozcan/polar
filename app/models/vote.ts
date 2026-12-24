import { VoteSchema } from '#database/schema'
import Poll from '#models/poll'
import User from '#models/user'
import Option from '#models/option'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Vote extends VoteSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Poll)
  declare poll: BelongsTo<typeof Poll>

  @belongsTo(() => Option)
  declare option: BelongsTo<typeof Option>
}
