<script setup lang="ts">
import { type Data } from '@generated/data'
import { Link } from '@adonisjs/inertia/vue'
import { Head } from '@inertiajs/vue3'
import { ChevronLeft, ChevronRight } from '@lucide/vue'

const props = defineProps<{
  polls: {
    data: Data.Poll[]
    metadata: {
      currentPage: number
      lastPage: number
    }
  }
  filter: 'all' | 'mine'
}>()

function pageQuery(page: number) {
  return props.filter === 'mine' ? { page, filter: 'mine' } : { page }
}
</script>

<template>
  <Head title="Polls" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-6 py-6">
    <div class="flex gap-2">
      <Button as-child size="sm" :variant="filter === 'all' ? 'default' : 'outline'">
        <Link route="polls.index">All polls</Link>
      </Button>
      <Button as-child size="sm" :variant="filter === 'mine' ? 'default' : 'outline'">
        <Link route="polls.index" :qs="{ filter: 'mine' }">My polls</Link>
      </Button>
    </div>

    <p v-if="polls.data.length === 0" class="text-muted-foreground">
      {{ filter === 'mine' ? "You haven't created any polls yet." : 'No polls yet.' }}
    </p>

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
        <Link route="polls.index" :qs="pageQuery(polls.metadata.currentPage - 1)">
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
        <Link route="polls.index" :qs="pageQuery(polls.metadata.currentPage + 1)">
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
