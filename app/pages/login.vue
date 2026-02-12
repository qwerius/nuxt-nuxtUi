<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { useAuthStore } from '~/stores/api/auth'
import { useCaptchaStore } from '~/stores/api/captcha_store'

definePageMeta({
  layout: 'auth',
  ssr: false,
  middleware: ['guest']
})

useSeoMeta({
  title: 'Login',
})

const toast = useToast()
const { $api } = useNuxtApp()
const authStore = useAuthStore()
const captchaStore = useCaptchaStore()
const loading = ref(false)

const fields = [
  { name: 'email', type: 'text' as const, label: 'Email', placeholder: 'Enter your email', required: true },
  { name: 'password', type: 'password' as const, label: 'Password', placeholder: 'Enter your password' },
  { name: 'captcha_answer', type: 'text' as const, label: 'Captcha', placeholder: 'Enter captcha', required: true },
  { name: 'remember', type: 'checkbox' as const, label: 'Remember me' }
]

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Must be at least 8 characters'),
  captcha_answer: z.string().min(1, 'Captcha required')
})

type Schema = z.output<typeof schema>

const onSubmit = async(payload: FormSubmitEvent<Schema>) => {
  if (!captchaStore.captcha) {
    toast.add({
      title: 'Error',
      description: 'Captcha belum siap, silakan reload',
      color: 'error'
    })
    return
  }
  loading.value = true

  try {
    const response = await $api.post('/auth/login', {
      email: payload.data.email,
      password: payload.data.password,
      captcha_id: captchaStore.captcha.id,           
      captcha_answer: payload.data.captcha_answer  
    })

    // Ambil user saja, token tidak disimpan di frontend
    const user = response.data.data.user
    authStore.setUser(user)
    console.log('user:',user)

    toast.add({
      title: 'Success',
      description: 'Login successful!',
      color: 'success'
    })

    await new Promise(resolve => setTimeout(resolve, 100))
    navigateTo('/dashboard')
  } catch (error: any) {
    console.error('Login error:', error)
    toast.add({
      title: 'Error',
      description: error.response?.data?.message || error.message || 'Invalid credentials',
      color: 'error'
    })
    captchaStore.getCaptcha()
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  captchaStore.getCaptcha()  // load pertama kali
})
</script>

<template>
  <UAuthForm
    :fields="fields"
    :schema="schema"
    :loading="loading"
    @submit="onSubmit"
  >
    <template #leading>
      <AppLogo class="h-8 w-auto mx-auto" />
    </template>

    <template #description>
      Don't have an account?
      <NuxtLink to="/signup" class="text-primary font-medium">
        Sign up
      </NuxtLink>
      <!-- Captcha image + reload -->
  <div v-if="captchaStore.captcha" class="flex flex-col items-center mb-4">
    <img v-if="captchaStore.captcha" :src="captchaStore.captcha.image" alt="Captcha" class="border rounded" />
    <button type="button" @click="captchaStore.getCaptcha()" class="text-sm text-primary underline">
      Reload Captcha
    </button>
  </div>
  <div v-else-if="captchaStore.loading" class="text-sm text-muted mb-4">Loading captcha...</div>
  <div v-else-if="captchaStore.error" class="text-sm text-red-500 mb-4">{{ captchaStore.error }}</div>
    </template>

    <template #password-hint>
      <NuxtLink
        to="/forgot-password"
        class="text-primary font-medium"
        tabindex="-1"
      >
        Forgot password?
      </NuxtLink>
    </template>
    
    <template #footer>
      <span class="text-sm text-center text-muted mt-2">
        By signing in, you agree to our
        <NuxtLink to="/terms" class="text-primary font-medium">
          Terms of Service
        </NuxtLink>.
      </span>
    </template>
  </UAuthForm>
</template>
