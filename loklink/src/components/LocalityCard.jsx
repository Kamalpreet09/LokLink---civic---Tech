import { Link } from 'react-router-dom'
import { MapPin, Users, Landmark, ArrowRight } from 'lucide-react'

export default function LocalityCard({ locality }) {
  return (
    <Link to={`/explore?locality=${locality.id}`} className="locality-card">
      <div className="locality-card-icon">
        <MapPin size={20} />
      </div>
      <div className="locality-card-body">
        <h3>{locality.name}</h3>
        <p className="locality-card-meta">{locality.district}, {locality.state}</p>
        <div className="locality-card-stats">
          <span><Users size={14} /> {locality.population}</span>
          <span><Landmark size={14} /> {locality.governmentType}</span>
        </div>
      </div>
      <ArrowRight size={18} className="locality-card-arrow" />
    </Link>
  )
}
