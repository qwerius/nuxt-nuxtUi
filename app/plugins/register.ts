import axios from 'axios'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  const registerApi = axios.create({
    baseURL: config.public.apiBaseUrl
  })

  return {
    provide: {
      register: (data: { email: string; password: string }) =>
        registerApi.post('/auth/register', data)
    }
  }
})
