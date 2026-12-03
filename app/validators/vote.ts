import vine, { SimpleMessagesProvider } from '@vinejs/vine'

type VoteMetaData = { optionIds: number[]; maxChoices: number }

const belongsToPoll = vine.createRule((value, _, field) => {
  if (!(field.meta as VoteMetaData).optionIds.includes(Number(value))) {
    field.report(
      'The selected option does not belong to this poll.',
      'choices.belongsToPoll',
      field
    )
  }
})

const notMoreThanMaxChoices = vine.createRule((value, _, field) => {
  const { maxChoices } = field.meta as VoteMetaData

  if ((value as unknown[]).length > maxChoices) {
    field.report('You can choose up to {{ max }} options.', 'choices.maxChoices', field, {
      max: maxChoices,
    })
  }
})

export const voteValidator = vine.withMetaData<VoteMetaData>().create({
  choices: vine
    .array(vine.number().withoutDecimals().use(belongsToPoll()))
    .minLength(1)
    .distinct()
    .use(notMoreThanMaxChoices()),
})

voteValidator.messagesProvider = new SimpleMessagesProvider({
  'choices.required': 'Please choose an option.',
  'choices.*.required': 'Please choose an option.',
})
