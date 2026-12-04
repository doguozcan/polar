<script setup lang="ts">
import { useRouter } from '@adonisjs/inertia/vue'
import { Languages } from '@lucide/vue'
import { type Locale, useI18n } from '~/lib/i18n'

const { t, locale } = useI18n()
const router = useRouter()

const languages: { value: Locale; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'tr', label: 'Türkçe' },
]

function changeLocale(value: unknown) {
  if (value && value !== locale.value) {
    router.post({ route: 'locale.update' }, { locale: value as Locale }, { preserveScroll: true })
  }
}
</script>

<template>
  <Select :model-value="locale" @update:model-value="changeLocale">
    <SelectTrigger :aria-label="t('nav.language')">
      <Languages />
      <SelectValue />
    </SelectTrigger>
    <SelectContent align="end">
      <SelectItem v-for="language in languages" :key="language.value" :value="language.value">
        {{ language.label }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>
