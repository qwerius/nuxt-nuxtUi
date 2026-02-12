<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'



definePageMeta({
  layout: 'auth'
})

useSeoMeta({
  title: 'Sign up',
  description: 'Create an account to get started'
})

const toast = useToast()
const loading = ref(false)
const { $register } = useNuxtApp()

const fields = [{
  name: 'email',
  type: 'text' as const,
  label: 'Email',
  placeholder: 'Enter your email'
}, {
  name: 'password',
  label: 'Password',
  type: 'password' as const,
  placeholder: 'Enter your password'
}]

const providers = [{
  label: 'Google',
  icon: 'i-simple-icons-google',
  onClick: () => {
    toast.add({ title: 'Google', description: 'Login with Google' })
  }
}, ]

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Must be at least 8 characters')
})

type Schema = z.output<typeof schema>

const onSubmit = async (payload: FormSubmitEvent<Schema>) => {
  try {
    await $register({
      email: payload.data.email,
      password: payload.data.password
    })

    toast.add({
      title: 'Success',
      description: 'Register berhasil, Silahkan Langsung Login'
    })

    navigateTo('/login')
  } catch (err: any) {
    toast.add({
      title: 'Error',
      description: err.response?.data?.message || 'Register gagal',
      color: 'error'
    })
  }
}

</script>

<template>
  <UAuthForm
    :fields="fields"
    :schema="schema"
    :providers="providers"
    title="Buat Akun"
    :submit="{ label: 'Buat Akun' }"
    @submit="onSubmit"
  >
  <template #leading>
    <AppLogo class="h-8 w-auto mx-auto" />
  </template>
    <template #description>
      Already have an account? <ULink
        to="/login"
        class="text-primary font-medium"
      >Login</ULink>.
    </template>

    <template #footer>
      By signing up, you agree to our <ULink
        to="/"
        class="text-primary font-medium"
      >Terms of Service</ULink>.
    </template>
  </UAuthForm>
</template>