import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin, FileWarning, Bookmark, Clock, LogOut, ArrowRight, Inbox,
} from 'lucide-react'
import { useAuth } from '../utils/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import ComplaintCard from '../components/ComplaintCard.jsx'
import { getComplaintsByUser, getSavedSchemes } from '../utils/storage.js'
import { getSchemeById } from '../data/schemes.js'
import { getLocalityById, localities } from '../data/localities.js'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [complaints] = useState(() => (user ? getComplaintsByUser(user.email) : []))
  const [savedSchemeIds] = useState(() => (user ? getSavedSchemes(user.email) : []))

  const savedSchemes = useMemo(
    () => savedSchemeIds.map(getSchemeById).filter(Boolean),
    [savedSchemeIds]
  )

  const localityInfo = useMemo(() => {
    if (!user?.locality) return null
    return localities.find((l) => l.name.toLowerCase() === user.locality.toLowerCase())
  }, [user])

  function handleLogout() {
    logout()
    navigate('/')
  }

  const recentActivity = useMemo(() => {
    const complaintEvents = complaints.map((c) => ({
      type: 'complaint',
      label: `Complaint ${c.id} filed — ${c.subject}`,
      date: c.submittedAt,
    }))
    return complaintEvents.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
  }, [complaints])

  return (
    <div className="page-container">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1>Welcome back, {user.fullName.split(' ')[0]}</h1>
        </div>
        <button className="btn btn-outline btn-md" onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </button>
      </div>

      <div className="dashboard-stat-cards">
        <div className="dash-stat-card">
          <MapPin size={22} />
          <div>
            <span className="dash-stat-value">{user.locality || 'Not set'}</span>
            <span className="dash-stat-label">My Locality</span>
          </div>
        </div>
        <div className="dash-stat-card">
          <FileWarning size={22} />
          <div>
            <span className="dash-stat-value">{complaints.length}</span>
            <span className="dash-stat-label">My Complaints</span>
          </div>
        </div>
        <div className="dash-stat-card">
          <Bookmark size={22} />
          <div>
            <span className="dash-stat-value">{savedSchemes.length}</span>
            <span className="dash-stat-label">Saved Schemes</span>
          </div>
        </div>
        <div className="dash-stat-card">
          <Clock size={22} />
          <div>
            <span className="dash-stat-value">{recentActivity.length}</span>
            <span className="dash-stat-label">Recent Activity</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-section">
          <div className="dashboard-section-header">
            <h2>My Complaints</h2>
            <Link to="/complaints">File New <ArrowRight size={15} /></Link>
          </div>
          {complaints.length === 0 ? (
            <div className="empty-state small">
              <Inbox size={24} />
              <p>You haven't filed any complaints yet.</p>
              <Link to="/complaints" className="btn btn-primary btn-sm">File a Complaint</Link>
            </div>
          ) : (
            <div className="dashboard-complaint-list">
              {complaints.map((c) => <ComplaintCard key={c.id} complaint={c} />)}
            </div>
          )}
        </section>

        <section className="dashboard-section">
          <div className="dashboard-section-header">
            <h2>Saved Schemes</h2>
            <Link to="/schemes">Browse All <ArrowRight size={15} /></Link>
          </div>
          {savedSchemes.length === 0 ? (
            <div className="empty-state small">
              <Bookmark size={24} />
              <p>You haven't saved any schemes yet.</p>
              <Link to="/schemes" className="btn btn-primary btn-sm">Explore Schemes</Link>
            </div>
          ) : (
            <ul className="saved-scheme-list">
              {savedSchemes.map((s) => (
                <li key={s.id}>
                  <Link to={`/schemes/${s.id}`}>
                    <span>{s.name}</span>
                    <span className="badge badge-light">{s.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {localityInfo && (
          <section className="dashboard-section dashboard-section-full">
            <div className="dashboard-section-header">
              <h2>My Locality Snapshot</h2>
              <Link to={`/explore?locality=${localityInfo.id}`}>Full Profile <ArrowRight size={15} /></Link>
            </div>
            <div className="locality-snapshot">
              <div><span>Population</span><strong>{localityInfo.population}</strong></div>
              <div><span>District</span><strong>{localityInfo.district}</strong></div>
              <div><span>State</span><strong>{localityInfo.state}</strong></div>
              <div><span>Admin Body</span><strong>{localityInfo.administrativeBody}</strong></div>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
