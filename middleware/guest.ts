/**
 * Guest middleware
 * Redirects authenticated users away from auth pages
 */
export default defineNuxtRouteMiddleware((to, _from) => {
  const authStore = useAuthStore()

  // If user is already authenticated, redirect to account
  if (authStore.isAuthenticated) {
    const returnUrl = to.query.returnUrl as string
    return navigateTo(returnUrl || '/account')
  }
})
