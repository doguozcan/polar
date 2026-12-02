import { PollSchema } from '#database/schema'
import User from '#models/user'
import string from '@adonisjs/core/helpers/string'
import { belongsTo, beforeCreate, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Poll extends PollSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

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
