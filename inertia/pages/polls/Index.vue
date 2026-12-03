<script setup lang="ts">
import { type Data } from '@generated/data'
import { Head } from '@inertiajs/vue3'

defineProps<{ polls: Data.Poll[] }>()
</script>

<template>
  <Head title="Polls" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-6 py-6">
    <p v-if="polls.length === 0" class="text-muted-foreground">No polls yet.</p>

    <Card v-for="poll in polls" :key="poll.publicId">
      <CardHeader>
        <CardTitle>{{ poll.title }}</CardTitle>
        <CardDescription v-if="poll.description">{{ poll.description }}</CardDescription>
        <CardAction>
          <Badge :variant="poll.isOpen ? 'default' : 'secondary'">
            {{ poll.isOpen ? 'Open' : 'Closed' }}
          </Badge>
        </CardAction>
      </CardHeader>
    </Card>
  </div>
</template>
