import { useState } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react'
import Button from '../components/Button.jsx'
import { useAuth } from '../utils/AuthContext.jsx'
import { useToast } from '../utils/ToastContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const result = login(email, password)
      setLoading(false)
      if (result.ok) {
        showToast('Welcome back! You are now logged in.', 'success')
        navigate(location.state?.from || '/dashboard')
      } else {
        setError(result.error)
      }
    }, 500)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Login to LokLink</h1>
        <p className="auth-card-sub">Access your dashboard, complaints and saved schemes.</p>

        <form onSubmit={handleSubmit} noValidate>
          {error && <div className="form-error-banner" role="alert">{error}</div>}

          <div className="form-group">
            <label htmlFor="page-login-email">Email</label>
            <div className="input-with-icon">
              <Mail size={18} />
              <input id="page-login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="page-login-password">Password</label>
            <div className="input-with-icon">
              <Lock size={18} />
              <input id="page-login-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
              <button type="button" className="input-icon-toggle" onClick={() => setShowPassword((s) => !s)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" icon={LogIn} loading={loading} className="form-submit">
            Login
          </Button>

          <p className="form-demo-hint">
            Demo login — Email: <strong>demo@loklink.in</strong> · Password: <strong>demo123</strong>
          </p>

          <p className="form-switch">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
