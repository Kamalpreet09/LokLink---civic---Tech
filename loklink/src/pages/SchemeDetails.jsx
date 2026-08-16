import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, FileCheck2, Gift, Landmark, Bookmark, BookmarkCheck, Info } from 'lucide-react'
import { getSchemeById } from '../data/schemes.js'
import { useAuth } from '../utils/AuthContext.jsx'
import { useToast } from '../utils/ToastContext.jsx'
import { getSavedSchemes, toggleSavedScheme } from '../utils/storage.js'
import { useState } from 'react'
import Button from '../components/Button.jsx'

export default function SchemeDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const scheme = getSchemeById(id)
  const { user } = useAuth()
  const { showToast } = useToast()
  const [savedIds, setSavedIds] = useState(() => (user ? getSavedSchemes(user.email) : []))

  if (!scheme) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <Info size={28} />
          <h3>Scheme not found</h3>
          <p>The scheme you're looking for doesn't exist in our demo directory.</p>
          <Link to="/schemes" className="btn btn-primary btn-md">Back to Schemes</Link>
        </div>
      </div>
    )
  }

  const isSaved = savedIds.includes(scheme.id)

  function handleSave() {
    if (!user) {
      showToast('Please login to save schemes.', 'info')
      return
    }
    const updated = toggleSavedScheme(user.email, scheme.id)
    setSavedIds(updated)
    showToast(isSaved ? 'Removed from saved schemes.' : 'Scheme saved to your dashboard.', 'success')
  }

  return (
    <div className="page-container">
      <button className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>

      <div className="scheme-details">
        <div className="scheme-details-header">
          <span className="badge badge-light">{scheme.category}</span>
          <h1>{scheme.name}</h1>
          <p className="scheme-details-dept"><Landmark size={16} /> {scheme.department}</p>
          <p className="scheme-details-desc">{scheme.description}</p>
          <div className="scheme-details-meta">
            <span>State Coverage: <strong>{scheme.state}</strong></span>
            <span>Age Group: <strong>{scheme.ageGroup}</strong></span>
          </div>
          <Button variant={isSaved ? 'secondary' : 'outline'} icon={isSaved ? BookmarkCheck : Bookmark} onClick={handleSave}>
            {isSaved ? 'Saved' : 'Save Scheme'}
          </Button>
        </div>

        <div className="scheme-details-grid">
          <div className="scheme-details-card">
            <h3><CheckCircle2 size={18} /> Eligibility</h3>
            <ul>
              {scheme.eligibility.map((e) => <li key={e}>{e}</li>)}
            </ul>
          </div>

          <div className="scheme-details-card">
            <h3><Gift size={18} /> Benefits</h3>
            <ul>
              {scheme.benefits.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>

          <div className="scheme-details-card">
            <h3><FileCheck2 size={18} /> Documents Required</h3>
            <ul>
              {scheme.documents.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
        </div>

        <div className="demo-disclaimer">
          <Info size={14} /> This is sample/demo information. Verify current eligibility and
          application details through the official government portal before applying.
        </div>
      </div>
    </div>
  )
}
