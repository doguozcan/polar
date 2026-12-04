<script setup lang="ts">
import { Form } from '@adonisjs/inertia/vue'
import {
  type DateValue,
  getLocalTimeZone,
  now,
  parseTime,
  toCalendarDateTime,
  toTime,
  today,
} from '@internationalized/date'
import { ChevronDownIcon, Grip } from '@lucide/vue'
import { useSortable } from '@vueuse/integrations/useSortable'
import { type Ref, computed, ref, useTemplateRef } from 'vue'
import { Head } from '@inertiajs/vue3'
import { useI18n } from '~/lib/i18n'

const { t, formatDate } = useI18n()

const MAX_OPTIONS = 100

let nextOptionId = 0
const createOption = () => ({ id: nextOptionId++, label: '' })

const options = ref([createOption(), createOption()])
const allowMultiple = ref(false)

const optionsList = useTemplateRef<HTMLElement>('optionsList')
useSortable(optionsList, options, {
  handle: '[data-drag-handle]',
  animation: 150,
})

function addOption() {
  if (options.value.length < MAX_OPTIONS) {
    options.value.push(createOption())
  }
}

const neverExpires = ref(true)
const isCalendarOpen = ref(false)
const closesAt = ref(today(getLocalTimeZone()).add({ weeks: 1 })) as Ref<DateValue>
const closesAtTime = ref(toTime(now(getLocalTimeZone())).toString().slice(0, 8))

const closesAtIso = computed(() =>
  toCalendarDateTime(closesAt.value, parseTime(closesAtTime.value || '00:00'))
    .toDate(getLocalTimeZone())
    .toISOString()
)
</script>

<template>
  <Head :title="t('polls.create.title')" />

  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>{{ t('polls.create.heading') }}</CardTitle>
      <CardDescription>{{ t('polls.create.description') }}</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="polls.store">
        <FieldGroup>
          <FormField
            name="title"
            :label="t('polls.create.titleLabel')"
            type="text"
            :error="errors.title"
            required
          />

          <Field>
            <FieldLabel for="description">
              <p>
                {{ t('polls.create.descriptionLabel') }}
                <span class="text-muted-foreground font-normal">
                  {{ t('polls.create.optional') }}
                </span>
              </p>
            </FieldLabel>
            <Textarea id="description" name="description" />
            <FieldDescription v-if="errors.description" class="text-destructive">
              {{ errors.description }}
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel>{{ t('polls.create.options') }}</FieldLabel>
            <div ref="optionsList" class="flex flex-col gap-2">
              <div v-for="option in options" :key="option.id" class="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  class="cursor-grab active:cursor-grabbing"
                  data-drag-handle
                >
                  <Grip />
                </Button>
                <Input v-model="option.label" name="options[]" type="text" required />
              </div>
            </div>
            <FieldDescription v-if="errors.options" class="text-destructive">
              {{ errors.options }}
            </FieldDescription>
            <Button
              type="button"
              variant="outline"
              :disabled="options.length == MAX_OPTIONS"
              @click="addOption"
            >
              {{ t('polls.create.addOption') }}
            </Button>
          </Field>

          <Field orientation="horizontal">
            <Checkbox id="allowMultiple" v-model="allowMultiple" name="allowMultiple" />
            <FieldLabel for="allowMultiple">{{ t('polls.create.allowMultiple') }}</FieldLabel>
          </Field>

          <Field v-if="allowMultiple">
            <FieldLabel for="maxChoices">{{ t('polls.create.maxChoices') }}</FieldLabel>
            <NumberField
              id="maxChoices"
              name="maxChoices"
              :default-value="2"
              :min="2"
              :max="options.length"
              required
            >
              <NumberFieldContent>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldContent>
            </NumberField>
            <FieldDescription v-if="errors.maxChoices" class="text-destructive">
              {{ errors.maxChoices }}
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel for="resultsVisibility">
              {{ t('polls.create.resultsVisibility') }}
            </FieldLabel>
            <Select name="resultsVisibility" default-value="public">
              <SelectTrigger id="resultsVisibility" class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">{{ t('polls.create.visibility.public') }}</SelectItem>
                <SelectItem value="after_vote">
                  {{ t('polls.create.visibility.after_vote') }}
                </SelectItem>
                <SelectItem value="owner">{{ t('polls.create.visibility.owner') }}</SelectItem>
              </SelectContent>
            </Select>
            <FieldDescription v-if="errors.resultsVisibility" class="text-destructive">
              {{ errors.resultsVisibility }}
            </FieldDescription>
          </Field>

          <Field orientation="horizontal">
            <Checkbox id="neverExpires" v-model="neverExpires" />
            <FieldLabel for="neverExpires">{{ t('polls.create.neverExpires') }}</FieldLabel>
          </Field>

          <Field v-if="!neverExpires">
            <FieldLabel for="closesAt">{{ t('polls.create.closesAt') }}</FieldLabel>
            <div class="flex gap-2">
              <Popover v-model:open="isCalendarOpen">
                <PopoverTrigger as-child>
                  <Button
                    id="closesAt"
                    type="button"
                    variant="outline"
                    class="flex-1 justify-between font-normal"
                  >
                    {{ formatDate(closesAt.toDate(getLocalTimeZone()), { dateStyle: 'full' }) }}
                    <ChevronDownIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent class="w-auto overflow-hidden p-0" align="start">
                  <Calendar
                    v-model="closesAt"
                    :min-value="today(getLocalTimeZone())"
                    prevent-deselect
                    @update:model-value="isCalendarOpen = false"
                  />
                </PopoverContent>
              </Popover>
              <Input
                v-model="closesAtTime"
                type="time"
                step="1"
                :aria-label="t('polls.create.closingTime')"
                class="w-32"
              />
            </div>
            <input type="hidden" name="closesAt" :value="closesAtIso" />
            <FieldDescription v-if="errors.closesAt" class="text-destructive">
              {{ errors.closesAt }}
            </FieldDescription>
          </Field>

          <Field>
            <Button :disabled="processing">{{ t('polls.create.submit') }}</Button>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
