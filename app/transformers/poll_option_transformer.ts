import { BaseTransformer } from '@adonisjs/core/transformers'
import type PollOption from '#models/poll_option'

export default class PollOptionTransformer extends BaseTransformer<PollOption> {
  toObject() {
    return this.pick(this.resource, ['id', 'label', 'position'])
  }
}
