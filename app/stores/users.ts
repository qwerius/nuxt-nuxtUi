// stores/api/users.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useNuxtApp } from '#app'
import type { AxiosError } from 'axios'

type User = {
  id: number
  email: string
  created_at: string
  updated_at: string
}

type UsersResponse = {
  status: string
  code: number
  message: string
  data: User[]
  meta: {
    page: number
    limit: number
    total: number
    total_pages: number
  }
  links: {
    next: string
    prev: string
  }
  timestamp: string
  request_id: string
}

type SingleUserResponse = Omit<UsersResponse, 'data'> & { data: User }

export const useUsersStore = defineStore('users', () => {
  const users = ref<User[]>([])
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<AxiosError | null>(null)

  const fetchUsers = async () => {
    loading.value = true
    error.value = null

    const { $api } = useNuxtApp()

    try {
      const res = await $api.get<UsersResponse>('/users')
      users.value = res.data.data
    } catch (err) {
      error.value = err as AxiosError
    } finally {
      loading.value = false
    }
  }

  const fetchUserById = async (id: number) => {
    loading.value = true
    error.value = null

    const { $api } = useNuxtApp()

    try {
      const res = await $api.get<SingleUserResponse>(`/users/${id}`)
      user.value = res.data.data
    } catch (err) {
      error.value = err as AxiosError
    } finally {
      loading.value = false
    }
  }

  const createUser = async (payload: { email: string }) => {
    loading.value = true
    error.value = null

    const { $api } = useNuxtApp()

    try {
      const res = await $api.post<SingleUserResponse>('/users', payload)
      user.value = res.data.data
      users.value.push(res.data.data)
    } catch (err) {
      error.value = err as AxiosError
    } finally {
      loading.value = false
    }
  }

  const updateUser = async (id: number, payload: { email?: string }) => {
    loading.value = true
    error.value = null

    const { $api } = useNuxtApp()

    try {
      const res = await $api.put<SingleUserResponse>(`/users/${id}`, payload)
      user.value = res.data.data

      const index = users.value.findIndex((u) => u.id === id)
      if (index !== -1) users.value[index] = res.data.data
    } catch (err) {
      error.value = err as AxiosError
    } finally {
      loading.value = false
    }
  }

  const deleteUser = async (id: number) => {
    loading.value = true
    error.value = null

    const { $api } = useNuxtApp()

    try {
      await $api.delete(`/users/${id}`)
      users.value = users.value.filter((u) => u.id !== id)
    } catch (err) {
      error.value = err as AxiosError
    } finally {
      loading.value = false
    }
  }

  return {
    users,
    user,
    loading,
    error,
    fetchUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser,
  }
})
