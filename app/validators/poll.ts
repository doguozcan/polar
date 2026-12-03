import vine from '@vinejs/vine'

const notGreaterThanOptionsLength = vine.createRule((value, _, field) => {
  const maxChoicesLength = Number(value)
  const optionsLength = field.parent.options.length

  if (maxChoicesLength > optionsLength) {
    field.report(
      'The {{ field }} field must not be greater than the number of options which is {{ max }}.',
      'maxChoices.notGreaterThanOptionsLength',
      field,
      { max: optionsLength }
    )
  }
})

export const createPollValidator = vine.create({
  title: vine.string().trim().maxLength(100),
  description: vine.string().trim().maxLength(1000).optional(),
  options: vine.array(vine.string().trim().maxLength(100)).minLength(2).maxLength(100).distinct(),
  allowMultiple: vine.boolean().optional(),
  maxChoices: vine
    .number()
    .withoutDecimals()
    .min(2)
    .use(notGreaterThanOptionsLength())
    .optional()
    .requiredWhen((field) => vine.helpers.isTrue(field.parent.allowMultiple)),
  resultsVisibility: vine.enum(['public', 'after_vote', 'owner'] as const),
  closesAt: vine
    .date({ formats: ['iso8601'] })
    .after(() => new Date().toISOString(), { compare: 'second' })
    .optional(),
})
