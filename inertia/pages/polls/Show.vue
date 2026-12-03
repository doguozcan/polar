<script setup lang="ts">
import { type Data } from '@generated/data'
import { Head } from '@inertiajs/vue3'
import { Clock, Eye } from '@lucide/vue'

const props = defineProps<{ poll: Data.Poll }>()

const visibilityLabels = {
  public: 'Public results',
  after_vote: 'Results after voting',
  owner: 'Results for owner only',
}

function formatDate(date: string) {
  return new Date(date).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    hour12: false,
  })
}
</script>

<template>
  <Head :title="props.poll.title" />

  <div class="w-full max-w-3xl mx-auto flex flex-col gap-6 py-6">
    <Card>
      <CardHeader>
        <CardTitle class="text-2xl">{{ poll.title }}</CardTitle>
        <CardDescription v-if="poll.description" class="whitespace-pre-line">
          {{ poll.description }}
        </CardDescription>
        <CardAction>
          <Badge :variant="poll.isOpen ? 'default' : 'secondary'">
            {{ poll.isOpen ? 'Open' : 'Closed' }}
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent class="flex flex-col gap-2">
        <p v-if="poll.allowMultiple" class="text-sm text-muted-foreground">
          Choose up to {{ poll.maxChoices }} options.
        </p>

        <ol class="flex flex-col gap-2">
          <li v-for="option in poll.options" :key="option.id" class="rounded-md border px-4 py-2">
            {{ option.label }}
          </li>
        </ol>

        <Separator class="my-4" />

        <div class="flex flex-wrap gap-2">
          <Badge variant="outline">
            <Eye />
            {{ visibilityLabels[poll.resultsVisibility as keyof typeof visibilityLabels] }}
          </Badge>
          <Badge variant="outline">
            <Clock />
            <template v-if="poll.closedAt">Closed {{ formatDate(poll.closedAt) }}</template>
            <template v-else-if="poll.closesAt">Closes {{ formatDate(poll.closesAt) }}</template>
            <template v-else>Never expires</template>
          </Badge>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
