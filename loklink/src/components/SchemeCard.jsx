import { Link } from 'react-router-dom'
import { Bookmark, BookmarkCheck, ArrowUpRight } from 'lucide-react'
import { useAuth } from '../utils/AuthContext.jsx'

export default function SchemeCard({ scheme, isSaved, onToggleSave }) {
  const { user } = useAuth()

  return (
    <article className="scheme-card">
      <div className="scheme-card-top">
        <span className="badge badge-light">{scheme.category}</span>
        {user && (
          <button
            className="icon-btn"
            onClick={() => onToggleSave(scheme.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? 'Remove from saved schemes' : 'Save scheme'}
          >
            {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          </button>
        )}
      </div>
      <h3 className="scheme-card-title">{scheme.name}</h3>
      <p className="scheme-card-desc">{scheme.description}</p>
      <div className="scheme-card-meta">
        <span>{scheme.state}</span>
        <span aria-hidden="true">•</span>
        <span>{scheme.ageGroup}</span>
      </div>
      <Link to={`/schemes/${scheme.id}`} className="scheme-card-link">
        View Details <ArrowUpRight size={16} />
      </Link>
    </article>
  )
}
