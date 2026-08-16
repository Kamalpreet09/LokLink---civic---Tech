import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react'
import Modal from './Modal.jsx'
import Button from './Button.jsx'
import { useAuth } from '../utils/AuthContext.jsx'
import { useToast } from '../utils/ToastContext.jsx'

export default function LoginModal({ isOpen, onClose, onSwitchToRegister }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  function resetAndClose() {
    setEmail('')
    setPassword('')
    setError('')
    setLoading(false)
    onClose()
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }

    setLoading(true)
    // Simulate a brief network delay for a realistic feel.
    setTimeout(() => {
      const result = login(email, password)
      setLoading(false)
      if (result.ok) {
        showToast('Welcome back! You are now logged in.', 'success')
        resetAndClose()
        navigate('/dashboard')
      } else {
        setError(result.error)
      }
    }, 500)
  }

  function fillDemo() {
    setEmail('demo@loklink.in')
    setPassword('demo123')
  }

  return (
    <Modal isOpen={isOpen} onClose={resetAndClose} title="Login to LokLink">
      <form onSubmit={handleSubmit} noValidate>
        {error && <div className="form-error-banner" role="alert">{error}</div>}

        <div className="form-group">
          <label htmlFor="login-email">Email</label>
          <div className="input-with-icon">
            <Mail size={18} aria-hidden="true" />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Password</label>
          <div className="input-with-icon">
            <Lock size={18} aria-hidden="true" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              className="input-icon-toggle"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <div className="form-row-between">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>
          <button type="button" className="link-button" onClick={() => showToast('Password reset is not available in this prototype.', 'info')}>
            Forgot Password?
          </button>
        </div>

        <Button type="submit" variant="primary" size="lg" icon={LogIn} loading={loading} className="form-submit">
          Login
        </Button>

        <p className="form-demo-hint">
          Demo login — Email: <strong>demo@loklink.in</strong> · Password: <strong>demo123</strong>{' '}
          <button type="button" className="link-button" onClick={fillDemo}>Autofill</button>
        </p>

        <p className="form-switch">
          Don't have an account?{' '}
          <button type="button" className="link-button" onClick={onSwitchToRegister}>Register</button>
        </p>
      </form>
    </Modal>
  )
}
