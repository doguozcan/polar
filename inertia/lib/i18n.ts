import { usePage } from '@inertiajs/vue3'
import { IntlMessageFormat } from 'intl-messageformat'
import { computed } from 'vue'

export const locales = ['en', 'tr'] as const
export type Locale = (typeof locales)[number]

const formatters = new Map<string, IntlMessageFormat>()

export function useI18n() {
  const page = usePage()
  const locale = computed(() => page.props.locale as Locale)

  function t(key: string, values?: Record<string, string | number>) {
    const identifier = `ui.${key}`
    const message = page.props.translations[identifier]

    if (!message) {
      return identifier
    }

    const cacheKey = `${locale.value}:${identifier}`
    let formatter = formatters.get(cacheKey)

    if (!formatter) {
      formatter = new IntlMessageFormat(message, locale.value)
      formatters.set(cacheKey, formatter)
    }

    return formatter.format(values) as string
  }

  function formatDate(date: string | Date, options: Intl.DateTimeFormatOptions) {
    return new Date(date).toLocaleString(locale.value, options)
  }

  return { t, locale, formatDate }
}
