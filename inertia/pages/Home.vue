<script setup lang="ts">
import { Head, usePage } from '@inertiajs/vue3'
import { computed } from 'vue'
import { urlFor } from '~/client'

const page = usePage()
const user = computed(() => page.props.user)

const features = [
  {
    title: 'Create a poll',
    icon: 'i-lucide-square-plus',
    description: 'Ask a question, add some context if it needs any, and list the options.',
  },
  {
    title: 'Cast your vote',
    icon: 'i-lucide-vote',
    description: 'Pick the option you agree with. Everyone gets one vote per poll.',
  },
  {
    title: 'See the results',
    icon: 'i-lucide-chart-column',
    description: 'See how the votes are split between the options.',
  },
]
</script>

<template>
  <Head title="Home" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-12 py-12">
    <section class="flex flex-col items-center text-center gap-6">
      <h1 class="text-4xl sm:text-5xl font-bold tracking-tight text-highlighted">
        Ask a question, let people vote!
      </h1>

      <p class="max-w-xl text-lg text-muted">
        Polar is a simple place to create polls, vote on them and see what everyone thinks.
      </p>

      <div class="flex flex-wrap justify-center gap-3">
        <template v-if="user">
          <UButton
            :to="urlFor('polls.index')"
            icon="i-lucide-chart-column"
            label="Browse Polls"
            size="lg"
          />
          <UButton
            :to="urlFor('polls.create')"
            icon="i-lucide-square-plus"
            label="New Poll"
            color="neutral"
            variant="subtle"
            size="lg"
          />
        </template>

        <template v-else>
          <UButton
            :to="urlFor('registration.create')"
            icon="i-lucide-user-plus"
            label="Sign Up"
            size="lg"
          />
          <UButton
            :to="urlFor('session.create')"
            icon="i-lucide-user-key"
            label="Sign In"
            color="neutral"
            variant="subtle"
            size="lg"
          />
        </template>
      </div>
    </section>

    <USeparator />

    <section class="grid gap-4 sm:grid-cols-3">
      <UCard v-for="feature in features" :key="feature.title">
        <UIcon :name="feature.icon" class="size-5 text-primary" />

        <h2 class="mt-4 font-semibold text-highlighted">{{ feature.title }}</h2>

        <p class="mt-1 text-sm text-muted">{{ feature.description }}</p>
      </UCard>
    </section>
  </div>
</template>
