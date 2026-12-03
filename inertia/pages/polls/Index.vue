<script setup lang="ts">
import { type Data } from '@generated/data'
import { Link } from '@adonisjs/inertia/vue'
import { Head } from '@inertiajs/vue3'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  ListChecks,
  User,
  Users,
} from '@lucide/vue'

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

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { dateStyle: 'long' })
}

function timeLeft(poll: Data.Poll) {
  if (poll.closedAt) {
    return `Closed ${formatDate(poll.closedAt)}`
  }

  if (!poll.closesAt) {
    return 'Never expires'
  }

  const minutes = Math.floor((new Date(poll.closesAt).getTime() - Date.now()) / 60_000)

  if (minutes <= 0) {
    return `Expired ${formatDate(poll.closesAt)}`
  }

  const days = Math.floor(minutes / 1440)
  const hours = Math.floor((minutes % 1440) / 60)

  if (days > 0) {
    return `${plural(days, 'day')} ${plural(hours, 'hour')} left`
  }

  if (hours > 0) {
    return `${plural(hours, 'hour')} ${plural(minutes % 60, 'minute')} left`
  }

  return `${plural(minutes, 'minute')} left`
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

      <CardContent
        class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground [&_svg]:size-4"
      >
        <span class="flex items-center gap-1.5">
          <User />
          {{ poll.ownerName ?? 'Unknown' }}
        </span>
        <span class="flex items-center gap-1.5">
          <Users />
          {{ plural(poll.votersCount ?? 0, 'vote') }}
        </span>
        <span class="flex items-center gap-1.5">
          <Clock />
          {{ timeLeft(poll) }}
        </span>
        <span v-if="poll.allowMultiple" class="flex items-center gap-1.5">
          <ListChecks />
          Up to {{ poll.maxChoices }} choices
        </span>
        <span v-if="poll.createdAt" class="flex items-center gap-1.5">
          <CalendarDays />
          Created {{ formatDate(poll.createdAt) }}
        </span>
      </CardContent>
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
