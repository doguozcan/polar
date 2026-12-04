<script setup lang="ts">
import { PartyPopper } from '@lucide/vue'
import { confettiEnabled } from '~/lib/confetti'
import { useI18n } from '~/lib/i18n'

const { t } = useI18n()
</script>

<template>
  <Button
    variant="outline"
    size="icon"
    :title="confettiEnabled ? t('nav.disableConfetti') : t('nav.enableConfetti')"
    :class="confettiEnabled ? '' : 'text-muted-foreground opacity-50'"
    @click="confettiEnabled = !confettiEnabled"
  >
    <PartyPopper />
  </Button>
</template>
