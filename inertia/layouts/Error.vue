<script setup lang="ts">
import { computed } from 'vue'
import { usePage } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import { useColorMode } from '@vueuse/core'
import { useI18n } from '~/lib/i18n'

useColorMode()

const { t } = useI18n()

const page = usePage()
const isServerError = computed(() => page.component === 'errors/ServerError')

function reload() {
  window.location.reload()
}
</script>

<template>
  <main class="flex min-h-svh flex-col items-center justify-center gap-2 text-center">
    <slot />

    <div class="flex gap-2">
      <Button v-if="isServerError" variant="outline" @click="reload">
        {{ t('errors.tryAgain') }}
      </Button>

      <Button as-child>
        <Link route="home">{{ t('errors.goHome') }}</Link>
      </Button>
    </div>
  </main>
</template>
