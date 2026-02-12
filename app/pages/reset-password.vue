<template>
  <div v-if="!tokenMissing" class="max-w-md mx-auto mt-20 p-6 bg-primary/20 rounded shadow">
    <h2 class="text-2xl font-bold mb-4">Reset Password</h2>
    <p class="mb-4">Masukkan password baru kamu.</p>

    <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
      <UFormField label="Password Baru" name="password">
        <UInput v-model="state.password" type="password" />
      </UFormField>

      <UFormField label="Konfirmasi Password" name="confirmPassword">
        <UInput v-model="state.confirmPassword" type="password" />
      </UFormField>

      <UButton type="submit" color="primary" :loading="loading"  block>
        Reset Password
      </UButton>
    </UForm>
  </div>
</template>

<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { ref, reactive, onMounted } from 'vue'

const loading = ref(false)
const token = ref('')
const tokenMissing = ref(false)

const route = useRoute()
const router = useRouter()
const toast = useToast()
const config = useRuntimeConfig()

onMounted(() => {
  token.value = (route.query.token as string) || ''
  if (!token.value) {
    tokenMissing.value = true
    toast.add({ title: 'Error', description: 'Token tidak ditemukan', color: 'error' })
    router.push('/forgot-password')
  }
})

const schema = z.object({
  password: z.string()
    .min(8, 'Password minimal 8 karakter')
    .regex(/[A-Z]/, 'Harus memiliki setidaknya satu huruf kapital')
    .regex(/[0-9]/, 'Harus memiliki setidaknya satu angka')
    .regex(/[^A-Za-z0-9]/, 'Harus memiliki setidaknya satu simbol')
    .transform(str => str.trim()),
  confirmPassword: z.string()
    .min(8, 'Konfirmasi password minimal 8 karakter')
    .transform(str => str.trim())
}).refine(data => data.password === data.confirmPassword, {
  message: 'Password dan konfirmasi tidak cocok',
  path: ['confirmPassword']
})

type Schema = z.infer<typeof schema>
const state = reactive<Schema>({
  password: '',
  confirmPassword: ''
})

interface ResetPasswordResponse { message: string }

async function onSubmit(event: FormSubmitEvent<Schema>) {
  const parsed = schema.safeParse(event.data)
  if (!parsed.success) {
    toast.add({
      title: 'Error',
      description: parsed.error.issues[0]?.message || 'Input tidak valid',
      color: 'error'
    })
    return
  }

  loading.value = true
  try {
    const res = await $fetch<ResetPasswordResponse>(`${config.public.apiBaseUrl}/auth/reset-password`, {
      method: 'POST',
      body: { token: token.value, new_password: event.data.password }
    })
    toast.add({ title: 'Sukses', description: res.message, color: 'success' })
    router.push('/login')
  } catch (err: any) {
    toast.add({
      title: 'Error',
      description: err?.data?.error || err?.message || 'Terjadi kesalahan jaringan',
      color: 'error'
    })
  } finally {
    loading.value = false
  }
}
</script>
