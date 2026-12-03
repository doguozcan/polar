<script setup lang="ts">
defineProps<{ label: string; votes?: number; percentage?: number }>()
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
      {{ votes }} {{ votes === 1 ? 'vote' : 'votes' }} · {{ percentage }}%
    </span>
  </Label>
</template>
