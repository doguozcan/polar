import { BaseTransformer } from '@adonisjs/core/transformers'
import type Poll from '#models/poll'
import PollOptionTransformer from '#transformers/poll_option_transformer'

export default class PollTransformer extends BaseTransformer<Poll> {
  toObject() {
    return {
      ...this.pick(this.resource, [
        'publicId',
        'title',
        'description',
        'allowMultiple',
        'maxChoices',
        'resultsVisibility',
        'closesAt',
        'closedAt',
        'createdAt',
      ]),
      isOpen: this.resource.isOpen,
      options: PollOptionTransformer.transform(this.whenLoaded(this.resource.options)),
      ownerName: this.resource.$preloaded.user ? this.resource.user.fullName : undefined,
      votersCount:
        this.resource.$extras.votes_count === undefined
          ? undefined
          : Number(this.resource.$extras.votes_count),
    }
  }
}
