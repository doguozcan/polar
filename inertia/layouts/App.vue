<script setup lang="ts">
import { useFlashToast } from '~/composables/useFlashToast'

useFlashToast()
</script>

<template>
  <div class="flex flex-col min-h-svh">
    <Header />

    <UMain class="flex flex-1 min-h-0 p-4 bg-default">
      <slot />
    </UMain>

    <Footer />
  </div>
</template>
