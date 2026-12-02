import { PollSchema } from '#database/schema'
import User from '#models/user'
import string from '@adonisjs/core/helpers/string'
import PollOption from '#models/poll_option'
import Vote from '#models/vote'
import { belongsTo, beforeCreate, column, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Poll extends PollSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasMany(() => PollOption)
  declare options: HasMany<typeof PollOption>

  @hasMany(() => Vote)
  declare votes: HasMany<typeof Vote>

  @column({ consume: (value) => Boolean(value) })
  declare allowMultiple: boolean

  @beforeCreate()
  static assignPublicId(poll: Poll) {
    poll.publicId = string.generateRandom(16)
  }

  get isOpen() {
    if (this.closedAt) {
      return false
    }

    return !this.closesAt || this.closesAt > DateTime.now()
  }
}
