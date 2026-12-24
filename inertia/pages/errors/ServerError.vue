<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { urlFor } from '~/client'

function reload() {
  window.location.reload()
}
</script>

<template>
  <Head title="Server Error" />

  <UError
    as="div"
    class="flex-1 min-h-0"
    icon="i-lucide-server-crash"
    :error="{
      status: 500,
      statusText: 'Something went wrong',
      message: 'An unexpected error occurred on our side. Please try again in a moment.',
    }"
  >
    <template #links>
      <UButton
        size="lg"
        icon="i-lucide-rotate-cw"
        variant="outline"
        color="neutral"
        label="Try again"
        @click="reload"
      />

      <UButton size="lg" :to="urlFor('home')" icon="i-lucide-house" label="Go to home page" />
    </template>
  </UError>
</template>
