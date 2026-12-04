<script setup lang="ts">
import { useI18n } from '~/lib/i18n'

const { t } = useI18n()
</script>

<template>
  <p class="text-6xl font-bold tracking-tight">500</p>

  <h1 class="text-xl font-semibold">{{ t('errors.serverError.title') }}</h1>

  <p class="max-w-md text-muted-foreground">
    {{ t('errors.serverError.description') }}
  </p>
</template>
