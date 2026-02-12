
export default defineNuxtPlugin(() => {
  let idleTimer: ReturnType<typeof setTimeout>
  const toast = useToast() // langsung composable toast

  function resetIdleTimer() {
    clearTimeout(idleTimer)
    idleTimer = setTimeout(() => {
      console.log("User idle 30 menit, logout")

      // Hapus cookie access_token
      document.cookie = "access_token=; Max-Age=0; path=/"

      // Contoh toast langsung
      toast.add({
        title: 'Keluar otomatis',
        description: 'Aplikasi otomatis keluar setelah 30 menit tanpa aktivitas',
        color: 'warning'
      })

      // Redirect ke login
      navigateTo('/login')
    }, 30 * 60 * 1000) // 30 menit
  }

  ['mousemove', 'keydown', 'scroll', 'touchstart'].forEach(e =>
    window.addEventListener(e, resetIdleTimer)
  )

  resetIdleTimer()
})
