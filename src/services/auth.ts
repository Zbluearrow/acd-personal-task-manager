export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginErrors {
  email?: string
  password?: string
}

export function validateLogin(credentials: LoginCredentials): LoginErrors {
  const errors: LoginErrors = {}
  const email = credentials.email.trim()

  if (!email) {
    errors.email = 'Enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!credentials.password) {
    errors.password = 'Enter your password.'
  } else if (credentials.password.length < 8) {
    errors.password = 'Use at least 8 characters.'
  }

  return errors
}

export function createMockToken(): string {
  return `daymark-${crypto.randomUUID()}`
}
