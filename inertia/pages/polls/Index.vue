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
import { useI18n } from '~/lib/i18n'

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

const { t, formatDate: format } = useI18n()

function pageQuery(page: number) {
  return props.filter === 'mine' ? { page, filter: 'mine' } : { page }
}

function formatDate(date: string) {
  return format(date, { dateStyle: 'long' })
}

function timeLeft(poll: Data.Poll) {
  if (poll.closedAt) {
    return t('polls.index.closedAt', { date: formatDate(poll.closedAt) })
  }

  if (!poll.closesAt) {
    return t('polls.neverExpires')
  }

  const minutes = Math.floor((new Date(poll.closesAt).getTime() - Date.now()) / 60_000)

  if (minutes <= 0) {
    return t('polls.index.expiredAt', { date: formatDate(poll.closesAt) })
  }

  const days = Math.floor(minutes / 1440)
  const hours = Math.floor((minutes % 1440) / 60)

  if (days > 0) {
    return t('polls.index.daysLeft', { days, hours })
  }

  if (hours > 0) {
    return t('polls.index.hoursLeft', { hours, minutes: minutes % 60 })
  }

  return t('polls.index.minutesLeft', { minutes })
}
</script>

<template>
  <Head :title="t('polls.index.title')" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-6 py-6">
    <div class="flex gap-2">
      <Button as-child size="sm" :variant="filter === 'all' ? 'default' : 'outline'">
        <Link route="polls.index">{{ t('polls.index.all') }}</Link>
      </Button>
      <Button as-child size="sm" :variant="filter === 'mine' ? 'default' : 'outline'">
        <Link route="polls.index" :qs="{ filter: 'mine' }">{{ t('polls.index.mine') }}</Link>
      </Button>
    </div>

    <p v-if="polls.data.length === 0" class="text-muted-foreground">
      {{ filter === 'mine' ? t('polls.index.emptyMine') : t('polls.index.emptyAll') }}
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
            {{ poll.isOpen ? t('polls.open') : t('polls.closed') }}
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent
        class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground [&_svg]:size-4"
      >
        <span class="flex items-center gap-1.5">
          <User />
          {{ poll.ownerName ?? t('polls.index.unknownOwner') }}
        </span>
        <span class="flex items-center gap-1.5">
          <Users />
          {{ t('polls.index.votes', { count: poll.votersCount ?? 0 }) }}
        </span>
        <span class="flex items-center gap-1.5">
          <Clock />
          {{ timeLeft(poll) }}
        </span>
        <span v-if="poll.allowMultiple" class="flex items-center gap-1.5">
          <ListChecks />
          {{ t('polls.index.upToChoices', { count: poll.maxChoices ?? 0 }) }}
        </span>
        <span v-if="poll.createdAt" class="flex items-center gap-1.5">
          <CalendarDays />
          {{ t('polls.index.createdAt', { date: formatDate(poll.createdAt) }) }}
        </span>
      </CardContent>
    </Card>

    <div v-if="polls.metadata.lastPage > 1" class="flex items-center justify-between">
      <Button v-if="polls.metadata.currentPage > 1" variant="outline" as-child>
        <Link route="polls.index" :qs="pageQuery(polls.metadata.currentPage - 1)">
          <ChevronLeft />
          {{ t('polls.index.previous') }}
        </Link>
      </Button>
      <Button v-else variant="outline" disabled>
        <ChevronLeft />
        {{ t('polls.index.previous') }}
      </Button>

      <span class="text-sm text-muted-foreground">
        {{
          t('polls.index.page', {
            current: polls.metadata.currentPage,
            last: polls.metadata.lastPage,
          })
        }}
      </span>

      <Button
        v-if="polls.metadata.currentPage < polls.metadata.lastPage"
        variant="outline"
        as-child
      >
        <Link route="polls.index" :qs="pageQuery(polls.metadata.currentPage + 1)">
          {{ t('polls.index.next') }}
          <ChevronRight />
        </Link>
      </Button>
      <Button v-else variant="outline" disabled>
        {{ t('polls.index.next') }}
        <ChevronRight />
      </Button>
    </div>
  </div>
</template>
