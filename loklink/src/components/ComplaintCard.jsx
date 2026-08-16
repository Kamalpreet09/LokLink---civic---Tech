import { Link } from 'react-router-dom'
import { Calendar, MapPin, Tag } from 'lucide-react'

const statusColors = {
  Submitted: 'status-submitted',
  'Under Review': 'status-review',
  'Assigned to Department': 'status-assigned',
  'Action in Progress': 'status-progress',
  Resolved: 'status-resolved',
}

export default function ComplaintCard({ complaint }) {
  const date = new Date(complaint.submittedAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

  return (
    <div className="complaint-card">
      <div className="complaint-card-header">
        <span className="complaint-id">{complaint.id}</span>
        <span className={`status-pill ${statusColors[complaint.status] || ''}`}>
          {complaint.status}
        </span>
      </div>
      <h4 className="complaint-subject">{complaint.subject}</h4>
      <div className="complaint-meta">
        <span><Tag size={14} /> {complaint.category}</span>
        <span><MapPin size={14} /> {complaint.locality}</span>
        <span><Calendar size={14} /> {date}</span>
      </div>
      <Link to={`/track?id=${complaint.id}`} className="complaint-card-link">
        View Status
      </Link>
    </div>
  )
}
