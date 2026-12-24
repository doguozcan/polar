import { BaseTransformer } from '@adonisjs/core/transformers'
import type Option from '#models/option'

export default class OptionTransformer extends BaseTransformer<Option> {
  toObject() {
    return this.pick(this.resource, ['id', 'label'])
  }
}
