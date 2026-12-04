import vine from '@vinejs/vine'

export const updateLocaleValidator = vine.create({
  locale: vine.enum(['en', 'tr'] as const),
})
