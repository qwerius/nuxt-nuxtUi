import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<any>(null)

  const loggedIn = computed(() => !!user.value)

  function setUser(newUser: any) {
    user.value = newUser

    // Simpan user di localStorage (boleh, biar tetap login saat reload)
    if (process.client) {
      localStorage.setItem('auth_user', JSON.stringify(newUser))
    }
  }

  function logout() {
    user.value = null

    // Hapus dari localStorage
    if (process.client) {
      localStorage.removeItem('auth_user')
    }
    useCookie('access_token').value = ''  // Hapus cookie access_token
    useCookie('refresh_token').value = ''
  }

  function initAuth() {
    if (process.client) {
      try {
        const savedUser = localStorage.getItem('auth_user')
        if (savedUser && savedUser !== 'undefined') {
          user.value = JSON.parse(savedUser)
        }
      } catch (error) {
        console.error('Error loading auth from localStorage:', error)
        localStorage.removeItem('auth_user')
      }
    }
  }

  return { user, loggedIn, setUser, logout, initAuth }
})
