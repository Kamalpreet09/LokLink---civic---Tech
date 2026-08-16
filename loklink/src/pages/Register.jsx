import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Mail, Phone, Lock, UserPlus } from 'lucide-react'
import Button from '../components/Button.jsx'
import { useAuth } from '../utils/AuthContext.jsx'
import { useToast } from '../utils/ToastContext.jsx'

const emptyForm = { fullName: '', email: '', mobile: '', password: '', confirmPassword: '' }

export default function Register() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.'
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) errs.mobile = 'Enter a valid 10-digit mobile number.'
    if (!form.password || form.password.length < 6) errs.password = 'Password must be at least 6 characters.'
    if (form.confirmPassword !== form.password) errs.confirmPassword = 'Passwords do not match.'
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
        navigate('/dashboard')
      } else {
        setErrors({ form: result.error })
      }
    }, 500)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create your LokLink account</h1>
        <p className="auth-card-sub">Track complaints, save schemes and manage your locality profile.</p>

        <form onSubmit={handleSubmit} noValidate>
          {errors.form && <div className="form-error-banner" role="alert">{errors.form}</div>}

          <div className="form-group">
            <label htmlFor="page-reg-name">Full Name</label>
            <div className="input-with-icon">
              <User size={18} />
              <input id="page-reg-name" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} />
            </div>
            {errors.fullName && <span className="field-error">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="page-reg-email">Email</label>
            <div className="input-with-icon">
              <Mail size={18} />
              <input id="page-reg-email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} />
            </div>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="page-reg-mobile">Mobile Number</label>
            <div className="input-with-icon">
              <Phone size={18} />
              <input id="page-reg-mobile" type="tel" value={form.mobile} onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} />
            </div>
            {errors.mobile && <span className="field-error">{errors.mobile}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="page-reg-password">Password</label>
            <div className="input-with-icon">
              <Lock size={18} />
              <input id="page-reg-password" type="password" value={form.password} onChange={(e) => update('password', e.target.value)} />
            </div>
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="page-reg-confirm">Confirm Password</label>
            <div className="input-with-icon">
              <Lock size={18} />
              <input id="page-reg-confirm" type="password" value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} />
            </div>
            {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}
          </div>

          <Button type="submit" variant="primary" size="lg" icon={UserPlus} loading={loading} className="form-submit">
            Create Account
          </Button>

          <p className="form-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
