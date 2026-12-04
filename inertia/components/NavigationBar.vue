<script setup lang="ts">
import { usePage } from '@inertiajs/vue3'
import { ListChecks, ListPlus, LogOut, UserKey, UserPlus } from '@lucide/vue'
import { computed } from 'vue'
import { useI18n } from '~/lib/i18n'

const page = usePage()
const user = computed(() => page.props.user)
const { t } = useI18n()
</script>

<template>
  <nav class="sticky top-0 z-50 flex p-4 border-b bg-background">
    <div class="flex gap-2">
      <NavigationBarButton route="home">🐻‍❄️ Polar</NavigationBarButton>

      <Separator v-if="user" orientation="vertical" />

      <NavigationBarButton v-if="user" route="polls.index">
        <ListChecks />
        {{ t('nav.polls') }}
      </NavigationBarButton>

      <NavigationBarButton v-if="user" route="polls.create">
        <ListPlus />
        {{ t('nav.createPoll') }}
      </NavigationBarButton>
    </div>

    <div class="flex flex-1 justify-end space-x-2">
      <ConfettiToggle v-if="user" />
      <LocaleSelect />
      <ThemeToggle />

      <NavigationBarButton v-if="user" route="session.destroy">
        <LogOut />
        {{ t('nav.signOut') }}
      </NavigationBarButton>

      <template v-else>
        <NavigationBarButton route="session.create">
          <UserKey />
          {{ t('nav.signIn') }}
        </NavigationBarButton>

        <NavigationBarButton route="registration.create">
          <UserPlus />
          {{ t('nav.signUp') }}
        </NavigationBarButton>
      </template>
    </div>
  </nav>
</template>
