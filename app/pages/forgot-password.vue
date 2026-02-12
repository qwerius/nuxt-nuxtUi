<template>
  <UCard  variant="subtle">
    <template #header>
    <h2 class="text-lg font-semibold">
      Lupa Password
    </h2>
  </template>

  <p class="text-sm text-muted mb-6">
    Masukkan email kamu, kami akan kirim link reset password.
  </p>
    <UForm @submit="submit">
      <UFormField label="Email" required class="space-y-3 mb-6">
        <UInput
          v-model="email"
          type="email"
          size="lg"
          placeholder="Email kamu" class="w-full"
        />
      </UFormField>

      <UButton
        type="submit"
        block
        size="lg"
        :loading="loading"
        color="primary"
      >
        Kirim Link Reset
      </UButton>
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from '#imports'

definePageMeta({
  layout: 'forgot',
  ssr: false,
  middleware: ['guest']
})
useSeoMeta({
  title: 'Forgot Password', 
})

const config = useRuntimeConfig()
const toast = useToast()
const router = useRouter()

const email = ref('')
const loading = ref(false)

const submit = async () => {
  if (!email.value) {
    toast.add({
      title: 'Kesalahan',
      description: 'Email wajib diisi',
      color: 'error'
    })
    return
  }

  loading.value = true
  try {
    const res = await $fetch<{ message: string }>(`${config.public.apiBaseUrl}/auth/forgot-password`, {
      method: 'POST',
      body: { email: email.value }
    })

    toast.add({
      title: 'Sukses',
      description: res.message || 'Link reset password telah dikirim',
      color: 'success'
    })
    router.push('/login')
  } catch (err: any) {
    toast.add({
      title: 'Terjadi Kesalahan',
      description: err?.data?.error || err?.message || 'Terjadi kesalahan jaringan',
      color: 'error'
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* opsional styling tambahan */
</style>
