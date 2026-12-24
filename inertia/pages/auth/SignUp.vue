<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import { Head, useForm } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import { computed } from 'vue'
import { urlFor } from '~/client'

const data = {
  fullName: '',
  email: '',
  password: '',
  passwordConfirmation: '',
}

const form = useForm(data)

const fields = computed<AuthFormField[]>(() => [
  {
    name: 'fullName',
    type: 'text',
    label: 'Full Name',
    placeholder: 'Jane Doe',
    autocomplete: 'name',
    required: true,
    error: form.errors.fullName,
  },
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
    placeholder: 'Create a password',
    help: 'Between 8 and 32 characters.',
    autocomplete: 'new-password',
    required: true,
    error: form.errors.password,
  },
  {
    name: 'passwordConfirmation',
    type: 'password',
    label: 'Password Confirmation',
    placeholder: 'Repeat your password',
    autocomplete: 'new-password',
    required: true,
    error: form.errors.passwordConfirmation,
  },
])

function onSubmit(event: FormSubmitEvent<typeof data>) {
  form.transform(() => event.data).post(urlFor('registration.store'))
}
</script>

<template>
  <Head title="Sign Up" />

  <UPageCard class="w-full max-w-md m-auto">
    <UAuthForm
      :fields="fields"
      :loading="form.processing"
      :submit="{ label: 'Sign Up' }"
      icon="i-lucide-user-plus"
      title="Get started!"
      description="Create your account by entering your details."
      @submit="onSubmit"
    >
      <template #footer>
        Already have an account?
        <Link route="session.create" class="text-primary font-medium">Sign in</Link>
      </template>
    </UAuthForm>
  </UPageCard>
</template>
