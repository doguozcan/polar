<script setup lang="ts">
import { Form } from '@adonisjs/inertia/vue'
import { ref } from 'vue'

const optionsCount = ref(2)
const allowMultiple = ref(false)
</script>

<template>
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
            <Input
              v-for="index in optionsCount"
              :key="index"
              name="options[]"
              type="text"
              required
            />
            <FieldDescription v-if="errors.options" class="text-destructive">
              {{ errors.options }}
            </FieldDescription>
            <Button type="button" variant="outline" @click="optionsCount++">Add option</Button>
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
              :max="optionsCount"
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

          <FormField name="closesAt" label="Closes At" type="date" :error="errors.closesAt" />

          <Field>
            <Button :disabled="processing">Create</Button>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
