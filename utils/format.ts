import { format, formatDistance, parseISO, differenceInDays } from 'date-fns'

/**
 * Format currency with proper symbol and formatting
 */
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

/**
 * Format date to readable string
 */
export function formatDate(date: string | Date, formatStr: string = 'MMM d, yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, formatStr)
}

/**
 * Format date range for display
 */
export function formatDateRange(checkIn: string | Date, checkOut: string | Date): string {
  const checkInDate = typeof checkIn === 'string' ? parseISO(checkIn) : checkIn
  const checkOutDate = typeof checkOut === 'string' ? parseISO(checkOut) : checkOut

  return `${format(checkInDate, 'MMM d')} - ${format(checkOutDate, 'MMM d, yyyy')}`
}

/**
 * Get number of nights between two dates
 */
export function getNights(checkIn: string | Date, checkOut: string | Date): number {
  const checkInDate = typeof checkIn === 'string' ? parseISO(checkIn) : checkIn
  const checkOutDate = typeof checkOut === 'string' ? parseISO(checkOut) : checkOut

  return differenceInDays(checkOutDate, checkInDate)
}

/**
 * Format date to relative time (e.g., "2 days ago")
 */
export function formatRelativeTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return formatDistance(dateObj, new Date(), { addSuffix: true })
}

/**
 * Format guest count for display
 */
export function formatGuests(
  adults: number,
  children: number = 0,
  infants: number = 0
): string {
  const parts: string[] = []

  if (adults > 0) {
    parts.push(`${adults} ${adults === 1 ? 'adult' : 'adults'}`)
  }
  if (children > 0) {
    parts.push(`${children} ${children === 1 ? 'child' : 'children'}`)
  }
  if (infants > 0) {
    parts.push(`${infants} ${infants === 1 ? 'infant' : 'infants'}`)
  }

  return parts.join(', ')
}

/**
 * Format phone number
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/)

  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`
  }

  return phone
}

/**
 * Format number with abbreviation (e.g., 1000 => 1K)
 */
export function formatNumberShort(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

/**
 * Format rating (e.g., 4.5 => "4.5")
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1)
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, length: number = 100): string {
  if (text.length <= length) return text
  return text.substring(0, length).trim() + '...'
}

/**
 * Pluralize word based on count
 */
export function pluralize(count: number, singular: string, plural?: string): string {
  if (count === 1) return singular
  return plural || `${singular}s`
}

/**
 * Convert slug to title
 */
export function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/**
 * Convert title to slug
 */
export function titleToSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim()
}
