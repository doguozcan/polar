import { BaseTransformer } from '@adonisjs/core/transformers'
import type Poll from '#models/poll'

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
    }
  }
}
