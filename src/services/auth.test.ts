import { describe, expect, it } from 'vitest'
import { createMockToken, validateLogin } from './auth'

describe('login service', () => {
  it('reports both required fields', () => {
    expect(validateLogin({ email: ' ', password: '' })).toEqual({
      email: 'Enter your email address.',
      password: 'Enter your password.',
    })
  })

  it('rejects an invalid email and short password', () => {
    expect(validateLogin({ email: 'swornim', password: 'short' })).toEqual({
      email: 'Enter a valid email address.',
      password: 'Use at least 8 characters.',
    })
  })

  it('accepts valid credentials and creates a session token', () => {
    expect(validateLogin({ email: 'owner@example.com', password: 'daymark123' })).toEqual({})
    expect(createMockToken()).toMatch(/^daymark-/)
  })
})
