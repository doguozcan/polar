<script setup lang="ts">
import { useI18n } from '~/lib/i18n'

defineProps<{ label: string; votes?: number; percentage?: number }>()

const { t } = useI18n()
</script>

<template>
  <Label
    class="relative flex items-center gap-3 overflow-hidden rounded-md border px-4 py-2 font-normal"
  >
    <div
      v-if="percentage !== undefined"
      class="absolute inset-y-0 left-0 bg-primary/30"
      :style="{ width: `${percentage}%` }"
    />

    <span class="relative flex items-center gap-3">
      <slot />
      {{ label }}
    </span>

    <span
      v-if="percentage !== undefined"
      class="relative ml-auto text-sm text-muted-foreground tabular-nums"
    >
      {{ t('polls.show.optionVotes', { count: votes ?? 0 }) }} · {{ percentage }}%
    </span>
  </Label>
</template>
