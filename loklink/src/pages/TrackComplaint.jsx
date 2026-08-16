import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, FileSearch, MapPin, Tag, Calendar, AlertCircle } from 'lucide-react'
import Button from '../components/Button.jsx'
import StatusTimeline from '../components/StatusTimeline.jsx'
import { findComplaintById } from '../utils/storage.js'

export default function TrackComplaint() {
  const [searchParams] = useSearchParams()
  const [complaintId, setComplaintId] = useState(searchParams.get('id') || '')
  const [result, setResult] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [searched, setSearched] = useState(false)

  function runSearch(id) {
    const found = findComplaintById(id)
    setResult(found || null)
    setNotFound(!found)
    setSearched(true)
  }

  useEffect(() => {
    const idFromUrl = searchParams.get('id')
    if (idFromUrl) runSearch(idFromUrl)
  }, [searchParams])

  function handleSubmit(e) {
    e.preventDefault()
    if (!complaintId.trim()) return
    runSearch(complaintId)
  }

  const date = result ? new Date(result.submittedAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  }) : ''

  return (
    <div className="page-container">
      <div className="page-header">
        <span className="eyebrow">Complaint Status</span>
        <h1>Track Your Complaint</h1>
        <p className="page-header-desc">Enter the Complaint ID you received after filing a complaint.</p>
      </div>

      <form className="track-form" onSubmit={handleSubmit}>
        <div className="input-with-icon">
          <FileSearch size={18} />
          <input
            type="text"
            placeholder="e.g. LL-2026-10482"
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
            aria-label="Complaint ID"
          />
        </div>
        <Button type="submit" variant="primary" size="lg" icon={Search}>Track Status</Button>
      </form>

      {!searched && (
        <p className="track-demo-hint">
          Try a demo ID: <button type="button" className="link-button" onClick={() => { setComplaintId('LL-2026-10482'); runSearch('LL-2026-10482') }}>LL-2026-10482</button>
        </p>
      )}

      {searched && notFound && (
        <div className="track-not-found" role="alert">
          <AlertCircle size={22} />
          <p>Complaint not found. Please check your Complaint ID.</p>
        </div>
      )}

      {result && (
        <div className="track-result">
          <div className="track-result-header">
            <div>
              <span className="track-result-id">{result.id}</span>
              <h2>{result.subject}</h2>
            </div>
          </div>

          <div className="track-result-meta">
            <span><Tag size={15} /> {result.category}</span>
            <span><MapPin size={15} /> {result.location}, {result.locality}</span>
            <span><Calendar size={15} /> Filed on {date}</span>
          </div>

          <p className="track-result-desc">{result.description}</p>

          <div className="track-timeline-wrapper">
            <h3>Current Status</h3>
            <StatusTimeline status={result.status} />
          </div>
        </div>
      )}
    </div>
  )
}
