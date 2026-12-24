<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import { Head, useForm } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import { computed } from 'vue'
import { urlFor } from '~/client'

const data = {
  email: '',
  password: '',
  rememberMe: true,
}

const form = useForm(data)

const fields = computed<AuthFormField[]>(() => [
  {
    name: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
    autocomplete: 'email',
    required: true,
    error: form.errors.email,
  },
  {
    name: 'password',
    type: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    autocomplete: 'current-password',
    required: true,
    error: form.errors.password,
  },
  {
    name: 'rememberMe',
    type: 'checkbox',
    label: 'Remember me',
    defaultValue: true,
  },
])

function onSubmit(event: FormSubmitEvent<typeof data>) {
  form.transform(() => event.data).post(urlFor('session.store'))
}
</script>

<template>
  <Head title="Sign In" />

  <UPageCard class="w-full max-w-md m-auto">
    <UAuthForm
      :fields="fields"
      :loading="form.processing"
      :submit="{ label: 'Sign In' }"
      icon="i-lucide-user-key"
      title="Welcome back!"
      description="Enter your credentials to access your account."
      @submit="onSubmit"
    >
      <template #footer>
        Don't have an account?
        <Link route="registration.create" class="text-primary font-medium">Sign up</Link>
      </template>
    </UAuthForm>
  </UPageCard>
</template>
