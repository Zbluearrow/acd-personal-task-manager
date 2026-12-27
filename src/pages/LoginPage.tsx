import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { validateLogin, type LoginErrors } from '../services/auth'
import { useAuthStore } from '../stores/authStore'

interface LoginLocationState {
  from?: string
}

export function LoginPage() {
  const token = useAuthStore(state => state.token)
  const login = useAuthStore(state => state.login)
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<LoginErrors>({})

  if (token) return <Navigate to="/tasks" replace />

  const destination = (location.state as LoginLocationState | null)?.from ?? '/tasks'

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateLogin({ email, password })
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    login({ email, password })
    navigate(destination, { replace: true })
  }

  return <section className="form-panel" aria-labelledby="login-heading">
    <p className="eyebrow">Simulated account</p>
    <h1 id="login-heading">Sign in</h1>
    <p>Use a valid email and any password with at least 8 characters. Nothing is sent to a server.</p>

    <form onSubmit={handleSubmit} noValidate>
      <label className="form-field">
        <span>Email address</span>
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={event => setEmail(event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
      </label>
      {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}

      <label className="form-field">
        <span>Password</span>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={event => setPassword(event.target.value)}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'password-error' : undefined}
        />
      </label>
      {errors.password && <p className="field-error" id="password-error">{errors.password}</p>}

      <button className="primary-button" type="submit">Sign in</button>
    </form>
  </section>
}
