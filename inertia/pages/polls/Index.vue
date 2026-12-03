<script setup lang="ts">
import { type Data } from '@generated/data'
import { Link } from '@adonisjs/inertia/vue'
import { Head } from '@inertiajs/vue3'
import { ChevronLeft, ChevronRight } from '@lucide/vue'

defineProps<{
  polls: {
    data: Data.Poll[]
    metadata: {
      currentPage: number
      lastPage: number
    }
  }
}>()
</script>

<template>
  <Head title="Polls" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-6 py-6">
    <p v-if="polls.data.length === 0" class="text-muted-foreground">No polls yet.</p>

    <Card v-for="poll in polls.data" :key="poll.publicId">
      <CardHeader>
        <CardTitle>
          <Link route="polls.show" :params="{ id: poll.publicId }" class="hover:underline">
            {{ poll.title }}
          </Link>
        </CardTitle>
        <CardDescription v-if="poll.description">{{ poll.description }}</CardDescription>
        <CardAction>
          <Badge :variant="poll.isOpen ? 'default' : 'secondary'">
            {{ poll.isOpen ? 'Open' : 'Closed' }}
          </Badge>
        </CardAction>
      </CardHeader>
    </Card>

    <div v-if="polls.metadata.lastPage > 1" class="flex items-center justify-between">
      <Button v-if="polls.metadata.currentPage > 1" variant="outline" as-child>
        <Link route="polls.index" :qs="{ page: polls.metadata.currentPage - 1 }">
          <ChevronLeft />
          Previous
        </Link>
      </Button>
      <Button v-else variant="outline" disabled>
        <ChevronLeft />
        Previous
      </Button>

      <span class="text-sm text-muted-foreground">
        Page {{ polls.metadata.currentPage }} of {{ polls.metadata.lastPage }}
      </span>

      <Button
        v-if="polls.metadata.currentPage < polls.metadata.lastPage"
        variant="outline"
        as-child
      >
        <Link route="polls.index" :qs="{ page: polls.metadata.currentPage + 1 }">
          Next
          <ChevronRight />
        </Link>
      </Button>
      <Button v-else variant="outline" disabled>
        Next
        <ChevronRight />
      </Button>
    </div>
  </div>
</template>
