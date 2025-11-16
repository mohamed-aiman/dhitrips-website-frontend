import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { handleApiError } from '~/utils/errors'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const authStore = useAuthStore()

  // Create axios instance
  const api: AxiosInstance = axios.create({
    baseURL: config.public.apiBase,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    withCredentials: true, // Important for Sanctum cookie-based auth
  })

  // Request interceptor
  api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      // Attach token if available
      const token = authStore.token
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`
      }

      // Add CSRF token for state-changing requests
      if (
        ['post', 'put', 'patch', 'delete'].includes(config.method?.toLowerCase() || '') &&
        typeof document !== 'undefined'
      ) {
        const csrfToken = getCookie('XSRF-TOKEN')
        if (csrfToken && config.headers) {
          config.headers['X-XSRF-TOKEN'] = decodeURIComponent(csrfToken)
        }
      }

      return config
    },
    (error) => {
      return Promise.reject(error)
    }
  )

  // Response interceptor
  api.interceptors.response.use(
    (response) => {
      return response
    },
    async (error: AxiosError) => {
      const status = error.response?.status

      // Handle 401 Unauthorized - clear auth and redirect to login
      if (status === 401) {
        await authStore.logout()

        // Only redirect if we're on the client side and not already on auth pages
        if (process.client && !nuxtApp.$router.currentRoute.value.path.startsWith('/auth')) {
          const returnUrl = nuxtApp.$router.currentRoute.value.fullPath
          await nuxtApp.$router.push({
            path: '/auth/login',
            query: { returnUrl },
          })
        }
      }

      // Handle 403 Forbidden
      if (status === 403) {
        if (process.client) {
          // Show toast notification if available
          console.error('Access forbidden')
        }
      }

      // Handle 404 Not Found
      if (status === 404 && process.client) {
        console.error('Resource not found')
      }

      // Handle 422 Validation Error
      if (status === 422) {
        // Validation errors are handled by forms
        return Promise.reject(error)
      }

      // Handle 429 Too Many Requests
      if (status === 429) {
        if (process.client) {
          console.error('Too many requests. Please try again later.')
        }
      }

      // Handle 500+ Server Errors
      if (status && status >= 500) {
        if (process.client) {
          console.error('Server error. Please try again later.')
        }
      }

      // Handle network errors
      if (!error.response) {
        if (process.client) {
          console.error('Network error. Please check your connection.')
        }
      }

      return Promise.reject(error)
    }
  )

  // Provide api instance to the app
  return {
    provide: {
      api,
    },
  }
})

// Helper function to get cookie (for CSRF token)
function getCookie(name: string): string | null {
  if (typeof document === 'undefined') {
    return null
  }

  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)

  if (parts.length === 2) {
    return parts.pop()?.split(';').shift() || null
  }

  return null
}
