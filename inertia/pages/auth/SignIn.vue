<script setup lang="ts">
import { Form, Link } from '@adonisjs/inertia/vue'
import { Head } from '@inertiajs/vue3'
import { useI18n } from '~/lib/i18n'

const { t } = useI18n()
</script>

<template>
  <Head :title="t('auth.signIn.title')" />

  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>{{ t('auth.signIn.heading') }}</CardTitle>
      <CardDescription>{{ t('auth.signIn.description') }}</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="session.store">
        <FieldGroup>
          <FormField
            name="email"
            :label="t('auth.email')"
            type="text"
            :error="errors.email"
            required
          />
          <FormField
            name="password"
            :label="t('auth.password')"
            type="password"
            :error="errors.password"
            required
          />
          <Field orientation="horizontal">
            <Checkbox id="rememberMe" name="rememberMe" :default-value="true" />
            <FieldLabel for="rememberMe">{{ t('auth.signIn.rememberMe') }}</FieldLabel>
          </Field>
          <Field>
            <Button :disabled="processing">{{ t('auth.signIn.submit') }}</Button>
            <FieldDescription class="text-center">
              {{ t('auth.signIn.noAccount') }}
              <Link route="registration.create">{{ t('auth.signIn.signUpLink') }}</Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
