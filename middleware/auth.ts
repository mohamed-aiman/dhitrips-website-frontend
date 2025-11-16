/**
 * Authentication middleware
 * Protects routes that require authentication
 */
export default defineNuxtRouteMiddleware((to, _from) => {
  const authStore = useAuthStore()

  // Check if user is authenticated
  if (!authStore.isAuthenticated) {
    // Redirect to login with return URL
    return navigateTo({
      path: '/auth/login',
      query: { returnUrl: to.fullPath },
    })
  }

  // Check if user has the required role (guest only for this app)
  if (authStore.user && authStore.user.role !== 'guest') {
    return navigateTo('/auth/login')
  }
})
