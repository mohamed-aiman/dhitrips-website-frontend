/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate password strength
 */
export function isValidPassword(password: string): boolean {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
  return passwordRegex.test(password)
}

/**
 * Validate phone number (basic validation)
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\-\(\)\+]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
}

/**
 * Validate date is not in the past
 */
export function isNotPastDate(date: Date): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date >= today
}

/**
 * Validate check-out is after check-in
 */
export function isValidDateRange(checkIn: Date, checkOut: Date): boolean {
  return checkOut > checkIn
}

/**
 * Validate rating value
 */
export function isValidRating(rating: number): boolean {
  return rating >= 1 && rating <= 5
}

/**
 * Validate required field
 */
export function isRequired(value: any): boolean {
  if (typeof value === 'string') {
    return value.trim().length > 0
  }
  if (Array.isArray(value)) {
    return value.length > 0
  }
  return value !== null && value !== undefined
}

/**
 * Validate minimum length
 */
export function hasMinLength(value: string, min: number): boolean {
  return value.length >= min
}

/**
 * Validate maximum length
 */
export function hasMaxLength(value: string, max: number): boolean {
  return value.length <= max
}

/**
 * Validate minimum value
 */
export function hasMinValue(value: number, min: number): boolean {
  return value >= min
}

/**
 * Validate maximum value
 */
export function hasMaxValue(value: number, max: number): boolean {
  return value <= max
}

/**
 * Validate URL format
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * Sanitize HTML to prevent XSS
 */
export function sanitizeHtml(html: string): string {
  const div = document.createElement('div')
  div.textContent = html
  return div.innerHTML
}

/**
 * Validate credit card number (basic Luhn algorithm)
 */
export function isValidCreditCard(cardNumber: string): boolean {
  const cleaned = cardNumber.replace(/\D/g, '')

  if (cleaned.length < 13 || cleaned.length > 19) {
    return false
  }

  let sum = 0
  let isEven = false

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i])

    if (isEven) {
      digit *= 2
      if (digit > 9) {
        digit -= 9
      }
    }

    sum += digit
    isEven = !isEven
  }

  return sum % 10 === 0
}

/**
 * Get validation error message
 */
export function getValidationError(
  field: string,
  rule: string,
  params?: Record<string, any>
): string {
  const messages: Record<string, string> = {
    required: `${field} is required`,
    email: 'Please enter a valid email address',
    password: 'Password must be at least 8 characters with uppercase, lowercase, and numbers',
    phone: 'Please enter a valid phone number',
    min: `Minimum value is ${params?.min}`,
    max: `Maximum value is ${params?.max}`,
    minLength: `Minimum length is ${params?.min} characters`,
    maxLength: `Maximum length is ${params?.max} characters`,
    pastDate: 'Date cannot be in the past',
    invalidDateRange: 'Check-out must be after check-in',
    rating: 'Rating must be between 1 and 5',
  }

  return messages[rule] || `Invalid ${field}`
}
