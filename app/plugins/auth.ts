import axios from 'axios'
import { useAuthStore } from '~/stores/api/auth'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const auth = useAuthStore()

  // Init auth hanya di client
  if (process.client) {
    auth.initAuth()
  }

  const api = axios.create({
    baseURL: config.public.apiBaseUrl,
    withCredentials: true, // cookie dikirim otomatis
  })

  let isRefreshing = false
  let refreshQueue: ((token: string | null) => void)[] = []

  api.interceptors.response.use(
    (res) => res,
    async (error) => {
      const originalRequest = error.config

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true

        if (isRefreshing) {
          // Tunggu refresh token selesai
          return new Promise((resolve) => {
            refreshQueue.push((token: string | null) => {
              if (token) {
                originalRequest.headers = originalRequest.headers || {}
                originalRequest.headers['Authorization'] = `Bearer ${token}`
                resolve(api(originalRequest))
              } else {
                resolve(Promise.reject(error))
              }
            })
          })
        }

        isRefreshing = true
        try {
          // Panggil endpoint refresh token
          const res = await api.post('/auth/refresh') // server pakai cookie refresh token
          const newAccessToken = res.data.access_token

         
          // Jalankan semua request yang menunggu
          refreshQueue.forEach((cb) => cb(newAccessToken))
          refreshQueue = []

          originalRequest.headers = originalRequest.headers || {}
          originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`
          return api(originalRequest)
        } catch (err) {
          // Refresh gagal → logout
          auth.logout()
          navigateTo('/login')
          refreshQueue.forEach((cb) => cb(null))
          refreshQueue = []
          return Promise.reject(err)
        } finally {
          isRefreshing = false
        }
      }

      return Promise.reject(error)
    }
  )

  return {
    provide: {
      api,
    },
  }
})
