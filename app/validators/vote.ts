import vine from '@vinejs/vine'

export const storeVoteValidator = vine.create({
  pollId: vine.number().min(1).withoutDecimals(),
  optionId: vine.number().min(1).withoutDecimals(),
})
