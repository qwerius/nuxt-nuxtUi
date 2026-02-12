import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useNuxtApp } from '#app'

export const useCaptchaStore = defineStore('captcha', () => {
  const captcha = ref<{ id: string; image: string } | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const getCaptcha = async () => {
    const { $api } = useNuxtApp()
    loading.value = true
    error.value = null

    try {
      const res = await $api.get('/captcha', {
        responseType: 'arraybuffer'
      })

      // ambil captcha_id dari header
      const captchaId =
        res.headers['x-captcha-id'] ||
        res.headers['X-Captcha-Id']

      if (!captchaId) {
        throw new Error('Captcha ID not found in response header')
      }

      // convert binary PNG → base64
      const base64 = btoa(
        new Uint8Array(res.data).reduce(
          (acc, byte) => acc + String.fromCharCode(byte),
          ''
        )
      )

      captcha.value = {
        id: captchaId,
        image: `data:image/png;base64,${base64}`
      }

    } catch (err: any) {
      console.error('Captcha error:', err)
      error.value = err.message || 'Gagal mengambil captcha'
      captcha.value = null
    } finally {
      loading.value = false
    }
  }

  return {
    captcha,
    loading,
    error,
    getCaptcha
  }
})
