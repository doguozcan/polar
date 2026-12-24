<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { usePage } from '@inertiajs/vue3'
import { computed } from 'vue'
import { client, urlFor } from '~/client'

const page = usePage()
const user = computed(() => page.props.user)

const items = computed<NavigationMenuItem[]>(() => {
  if (!user.value) {
    return []
  }

  return [
    {
      label: 'Polls',
      icon: 'i-lucide-chart-column',
      to: urlFor('polls.index'),
      active: client.current('polls.index'),
    },
  ]
})
</script>

<template>
  <UHeader :to="urlFor('home')" title="Polar">
    <UNavigationMenu :items="items" />

    <template #right>
      <UColorModeButton />

      <UButton
        v-if="user"
        :to="urlFor('session.destroy')"
        method="post"
        icon="i-lucide-log-out"
        label="Sign Out"
        color="neutral"
        variant="ghost"
        class="hidden lg:inline-flex"
      />

      <template v-else>
        <UButton
          :to="urlFor('session.create')"
          icon="i-lucide-user-key"
          label="Sign In"
          color="neutral"
          variant="ghost"
          class="hidden lg:inline-flex"
        />

        <UButton
          :to="urlFor('registration.create')"
          icon="i-lucide-user-plus"
          label="Sign Up"
          class="hidden lg:inline-flex"
        />
      </template>
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />

      <USeparator v-if="items.length" class="my-4" />

      <div class="flex flex-col gap-2">
        <UButton
          v-if="user"
          :to="urlFor('session.destroy')"
          method="post"
          icon="i-lucide-log-out"
          label="Sign Out"
          color="neutral"
          variant="subtle"
          block
        />

        <template v-else>
          <UButton
            :to="urlFor('session.create')"
            icon="i-lucide-user-key"
            label="Sign In"
            color="neutral"
            variant="subtle"
            block
          />

          <UButton
            :to="urlFor('registration.create')"
            icon="i-lucide-user-plus"
            label="Sign Up"
            block
          />
        </template>
      </div>
    </template>
  </UHeader>
</template>
