<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <UFooter class="border-t border-default">
    <template #left>
      <p class="text-sm text-muted">© {{ year }} Polar</p>
    </template>

    <template #right>
      <UButton
        to="https://github.com/doguozcan/polar"
        target="_blank"
        icon="simple-icons:github"
        variant="ghost"
        color="neutral"
        size="sm"
      >
        View the source code
      </UButton>
    </template>
  </UFooter>
</template>
