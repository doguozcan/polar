<script setup lang="ts">
import { Form, Link } from '@adonisjs/inertia/vue'
import { Head } from '@inertiajs/vue3'
import { useI18n } from '~/lib/i18n'

const { t } = useI18n()
</script>

<template>
  <Head :title="t('auth.signUp.title')" />

  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>{{ t('auth.signUp.heading') }}</CardTitle>
      <CardDescription>{{ t('auth.signUp.description') }}</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="registration.store">
        <FieldGroup>
          <FormField
            name="fullName"
            :label="t('auth.signUp.fullName')"
            type="text"
            :error="errors.fullName"
            required
          />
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
          <FormField
            name="passwordConfirmation"
            :label="t('auth.signUp.passwordConfirmation')"
            type="password"
            :error="errors.passwordConfirmation"
            required
          />
          <Field>
            <Button :disabled="processing">{{ t('auth.signUp.submit') }}</Button>
            <FieldDescription class="text-center">
              {{ t('auth.signUp.haveAccount') }}
              <Link route="session.create">{{ t('auth.signUp.signInLink') }}</Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
