import type { ApiError } from '~/types'

/**
 * Extract error message from API error response
 */
export function getErrorMessage(error: any): string {
  if (typeof error === 'string') {
    return error
  }

  if (error?.response?.data?.message) {
    return error.response.data.message
  }

  if (error?.message) {
    return error.message
  }

  if (error?.response?.data?.errors) {
    const errors = error.response.data.errors
    const firstKey = Object.keys(errors)[0]
    return errors[firstKey][0]
  }

  return 'An unexpected error occurred. Please try again.'
}

/**
 * Extract validation errors from API response
 */
export function getValidationErrors(error: any): Record<string, string[]> | null {
  if (error?.response?.data?.errors) {
    return error.response.data.errors
  }
  return null
}

/**
 * Map HTTP status code to user-friendly message
 */
export function getHttpErrorMessage(statusCode: number): string {
  const messages: Record<number, string> = {
    400: 'Bad request. Please check your input.',
    401: 'You need to be logged in to access this resource.',
    403: "You don't have permission to access this resource.",
    404: 'The requested resource was not found.',
    422: 'Validation error. Please check your input.',
    429: 'Too many requests. Please try again later.',
    500: 'Server error. Please try again later.',
    502: 'Bad gateway. Please try again later.',
    503: 'Service unavailable. Please try again later.',
    504: 'Gateway timeout. Please try again later.',
  }

  return messages[statusCode] || 'An error occurred. Please try again.'
}

/**
 * Check if error is network error
 */
export function isNetworkError(error: any): boolean {
  return !error.response && error.request
}

/**
 * Check if error is authentication error
 */
export function isAuthError(error: any): boolean {
  return error?.response?.status === 401
}

/**
 * Check if error is validation error
 */
export function isValidationError(error: any): boolean {
  return error?.response?.status === 422
}

/**
 * Create API error object
 */
export function createApiError(error: any): ApiError {
  return {
    message: getErrorMessage(error),
    errors: getValidationErrors(error) || undefined,
    status: error?.response?.status,
  }
}

/**
 * Handle API error and return user-friendly message
 */
export function handleApiError(error: any): string {
  if (isNetworkError(error)) {
    return 'Network error. Please check your internet connection.'
  }

  if (isAuthError(error)) {
    return 'Your session has expired. Please log in again.'
  }

  const status = error?.response?.status
  if (status) {
    const httpMessage = getHttpErrorMessage(status)
    const apiMessage = getErrorMessage(error)
    return apiMessage !== 'An unexpected error occurred. Please try again.'
      ? apiMessage
      : httpMessage
  }

  return getErrorMessage(error)
}

/**
 * Log error to console in development
 */
export function logError(error: any, context?: string): void {
  if (process.env.NODE_ENV === 'development') {
    console.error(`[Error${context ? ` - ${context}` : ''}]:`, error)
  }
}

/**
 * Send error to monitoring service (Sentry, etc.)
 */
export function reportError(error: any, context?: Record<string, any>): void {
  // In production, send to error monitoring service
  if (process.env.NODE_ENV === 'production') {
    // Example: Sentry.captureException(error, { extra: context })
    console.error('Error reported:', error, context)
  }
}
