<script setup lang="ts">
import { type Data } from '@generated/data'
import { Head, router } from '@inertiajs/vue3'
import { urlFor } from '~/client'

defineProps<{
  polls: {
    data: Data.Poll[]
    metadata: {
      total: number
      perPage: number
      currentPage: number
    }
  }
}>()

function updatePage(page: number) {
  router.get(urlFor('polls.index'), { page }, { preserveScroll: true, preserveState: true })
}
</script>

<template>
  <Head title="Polls" />

  <UContainer class="flex flex-col">
    <div class="flex justify-between mb-4">
      <h1 class="text-2xl font-bold tracking-tight text-highlighted">Polls</h1>
      <UButton icon="i-lucide-square-plus" label="New Poll" :to="urlFor('polls.create')" />
    </div>

    <div v-if="polls.data.length !== 0" class="grid gap-2 sm:grid-cols-2 auto-rows-fr">
      <UPageCard
        v-for="poll in polls.data"
        :key="poll.id"
        variant="subtle"
        spotlight
        spotlight-color="secondary"
        :title="poll.question"
        :description="poll.description ?? undefined"
        :to="urlFor('polls.show', { id: poll.id })"
        :ui="{
          description: 'line-clamp-2',
        }"
      >
        <template #footer>
          <div class="flex items-center gap-1 text-primary">
            <UIcon name="i-lucide-user-round" />
            <span>{{ poll.user.fullName }}</span>
          </div>
        </template>
      </UPageCard>
    </div>

    <UEmpty
      v-else
      icon="i-lucide-brush-cleaning"
      title="No polls yet"
      description="Create the first poll."
      class="m-auto w-full h-full"
    />

    <UPagination
      v-if="polls.metadata.total > 0"
      class="sticky bottom-0 z-10 -mb-4 mt-auto flex justify-center bg-default/80 py-4 backdrop-blur-sm"
      :total="polls.metadata.total"
      :items-per-page="polls.metadata.perPage"
      :page="polls.metadata.currentPage"
      @update:page="updatePage"
    />
  </UContainer>
</template>
