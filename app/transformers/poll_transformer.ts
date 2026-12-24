import { BaseTransformer } from '@adonisjs/core/transformers'
import type Poll from '#models/poll'
import UserTransformer from '#transformers/user_transformer'
import OptionTransformer from '#transformers/option_transformer'

export default class PollTransformer extends BaseTransformer<Poll> {
  toObject() {
    return {
      ...this.pick(this.resource, ['id', 'question', 'description']),
      user: UserTransformer.transform(this.resource.user).useVariant('forPollView'),
      options: OptionTransformer.transform(this.whenLoaded(this.resource.options)),
    }
  }
}
