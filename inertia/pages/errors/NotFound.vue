<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { urlFor } from '~/client'
</script>

<template>
  <Head title="Not Found" />

  <UError
    as="div"
    class="flex-1 min-h-0"
    icon="i-lucide-file-x"
    :error="{
      status: 404,
      statusText: 'Not found',
      message: 'The page you are looking for does not exist or has been moved.',
    }"
    :clear="{ to: urlFor('home'), icon: 'i-lucide-house', label: 'Go to home page' }"
  />
</template>
