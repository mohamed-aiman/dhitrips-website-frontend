import { describe, it, expect } from 'vitest'
import { formatCurrency, formatDate, getNights, formatRating } from '~/utils/format'

describe('formatCurrency', () => {
  it('should format USD currency correctly', () => {
    expect(formatCurrency(100, 'USD')).toBe('$100.00')
    expect(formatCurrency(1234.56, 'USD')).toBe('$1,234.56')
  })

  it('should format EUR currency correctly', () => {
    expect(formatCurrency(100, 'EUR')).toContain('100')
  })
})

describe('getNights', () => {
  it('should calculate nights correctly', () => {
    const checkIn = '2024-01-01'
    const checkOut = '2024-01-05'
    expect(getNights(checkIn, checkOut)).toBe(4)
  })

  it('should handle same day check-in/out', () => {
    const checkIn = '2024-01-01'
    const checkOut = '2024-01-01'
    expect(getNights(checkIn, checkOut)).toBe(0)
  })
})

describe('formatRating', () => {
  it('should format rating to 1 decimal', () => {
    expect(formatRating(4.567)).toBe('4.6')
    expect(formatRating(4.0)).toBe('4.0')
  })
})
