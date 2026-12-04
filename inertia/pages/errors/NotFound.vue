<script setup lang="ts">
import { useI18n } from '~/lib/i18n'

const { t } = useI18n()
</script>

<template>
  <p class="text-6xl font-bold tracking-tight">404</p>

  <h1 class="text-xl font-semibold">{{ t('errors.notFound.title') }}</h1>

  <p class="max-w-md text-muted-foreground">
    {{ t('errors.notFound.description') }}
  </p>
</template>
