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

          <FormField
            name="description"
            label="Description"
            type="text"
            :error="errors.description"
          />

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

          <FormField
            v-if="allowMultiple"
            name="maxChoices"
            label="Maximum Choices"
            type="number"
            :error="errors.maxChoices"
            required
          />

          <Field>
            <FieldLabel for="resultsVisibility">Results Visibility</FieldLabel>
            <select id="resultsVisibility" name="resultsVisibility">
              <option value="public">Public</option>
              <option value="after_vote">After vote</option>
              <option value="owner">Owner</option>
            </select>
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
