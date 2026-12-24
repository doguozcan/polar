<script setup lang="ts">
import { type Data } from '@generated/data'
import { Head, useForm, usePage } from '@inertiajs/vue3'
import { computed } from 'vue'
import { urlFor } from '~/client'

const props = defineProps<{
  poll: Data.Poll
  voteResults: {
    optionId: number
    votes: number
  }[]
  totalVotes: number
  userVoteOptionId: number | null
}>()

const voteForm = useForm({
  pollId: props.poll.id,
  optionId: null as number | null,
})

const deleteForm = useForm({})

function deletePoll() {
  deleteForm.delete(urlFor('polls.destroy', { id: props.poll.id }))
}

const hasVoted = computed(() => props.userVoteOptionId !== null)

function getVotes(optionId: number) {
  return props.voteResults.find((result) => result.optionId === optionId)?.votes ?? 0
}

function getOptionPercentage(optionId: number) {
  if (props.totalVotes === 0) {
    return 0
  }

  return Math.round((getVotes(optionId) / props.totalVotes) * 100)
}

function vote() {
  if (voteForm.optionId === null) {
    return
  }

  voteForm.post(urlFor('votes.store'), { preserveScroll: true })
}

const page = usePage()
const user = computed(() => page.props.user)
</script>

<template>
  <Head :title="poll.question" />

  <UContainer>
    <div class="mb-4">
      <UButton
        icon="i-lucide-square-arrow-left"
        label="Back to Polls"
        color="neutral"
        variant="ghost"
        :to="urlFor('polls.index')"
      />
    </div>

    <div class="space-y-4">
      <UCard>
        <div class="space-y-3">
          <UBadge variant="subtle">Poll</UBadge>

          <h1 class="text-2xl font-bold tracking-tight text-highlighted">
            {{ poll.question }}
          </h1>

          <p v-if="poll.description" class="text-muted">
            {{ poll.description }}
          </p>

          <USeparator />

          <div class="flex items-center gap-2 text-sm text-muted">
            <UIcon name="i-lucide-user-round" />
            <span>{{ poll.user.fullName }}</span>
          </div>

          <UButton
            v-if="poll.user.id === user!.id"
            icon="i-lucide-trash-2"
            label="Delete"
            color="error"
            size="sm"
            :loading="deleteForm.processing"
            :disabled="deleteForm.processing"
            @click="deletePoll"
          />
        </div>
      </UCard>

      <UCard>
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="font-semibold text-highlighted">{{ hasVoted ? 'Results' : 'Options' }}</h2>

            <div class="flex gap-2 items-center">
              <p class="text-sm text-muted">
                {{ totalVotes }}
                {{ totalVotes === 1 ? 'vote' : 'votes' }}
              </p>

              <UBadge v-if="hasVoted" color="success" variant="subtle">
                <UIcon name="i-lucide-square-check" class="mr-1" />
                Voted
              </UBadge>
            </div>
          </div>

          <div class="space-y-3">
            <div v-for="(option, index) in poll.options" :key="option.id" class="space-y-2">
              <button
                v-if="!hasVoted"
                type="button"
                class="w-full space-y-2 rounded-md border p-3 text-left"
                :class="
                  voteForm.optionId === option.id
                    ? 'border-primary bg-primary/5'
                    : 'border-accented hover:bg-elevated'
                "
                :disabled="voteForm.processing"
                @click="voteForm.optionId = option.id"
              >
                <div class="flex items-center gap-3">
                  <div
                    class="flex size-8 shrink-0 items-center justify-center rounded-md bg-accented text-sm font-black text-muted"
                  >
                    {{ index + 1 }}
                  </div>

                  <span class="flex-1 font-medium text-highlighted">
                    {{ option.label }}
                  </span>

                  <span class="text-sm font-medium tabular-nums">
                    {{ getOptionPercentage(option.id) }}%
                  </span>

                  <UIcon
                    :name="
                      voteForm.optionId === option.id ? 'i-lucide-square-check' : 'i-lucide-square'
                    "
                    :class="voteForm.optionId === option.id ? 'text-primary' : 'text-muted'"
                  />
                </div>

                <UProgress size="sm" :model-value="getOptionPercentage(option.id)" />

                <p class="text-right text-xs text-muted font-black">
                  {{ getVotes(option.id) }}
                  {{ getVotes(option.id) === 1 ? 'vote' : 'votes' }}
                </p>
              </button>

              <div
                v-else
                class="space-y-2 rounded-md border border-accented p-3"
                :class="{
                  'border-primary bg-primary/5': userVoteOptionId === option.id,
                }"
              >
                <div class="flex items-center gap-3">
                  <div
                    class="flex size-8 shrink-0 items-center justify-center rounded-md bg-accented text-sm font-medium text-muted"
                  >
                    {{ index + 1 }}
                  </div>

                  <span class="flex-1 font-medium text-highlighted">
                    {{ option.label }}
                  </span>

                  <span class="text-sm font-medium tabular-nums">
                    {{ getOptionPercentage(option.id) }}%
                  </span>

                  <UIcon
                    v-if="userVoteOptionId === option.id"
                    name="i-lucide-square-check"
                    class="text-primary"
                  />
                </div>

                <UProgress size="sm" :model-value="getOptionPercentage(option.id)" />

                <p class="text-right text-xs text-muted font-black">
                  {{ getVotes(option.id) }}
                  {{ getVotes(option.id) === 1 ? 'vote' : 'votes' }}
                </p>
              </div>
            </div>
          </div>

          <template v-if="!hasVoted">
            <USeparator />

            <div class="flex justify-end">
              <UButton
                label="Vote"
                icon="i-lucide-vote"
                :disabled="voteForm.optionId === null || voteForm.processing"
                :loading="voteForm.processing"
                @click="vote"
              />
            </div>

            <p v-if="voteForm.errors.optionId" class="text-sm text-error">
              {{ voteForm.errors.optionId }}
            </p>
          </template>

          <p v-else class="text-sm text-muted">
            <UIcon name="i-lucide-info" class="mr-1 inline" />
            You have voted in this poll.
          </p>
        </div>
      </UCard>
    </div>
  </UContainer>
</template>
