<script setup lang="ts">
import { Head, useForm } from '@inertiajs/vue3'
import { computed } from 'vue'
import { urlFor } from '~/client'
import {
  MAXIMUM_OPTION_COUNT,
  MAXIMUM_OPTION_LENGTH,
  MINIMUM_OPTION_COUNT,
} from '#shared/constants/options'
import { MAXIMUM_DESCRIPTION_LENGTH, MAXIMUM_QUESTION_LENGTH } from '#shared/constants/polls'

const form = useForm({
  question: '',
  description: '',
  options: Array.from({ length: MINIMUM_OPTION_COUNT }, () => ''),
})

const hasEmptyOption = computed(() => form.options.some((option) => !option?.trim()))
const canAddOption = computed(() => form.options.length < MAXIMUM_OPTION_COUNT)
const canRemoveOption = computed(() => form.options.length > MINIMUM_OPTION_COUNT)

function addOption() {
  if (!canAddOption.value) {
    return
  }

  form.options.push('')
}

function removeOption(index: number) {
  if (!canRemoveOption.value) {
    return
  }

  form.clearErrors('options', ...form.options.map((_, i) => `options.${i}` as const))
  form.options.splice(index, 1)
}

function submit() {
  form.post(urlFor('polls.store'))
}
</script>

<template>
  <Head title="Create Poll" />

  <UContainer>
    <div class="mb-4">
      <h1 class="text-2xl font-bold tracking-tight text-highlighted">Create Poll</h1>
      <p class="text-muted">Ask a question and add options for users to vote on.</p>
    </div>

    <UCard>
      <form class="space-y-6" @submit.prevent="submit">
        <UFormField
          label="Question"
          description="What would you like to ask?"
          :error="form.errors.question"
          :disabled="form.processing"
          required
        >
          <UInput
            v-model="form.question"
            placeholder="e.g. What's your favorite programming language?"
            class="w-full"
            :maxlength="MAXIMUM_QUESTION_LENGTH"
          />
        </UFormField>

        <UFormField
          label="Description"
          description="Add additional context."
          :error="form.errors.description"
          :disabled="form.processing"
          hint="Optional"
        >
          <UTextarea
            v-model="form.description"
            placeholder="Add more details..."
            :rows="3"
            class="w-full"
            :maxlength="MAXIMUM_DESCRIPTION_LENGTH"
          />
        </UFormField>

        <USeparator />

        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <UFormField label="Options" description="Add options for users to choose from." />

            <UButton
              icon="i-lucide-square-plus"
              label="Add Option"
              color="neutral"
              variant="soft"
              size="sm"
              :disabled="form.processing || !canAddOption"
              @click="addOption"
            />
          </div>

          <div v-for="(_, index) in form.options" :key="index" class="flex items-start gap-1">
            <UFormField :error="form.errors[`options.${index}`]" class="flex-1">
              <UInput
                v-model="form.options[index]"
                :placeholder="`Option ${index + 1}`"
                class="w-full"
                :disabled="form.processing"
                :maxlength="MAXIMUM_OPTION_LENGTH"
              />
            </UFormField>

            <UButton
              icon="i-lucide-trash"
              color="error"
              variant="ghost"
              size="sm"
              :disabled="form.processing || !canRemoveOption"
              @click="removeOption(index)"
            />
          </div>

          <p v-if="form.errors.options" class="text-sm text-error">
            {{ form.errors.options }}
          </p>
        </div>

        <USeparator />

        <div class="flex justify-end gap-2">
          <UButton
            color="neutral"
            variant="ghost"
            label="Cancel"
            :to="urlFor('polls.index')"
            :disabled="form.processing"
          />
          <UButton
            type="submit"
            icon="i-lucide-square-plus"
            label="Create Poll"
            :loading="form.processing"
            :disabled="form.processing || hasEmptyOption"
          />
        </div>
      </form>
    </UCard>
  </UContainer>
</template>
