import {
  MAXIMUM_OPTION_COUNT,
  MAXIMUM_OPTION_LENGTH,
  MINIMUM_OPTION_COUNT,
  MINIMUM_OPTION_LENGTH,
} from '#shared/constants/options'

import {
  MAXIMUM_DESCRIPTION_LENGTH,
  MAXIMUM_QUESTION_LENGTH,
  MINIMUM_QUESTION_LENGTH,
} from '#shared/constants/polls'

import vine, { SimpleMessagesProvider } from '@vinejs/vine'

export const getPollsValidator = vine.create({
  page: vine.number().min(1).withoutDecimals().optional(),
})

export const createPollValidator = vine.create({
  question: vine.string().minLength(MINIMUM_QUESTION_LENGTH).maxLength(MAXIMUM_QUESTION_LENGTH),
  description: vine.string().maxLength(MAXIMUM_DESCRIPTION_LENGTH).optional(),
  options: vine
    .array(vine.string().trim().minLength(MINIMUM_OPTION_LENGTH).maxLength(MAXIMUM_OPTION_LENGTH))
    .minLength(MINIMUM_OPTION_COUNT)
    .maxLength(MAXIMUM_OPTION_COUNT)
    .distinct(),
})

createPollValidator.messagesProvider = new SimpleMessagesProvider({
  'question.required': 'The question must not be empty.',
  'question.minLength': 'The question must not be smaller than {{ min }} characters.',
  'question.maxLength': 'The question must not be greater than {{ max }} characters.',
  'options.*.required': 'The option must not be empty.',
  'options.*.minLength': 'The option must not be smaller than {{ min }} characters.',
  'options.*.maxLength': 'The option must not be greater than {{ max }} characters.',
})
