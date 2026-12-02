import { PollOptionSchema } from '#database/schema'
import Poll from '#models/poll'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class PollOption extends PollOptionSchema {
  @belongsTo(() => Poll)
  declare poll: BelongsTo<typeof Poll>
}
