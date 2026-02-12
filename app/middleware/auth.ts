
export default defineNuxtRouteMiddleware(() => {

  if (process.server) return


  const accessToken = useCookie('access_token').value

  
  if (!accessToken) {
    console.log('[Auth Middleware] Redirecting to /login')
    return navigateTo('/login')  
  }
})
