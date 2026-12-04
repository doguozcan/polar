<script setup lang="ts">
import { type Data } from '@generated/data'
import { Form } from '@adonisjs/inertia/vue'
import { Head } from '@inertiajs/vue3'
import { Check, Clock, Eye, Lock, Share2, Trash2 } from '@lucide/vue'
import { useClipboard } from '@vueuse/core'
import { watch } from 'vue'
import { toast } from 'vue-sonner'
import { celebrate } from '~/lib/confetti'
import { useI18n } from '~/lib/i18n'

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

const { t, formatDate: format } = useI18n()

const { copy, copied } = useClipboard({ legacy: true })

async function sharePoll() {
  await copy(`${window.location.origin}${window.location.pathname}`)

  toast.success(t('polls.show.linkCopied'))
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

function formatDate(date: string) {
  return format(date, { dateStyle: 'medium', timeStyle: 'short', hour12: false })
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
            {{ poll.isOpen ? t('polls.open') : t('polls.closed') }}
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent class="flex flex-col gap-2">
        <p v-if="poll.allowMultiple" class="text-sm text-muted-foreground">
          {{ t('polls.show.chooseUpTo', { count: poll.maxChoices ?? 0 }) }}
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

          <Button :disabled="processing">{{ t('polls.show.vote') }}</Button>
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

          <p v-if="votedOptionIds" class="text-sm text-muted-foreground">
            {{ t('polls.show.voted') }}
          </p>
        </template>

        <p v-if="results" class="text-sm text-muted-foreground">
          {{ t('polls.show.votersCount', { count: results.voters }) }}
        </p>

        <Separator class="my-4" />

        <div class="flex flex-wrap gap-2">
          <Badge variant="outline">
            <Eye />
            {{ t(`polls.show.visibility.${poll.resultsVisibility}`) }}
          </Badge>
          <Badge variant="outline">
            <Clock />
            <template v-if="poll.closedAt">
              {{ t('polls.show.closedAt', { date: formatDate(poll.closedAt) }) }}
            </template>
            <template v-else-if="poll.closesAt">
              {{ t('polls.show.closesAt', { date: formatDate(poll.closesAt) }) }}
            </template>
            <template v-else>{{ t('polls.neverExpires') }}</template>
          </Badge>

          <div class="ml-auto flex gap-2">
            <Button variant="outline" size="sm" @click="sharePoll">
              <Check v-if="copied" />
              <Share2 v-else />
              {{ t('polls.show.share') }}
            </Button>

            <AlertDialog v-if="canClose">
              <AlertDialogTrigger as-child>
                <Button variant="destructive" size="sm">
                  <Lock />
                  {{ t('polls.show.close.button') }}
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{{ t('polls.show.close.title') }}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {{ t('polls.show.close.description') }}
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel>{{ t('polls.show.cancel') }}</AlertDialogCancel>
                  <Form v-slot="{ processing }" route="polls.close" :params="{ id: poll.publicId }">
                    <Button variant="destructive" :disabled="processing" class="w-full">
                      {{ t('polls.show.close.button') }}
                    </Button>
                  </Form>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <AlertDialog v-if="canDelete">
              <AlertDialogTrigger as-child>
                <Button variant="outline" size="sm">
                  <Trash2 />
                  {{ t('polls.show.delete.button') }}
                </Button>
              </AlertDialogTrigger>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{{ t('polls.show.delete.title') }}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {{ t('polls.show.delete.description') }}
                  </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                  <AlertDialogCancel>{{ t('polls.show.cancel') }}</AlertDialogCancel>
                  <Form
                    v-slot="{ processing }"
                    route="polls.destroy"
                    :params="{ id: poll.publicId }"
                  >
                    <Button variant="destructive" :disabled="processing" class="w-full">
                      {{ t('polls.show.delete.button') }}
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
