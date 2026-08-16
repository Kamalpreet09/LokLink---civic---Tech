import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User, Mail, Phone, MapPin, Tag, FileText, AlignLeft, ImagePlus,
  CheckCircle2, Copy, Search, Info,
} from 'lucide-react'
import Button from '../components/Button.jsx'
import { complaintCategories } from '../data/complaints.js'
import { localities } from '../data/localities.js'
import { saveComplaint, generateComplaintId } from '../utils/storage.js'
import { useAuth } from '../utils/AuthContext.jsx'
import { useToast } from '../utils/ToastContext.jsx'

const emptyForm = {
  fullName: '', email: '', mobile: '', locality: '', category: '',
  subject: '', description: '', location: '',
}

export default function Complaint() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [form, setForm] = useState({
    ...emptyForm,
    fullName: user?.fullName || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    locality: user?.locality || '',
  })
  const [imageName, setImageName] = useState('')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submittedComplaint, setSubmittedComplaint] = useState(null)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.'
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) errs.mobile = 'Enter a valid 10-digit mobile number.'
    if (!form.locality) errs.locality = 'Please select your locality.'
    if (!form.category) errs.category = 'Please select a complaint category.'
    if (!form.subject.trim()) errs.subject = 'Complaint subject is required.'
    if (!form.description.trim() || form.description.trim().length < 15) {
      errs.description = 'Please describe the issue in at least 15 characters.'
    }
    if (!form.location.trim()) errs.location = 'Please provide a specific location.'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      showToast('Please fix the highlighted fields.', 'error')
      return
    }

    setSubmitting(true)
    setTimeout(() => {
      const complaint = {
        id: generateComplaintId(),
        ...form,
        imageName: imageName || null,
        status: 'Submitted',
        submittedAt: new Date().toISOString(),
      }
      saveComplaint(complaint)
      setSubmittedComplaint(complaint)
      setSubmitting(false)
      showToast('Complaint submitted successfully.', 'success')
    }, 700)
  }

  function copyId() {
    navigator.clipboard?.writeText(submittedComplaint.id)
    showToast('Complaint ID copied to clipboard.', 'success')
  }

  function fileAnother() {
    setSubmittedComplaint(null)
    setForm({ ...emptyForm, fullName: user?.fullName || '', email: user?.email || '', mobile: user?.mobile || '' })
    setImageName('')
    setErrors({})
  }

  if (submittedComplaint) {
    return (
      <div className="page-container">
        <div className="success-screen">
          <div className="success-icon"><CheckCircle2 size={48} /></div>
          <h1>Complaint Submitted</h1>
          <p>Your civic issue has been recorded in this prototype system. Save your Complaint ID to track its status.</p>

          <div className="complaint-id-box">
            <span>Your Complaint ID</span>
            <div className="complaint-id-value">
              <strong>{submittedComplaint.id}</strong>
              <button onClick={copyId} aria-label="Copy complaint ID"><Copy size={16} /></button>
            </div>
          </div>

          <div className="success-actions">
            <Link to={`/track?id=${submittedComplaint.id}`} className="btn btn-primary btn-lg">
              <Search size={18} /> Track This Complaint
            </Link>
            <Button variant="outline" size="lg" onClick={fileAnother}>File Another Complaint</Button>
          </div>

          <p className="demo-disclaimer">
            <Info size={14} /> This is a prototype. Your complaint has been saved locally in your
            browser and has not been sent to any actual government department.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <span className="eyebrow">Civic Issue Reporting</span>
        <h1>Report a Civic Issue</h1>
        <p className="page-header-desc">
          Fill in the details below. All submissions are saved to this prototype's
          local demo database.
        </p>
      </div>

      <form className="complaint-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="c-name">Full Name</label>
            <div className="input-with-icon">
              <User size={18} />
              <input id="c-name" value={form.fullName} onChange={(e) => update('fullName', e.target.value)} aria-invalid={!!errors.fullName} />
            </div>
            {errors.fullName && <span className="field-error">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="c-email">Email</label>
            <div className="input-with-icon">
              <Mail size={18} />
              <input id="c-email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} aria-invalid={!!errors.email} />
            </div>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="c-mobile">Mobile Number</label>
            <div className="input-with-icon">
              <Phone size={18} />
              <input id="c-mobile" type="tel" value={form.mobile} onChange={(e) => update('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))} aria-invalid={!!errors.mobile} />
            </div>
            {errors.mobile && <span className="field-error">{errors.mobile}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="c-locality">Locality</label>
            <div className="input-with-icon">
              <MapPin size={18} />
              <select id="c-locality" value={form.locality} onChange={(e) => update('locality', e.target.value)} aria-invalid={!!errors.locality}>
                <option value="">Select your locality</option>
                {localities.map((l) => <option key={l.id} value={l.name}>{l.name}</option>)}
              </select>
            </div>
            {errors.locality && <span className="field-error">{errors.locality}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="c-category">Complaint Category</label>
            <div className="input-with-icon">
              <Tag size={18} />
              <select id="c-category" value={form.category} onChange={(e) => update('category', e.target.value)} aria-invalid={!!errors.category}>
                <option value="">Select a category</option>
                {complaintCategories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {errors.category && <span className="field-error">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="c-subject">Complaint Subject</label>
            <div className="input-with-icon">
              <FileText size={18} />
              <input id="c-subject" value={form.subject} onChange={(e) => update('subject', e.target.value)} placeholder="Short summary of the issue" aria-invalid={!!errors.subject} />
            </div>
            {errors.subject && <span className="field-error">{errors.subject}</span>}
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="c-desc">Description</label>
            <div className="input-with-icon input-with-icon-textarea">
              <AlignLeft size={18} />
              <textarea id="c-desc" rows="4" value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe the issue in detail" aria-invalid={!!errors.description} />
            </div>
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="c-location">Location</label>
            <div className="input-with-icon">
              <MapPin size={18} />
              <input id="c-location" value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="Street, landmark or area" aria-invalid={!!errors.location} />
            </div>
            {errors.location && <span className="field-error">{errors.location}</span>}
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="c-image">Image Upload (optional)</label>
            <label htmlFor="c-image" className="file-upload">
              <ImagePlus size={18} />
              <span>{imageName || 'Click to attach a photo of the issue'}</span>
              <input
                id="c-image"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => setImageName(e.target.files?.[0]?.name || '')}
              />
            </label>
            <span className="field-hint">Images are stored only as a filename reference in this prototype.</span>
          </div>
        </div>

        <Button type="submit" variant="primary" size="lg" loading={submitting} className="form-submit">
          Submit Complaint
        </Button>
      </form>
    </div>
  )
}
