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
  <Head title="Create Poll" />

  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>Create a poll!</CardTitle>
      <CardDescription>Set up a question and give people options to choose from.</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="polls.store">
        <FieldGroup>
          <FormField name="title" label="Title" type="text" :error="errors.title" required />

          <Field>
            <FieldLabel for="description">
              <p>
                Description
                <span class="text-muted-foreground font-normal">(optional)</span>
              </p>
            </FieldLabel>
            <Textarea id="description" name="description" />
            <FieldDescription v-if="errors.description" class="text-destructive">
              {{ errors.description }}
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel>Options</FieldLabel>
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
              Add option
            </Button>
          </Field>

          <Field orientation="horizontal">
            <Checkbox id="allowMultiple" v-model="allowMultiple" name="allowMultiple" />
            <FieldLabel for="allowMultiple">Allow multiple choices</FieldLabel>
          </Field>

          <Field v-if="allowMultiple">
            <FieldLabel for="maxChoices">Maximum Choices</FieldLabel>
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
            <FieldLabel for="resultsVisibility">Results Visibility</FieldLabel>
            <Select name="resultsVisibility" default-value="public">
              <SelectTrigger id="resultsVisibility" class="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public</SelectItem>
                <SelectItem value="after_vote">After vote</SelectItem>
                <SelectItem value="owner">Owner</SelectItem>
              </SelectContent>
            </Select>
            <FieldDescription v-if="errors.resultsVisibility" class="text-destructive">
              {{ errors.resultsVisibility }}
            </FieldDescription>
          </Field>

          <Field orientation="horizontal">
            <Checkbox id="neverExpires" v-model="neverExpires" />
            <FieldLabel for="neverExpires">Poll never expires</FieldLabel>
          </Field>

          <Field v-if="!neverExpires">
            <FieldLabel for="closesAt">Closes At</FieldLabel>
            <div class="flex gap-2">
              <Popover v-model:open="isCalendarOpen">
                <PopoverTrigger as-child>
                  <Button
                    id="closesAt"
                    type="button"
                    variant="outline"
                    class="flex-1 justify-between font-normal"
                  >
                    {{
                      closesAt
                        .toDate(getLocalTimeZone())
                        .toLocaleDateString('en-US', { dateStyle: 'full' })
                    }}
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
                aria-label="Closing time"
                class="w-32"
              />
            </div>
            <input type="hidden" name="closesAt" :value="closesAtIso" />
            <FieldDescription v-if="errors.closesAt" class="text-destructive">
              {{ errors.closesAt }}
            </FieldDescription>
          </Field>

          <Field>
            <Button :disabled="processing">Create</Button>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
