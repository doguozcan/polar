<script setup lang="ts">
import { PartyPopper } from '@lucide/vue'
import { confettiEnabled } from '~/lib/confetti'
</script>

<template>
  <Button
    variant="outline"
    size="icon"
    :title="confettiEnabled ? 'Disable confetti' : 'Enable confetti'"
    :class="confettiEnabled ? '' : 'text-muted-foreground opacity-50'"
    @click="confettiEnabled = !confettiEnabled"
  >
    <PartyPopper />
  </Button>
</template>
