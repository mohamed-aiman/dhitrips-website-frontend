import { defineStore } from 'pinia'
import type { User, LoginForm, RegisterForm } from '~/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
  }),

  getters: {
    isGuest: (state) => state.user?.role === 'guest',
    fullName: (state) =>
      state.user ? `${state.user.first_name} ${state.user.last_name}` : '',
    initials: (state) =>
      state.user
        ? `${state.user.first_name.charAt(0)}${state.user.last_name.charAt(0)}`.toUpperCase()
        : '',
  },

  actions: {
    /**
     * Initialize auth state from storage
     */
    async init() {
      const token = getLocalStorage<string | null>('auth_token', null)
      const user = getLocalStorage<User | null>('auth_user', null)

      if (token && user) {
        this.token = token
        this.user = user
        this.isAuthenticated = true

        // Verify token is still valid
        try {
          await this.fetchUser()
        } catch (error) {
          // Token is invalid, clear auth
          await this.logout()
        }
      }
    },

    /**
     * Login with email and password
     */
    async login(credentials: LoginForm) {
      this.loading = true

      try {
        const { $api } = useNuxtApp()

        // Get CSRF cookie first (required for Sanctum)
        await $api.get('/sanctum/csrf-cookie', {
          baseURL: useRuntimeConfig().public.apiUrl,
        })

        // Login
        const { data } = await $api.post<{ data: { user: User; token: string } }>(
          '/auth/login',
          credentials
        )

        this.user = data.data.user
        this.token = data.data.token
        this.isAuthenticated = true

        // Store in localStorage
        setLocalStorage('auth_token', this.token)
        setLocalStorage('auth_user', this.user)

        return data.data
      } catch (error) {
        this.user = null
        this.token = null
        this.isAuthenticated = false
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Register new user
     */
    async register(credentials: RegisterForm) {
      this.loading = true

      try {
        const { $api } = useNuxtApp()

        // Get CSRF cookie first
        await $api.get('/sanctum/csrf-cookie', {
          baseURL: useRuntimeConfig().public.apiUrl,
        })

        // Register
        const { data } = await $api.post<{ data: { user: User; token: string } }>(
          '/auth/register',
          credentials
        )

        this.user = data.data.user
        this.token = data.data.token
        this.isAuthenticated = true

        // Store in localStorage
        setLocalStorage('auth_token', this.token)
        setLocalStorage('auth_user', this.user)

        return data.data
      } catch (error) {
        this.user = null
        this.token = null
        this.isAuthenticated = false
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Logout user
     */
    async logout() {
      try {
        const { $api } = useNuxtApp()

        // Call logout endpoint if authenticated
        if (this.isAuthenticated) {
          await $api.post('/auth/logout').catch(() => {
            // Ignore errors on logout
          })
        }
      } finally {
        // Clear state regardless of API call result
        this.user = null
        this.token = null
        this.isAuthenticated = false

        // Clear from storage
        removeLocalStorage('auth_token')
        removeLocalStorage('auth_user')

        // Clear other stores
        const propertiesStore = usePropertiesStore()
        const bookingsStore = useBookingsStore()
        propertiesStore.$reset()
        bookingsStore.$reset()
      }
    },

    /**
     * Fetch current user data
     */
    async fetchUser() {
      if (!this.token) {
        throw new Error('No authentication token')
      }

      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.get<{ data: User }>('/user/profile')

        this.user = data.data
        setLocalStorage('auth_user', this.user)

        return this.user
      } catch (error) {
        // If fetch fails, logout
        await this.logout()
        throw error
      }
    },

    /**
     * Update user profile
     */
    async updateProfile(updates: Partial<User>) {
      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.put<{ data: User }>('/user/profile', updates)

        this.user = data.data
        setLocalStorage('auth_user', this.user)

        return this.user
      } catch (error) {
        throw error
      }
    },

    /**
     * Request password reset
     */
    async requestPasswordReset(email: string) {
      const { $api } = useNuxtApp()
      await $api.post('/auth/forgot-password', { email })
    },

    /**
     * Reset password
     */
    async resetPassword(payload: {
      email: string
      password: string
      password_confirmation: string
      token: string
    }) {
      const { $api } = useNuxtApp()
      await $api.post('/auth/reset-password', payload)
    },

    /**
     * Change password
     */
    async changePassword(payload: {
      current_password: string
      password: string
      password_confirmation: string
    }) {
      const { $api } = useNuxtApp()
      await $api.put('/user/password', payload)
    },
  },

  persist: {
    storage: persistedState.localStorage,
    paths: ['user', 'token', 'isAuthenticated'],
  },
})
