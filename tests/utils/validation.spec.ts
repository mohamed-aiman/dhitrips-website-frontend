import { describe, it, expect } from 'vitest'
import { isValidEmail, isValidPassword, isValidRating } from '~/utils/validation'

describe('isValidEmail', () => {
  it('should validate correct email addresses', () => {
    expect(isValidEmail('test@example.com')).toBe(true)
    expect(isValidEmail('user.name+tag@domain.co.uk')).toBe(true)
  })

  it('should reject invalid email addresses', () => {
    expect(isValidEmail('invalid')).toBe(false)
    expect(isValidEmail('@example.com')).toBe(false)
    expect(isValidEmail('test@')).toBe(false)
  })
})

describe('isValidPassword', () => {
  it('should validate strong passwords', () => {
    expect(isValidPassword('Password123')).toBe(true)
    expect(isValidPassword('Str0ngP@ss')).toBe(true)
  })

  it('should reject weak passwords', () => {
    expect(isValidPassword('password')).toBe(false) // no uppercase or number
    expect(isValidPassword('PASSWORD')).toBe(false) // no lowercase or number
    expect(isValidPassword('Pass1')).toBe(false) // too short
  })
})

describe('isValidRating', () => {
  it('should validate ratings between 1 and 5', () => {
    expect(isValidRating(1)).toBe(true)
    expect(isValidRating(3)).toBe(true)
    expect(isValidRating(5)).toBe(true)
  })

  it('should reject ratings outside range', () => {
    expect(isValidRating(0)).toBe(false)
    expect(isValidRating(6)).toBe(false)
    expect(isValidRating(-1)).toBe(false)
  })
})
