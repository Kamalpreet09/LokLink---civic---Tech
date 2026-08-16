import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Mail, Phone, Lock, UserPlus } from 'lucide-react'
import Modal from './Modal.jsx'
import Button from './Button.jsx'
import { useAuth } from '../utils/AuthContext.jsx'
import { useToast } from '../utils/ToastContext.jsx'

const emptyForm = { fullName: '', email: '', mobile: '', password: '', confirmPassword: '' }

export default function RegisterModal({ isOpen, onClose, onSwitchToLogin }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function resetAndClose() {
    setForm(emptyForm)
    setErrors({})
    setLoading(false)
    onClose()
  }

  function validate() {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required.'
    if (!form.email.trim()) {
      errs.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Enter a valid email address.'
    }
    if (!form.mobile.trim()) {
      errs.mobile = 'Mobile number is required.'
    } else if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      errs.mobile = 'Enter a valid 10-digit mobile number.'
    }
    if (!form.password) {
      errs.password = 'Password is required.'
    } else if (form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters.'
    }
    if (form.confirmPassword !== form.password) {
      errs.confirmPassword = 'Passwords do not match.'
    }
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    setTimeout(() => {
      const result = register(form)
      setLoading(false)
      if (result.ok) {
        showToast('Account created successfully! Welcome to LokLink.', 'success')
        resetAndClose()
        navigate('/dashboard')
      } else {
        setErrors({ form: result.error })
      }
    }, 500)
  }

  return (
    <Modal isOpen={isOpen} onClose={resetAndClose} title="Create your LokLink account">
      <form onSubmit={handleSubmit} noValidate>
        {errors.form && <div className="form-error-banner" role="alert">{errors.form}</div>}

        <div className="form-group">
          <label htmlFor="reg-name">Full Name</label>
          <div className="input-with-icon">
            <User size={18} aria-hidden="true" />
            <input
              id="reg-name"
              value={form.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              placeholder="Your full name"
              aria-invalid={!!errors.fullName}
            />
          </div>
          {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="reg-email">Email</label>
          <div className="input-with-icon">
            <Mail size={18} aria-hidden="true" />
            <input
              id="reg-email"
              type="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
            />
          </div>
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="reg-mobile">Mobile Number</label>
          <div className="input-with-icon">
            <Phone size={18} aria-hidden="true" />
            <input
              id="reg-mobile"
              type="tel"
              value={form.mobile}
              onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="10-digit mobile number"
              aria-invalid={!!errors.mobile}
            />
          </div>
          {errors.mobile && <span className="field-error">{errors.mobile}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="reg-password">Password</label>
          <div className="input-with-icon">
            <Lock size={18} aria-hidden="true" />
            <input
              id="reg-password"
              type="password"
              value={form.password}
              onChange={(e) => update('password', e.target.value)}
              placeholder="At least 6 characters"
              aria-invalid={!!errors.password}
            />
          </div>
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="reg-confirm">Confirm Password</label>
          <div className="input-with-icon">
            <Lock size={18} aria-hidden="true" />
            <input
              id="reg-confirm"
              type="password"
              value={form.confirmPassword}
              onChange={(e) => update('confirmPassword', e.target.value)}
              placeholder="Re-enter your password"
              aria-invalid={!!errors.confirmPassword}
            />
          </div>
          {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
        </div>

        <Button type="submit" variant="primary" size="lg" icon={UserPlus} loading={loading} className="form-submit">
          Create Account
        </Button>

        <p className="form-switch">
          Already have an account?{' '}
          <button type="button" className="link-button" onClick={onSwitchToLogin}>Login</button>
        </p>
      </form>
    </Modal>
  )
}
