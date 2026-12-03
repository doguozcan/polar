<script setup lang="ts">
import { type Data } from '@generated/data'
import { Form } from '@adonisjs/inertia/vue'
import { Head } from '@inertiajs/vue3'
import { Check, Clock, Eye, Lock, Share2, Trash2 } from '@lucide/vue'
import { useClipboard } from '@vueuse/core'
import { watch } from 'vue'
import { toast } from 'vue-sonner'
import { celebrate } from '~/lib/confetti'

const props = defineProps<{
  poll: Data.Poll
  votedOptionIds: number[] | null
  canClose: boolean
  canDelete: boolean
  results: { voters: number; totalVotes: number; votes: Record<number, number> } | null
}>()

watch(
  () => props.votedOptionIds,
  (votedOptionIds, previous) => {
    if (votedOptionIds && !previous) {
      celebrate()
    }
  }
)

const { copy, copied } = useClipboard({ legacy: true })

async function sharePoll() {
  await copy(`${window.location.origin}${window.location.pathname}`)

  toast.success('The poll link has been copied!')
}

function votes(optionId: number) {
  return props.results?.votes[optionId] ?? 0
}

function percentage(optionId: number) {
  if (!props.results) {
    return undefined
  }

  return props.results.totalVotes
    ? Math.round((votes(optionId) / props.results.totalVotes) * 100)
    : 0
}

const visibilityLabels = {
  public: 'Results are public.',
  after_vote: 'Result will be revealed after voting.',
  owner: 'Results are available only to the poll owner.',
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

        <Form
          v-if="poll.isOpen && !votedOptionIds"
          v-slot="{ processing, errors }"
          route="votes.store"
          :params="{ id: poll.publicId }"
          class="flex flex-col gap-2"
        >
          <template v-if="poll.allowMultiple">
            <PollOptionRow
              v-for="option in poll.options"
              :key="option.id"
              :label="option.label"
              :votes="votes(option.id)"
              :percentage="percentage(option.id)"
            >
              <Checkbox name="choices[]" :value="option.id" />
            </PollOptionRow>
          </template>

          <RadioGroup v-else name="choices[]" class="gap-2">
            <PollOptionRow
              v-for="option in poll.options"
              :key="option.id"
              :label="option.label"
              :votes="votes(option.id)"
              :percentage="percentage(option.id)"
            >
              <RadioGroupItem :value="option.id" />
            </PollOptionRow>
          </RadioGroup>

          <p v-if="errors.choices ?? errors['choices.0']" class="text-sm text-destructive">
            {{ errors.choices ?? errors['choices.0'] }}
          </p>

          <Button :disabled="processing">Vote</Button>
        </Form>

        <template v-else>
          <PollOptionRow
            v-for="option in poll.options"
            :key="option.id"
            :label="option.label"
            :votes="votes(option.id)"
            :percentage="percentage(option.id)"
          >
            <Check v-if="votedOptionIds?.includes(option.id)" class="size-4" />
          </PollOptionRow>

          <p v-if="votedOptionIds" class="text-sm text-muted-foreground">You voted on this poll.</p>
        </template>

        <p v-if="results" class="text-sm text-muted-foreground">
          {{ results.voters }} {{ results.voters === 1 ? 'person' : 'people' }} voted.
        </p>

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

          <div class="ml-auto flex gap-2">
            <Button variant="outline" size="sm" @click="sharePoll">
              <Check v-if="copied" />
              <Share2 v-else />
              Share poll
            </Button>

            <AlertDialog v-if="canClose">
              <AlertDialogTrigger as-child>
                <Button variant="destructive" size="sm">
                  <Lock />
                  Close poll
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Close this poll?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Nobody will be able to vote anymore. This cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <Form v-slot="{ processing }" route="polls.close" :params="{ id: poll.publicId }">
                    <Button variant="destructive" :disabled="processing" class="w-full">
                      Close poll
                    </Button>
                  </Form>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <AlertDialog v-if="canDelete">
              <AlertDialogTrigger as-child>
                <Button variant="outline" size="sm">
                  <Trash2 />
                  Delete poll
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete this poll?</AlertDialogTitle>
                  <AlertDialogDescription>
                    The poll, its options and all of its votes will be permanently deleted. This
                    cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <Form
                    v-slot="{ processing }"
                    route="polls.destroy"
                    :params="{ id: poll.publicId }"
                  >
                    <Button variant="destructive" :disabled="processing" class="w-full">
                      Delete poll
                    </Button>
                  </Form>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
