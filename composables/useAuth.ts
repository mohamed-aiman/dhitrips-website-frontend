import type { LoginForm, RegisterForm } from '~/types'

export const useAuth = () => {
  const authStore = useAuthStore()
  const router = useRouter()

  /**
   * Login user
   */
  const login = async (credentials: LoginForm, returnUrl?: string) => {
    try {
      await authStore.login(credentials)

      // Redirect after successful login
      if (returnUrl) {
        await router.push(returnUrl)
      } else {
        await router.push('/account')
      }

      return true
    } catch (error) {
      throw error
    }
  }

  /**
   * Register new user
   */
  const register = async (credentials: RegisterForm, returnUrl?: string) => {
    try {
      await authStore.register(credentials)

      // Redirect after successful registration
      if (returnUrl) {
        await router.push(returnUrl)
      } else {
        await router.push('/account')
      }

      return true
    } catch (error) {
      throw error
    }
  }

  /**
   * Logout user
   */
  const logout = async () => {
    try {
      await authStore.logout()
      await router.push('/auth/login')
      return true
    } catch (error) {
      console.error('Logout error:', error)
      return false
    }
  }

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = computed(() => authStore.isAuthenticated)

  /**
   * Get current user
   */
  const user = computed(() => authStore.user)

  /**
   * Check if user is a guest
   */
  const isGuest = computed(() => authStore.isGuest)

  /**
   * Get user full name
   */
  const fullName = computed(() => authStore.fullName)

  /**
   * Get user initials
   */
  const initials = computed(() => authStore.initials)

  /**
   * Require authentication (redirect if not authenticated)
   */
  const requireAuth = (returnUrl?: string) => {
    if (!authStore.isAuthenticated) {
      const route = useRoute()
      router.push({
        path: '/auth/login',
        query: { returnUrl: returnUrl || route.fullPath },
      })
      return false
    }
    return true
  }

  return {
    login,
    register,
    logout,
    isAuthenticated,
    user,
    isGuest,
    fullName,
    initials,
    requireAuth,
  }
}
