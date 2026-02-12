
export default defineNuxtRouteMiddleware(() => {

  if (process.server) return

  const accessToken = useCookie('access_token').value

  console.log('[Guest Middleware] Token:', accessToken)  


  if (accessToken) {
    console.log('[Guest Middleware] Redirecting to /dashboard')  
    return navigateTo('/dashboard')  
  }
})
