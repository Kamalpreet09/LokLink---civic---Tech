import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search, MapPin, Users, Ruler, Landmark, Building2, ShieldCheck, Phone,
  Briefcase, Hospital, Info,
} from 'lucide-react'
import { localities, searchLocalities, getLocalityById } from '../data/localities.js'

export default function ExploreLocality() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selected, setSelected] = useState(null)
  const wrapperRef = useRef(null)

  useEffect(() => {
    const localityId = searchParams.get('locality')
    if (localityId) {
      const found = getLocalityById(localityId)
      if (found) {
        setSelected(found)
        setQuery(found.name)
      }
    }
  }, [searchParams])

  useEffect(() => {
    setSuggestions(query ? searchLocalities(query).slice(0, 6) : [])
  }, [query])

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleSelect(locality) {
    setSelected(locality)
    setQuery(locality.name)
    setShowSuggestions(false)
    setSearchParams({ locality: locality.id })
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <span className="eyebrow">Locality Information</span>
        <h1>Explore Your Locality</h1>
        <p className="page-header-desc">
          Search for a village, town, city or district to view demo administrative
          information, representatives and public services.
        </p>
      </div>

      <div className="explore-search-wrapper" ref={wrapperRef}>
        <div className="input-with-icon locality-select-input">
          <Search size={18} aria-hidden="true" />
          <input
            type="text"
            placeholder="Search for a locality (e.g. Chandigarh, Jaipur)"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true) }}
            onFocus={() => setShowSuggestions(true)}
            autoComplete="off"
            aria-label="Search locality"
          />
        </div>
        {showSuggestions && suggestions.length > 0 && (
          <ul className="locality-suggestions" role="listbox">
            {suggestions.map((loc) => (
              <li key={loc.id}>
                <button type="button" role="option" onClick={() => handleSelect(loc)}>
                  <MapPin size={15} />
                  <span>{loc.name}</span>
                  <span className="suggestion-meta">{loc.district}, {loc.state}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {!selected && (
        <div className="explore-empty-state">
          <p>Select a locality above to view its profile, or pick from these demo localities:</p>
          <div className="chip-row">
            {localities.map((loc) => (
              <button key={loc.id} className="chip" onClick={() => handleSelect(loc)}>
                {loc.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {selected && (
        <div className="locality-profile">
          <div className="demo-tag"><Info size={14} /> Demo information — for prototype purposes only</div>

          <div className="locality-profile-header">
            <h2>{selected.name}</h2>
            <p>{selected.district} District, {selected.state}</p>
          </div>

          <div className="stat-grid">
            <div className="stat-card">
              <Users size={20} />
              <div><span className="stat-value">{selected.population}</span><span className="stat-label">Population</span></div>
            </div>
            <div className="stat-card">
              <Ruler size={20} />
              <div><span className="stat-value">{selected.area}</span><span className="stat-label">Area</span></div>
            </div>
            <div className="stat-card">
              <MapPin size={20} />
              <div><span className="stat-value">{selected.district}</span><span className="stat-label">District</span></div>
            </div>
            <div className="stat-card">
              <Landmark size={20} />
              <div><span className="stat-value">{selected.state}</span><span className="stat-label">State</span></div>
            </div>
            <div className="stat-card">
              <Building2 size={20} />
              <div><span className="stat-value">{selected.administrativeBody}</span><span className="stat-label">Administrative Body</span></div>
            </div>
            <div className="stat-card">
              <ShieldCheck size={20} />
              <div><span className="stat-value">{selected.governmentType}</span><span className="stat-label">Government Type</span></div>
            </div>
          </div>

          <div className="locality-map-visual" aria-hidden="true">
            <svg viewBox="0 0 600 220" width="100%" height="220">
              <rect width="600" height="220" fill="#E8F5EE" rx="12" />
              <g stroke="#0B4F3A" strokeWidth="1.5" opacity="0.35">
                <line x1="0" y1="55" x2="600" y2="55" />
                <line x1="0" y1="110" x2="600" y2="110" />
                <line x1="0" y1="165" x2="600" y2="165" />
                <line x1="150" y1="0" x2="150" y2="220" />
                <line x1="300" y1="0" x2="300" y2="220" />
                <line x1="450" y1="0" x2="450" y2="220" />
              </g>
              <circle cx="300" cy="110" r="10" fill="#0B4F3A" />
              <circle cx="300" cy="110" r="20" fill="none" stroke="#159957" strokeWidth="2" />
              <text x="300" y="145" textAnchor="middle" fill="#0B4F3A" fontSize="13" fontWeight="600">{selected.name}</text>
            </svg>
            <p className="map-caption">Illustrative map placeholder — live map integration planned via Maps API.</p>
          </div>

          <div className="locality-section">
            <h3><ShieldCheck size={18} /> Local Administration &amp; Representatives</h3>
            <div className="rep-grid">
              {selected.representatives.map((rep) => (
                <div className="rep-card" key={rep.role}>
                  <span className="rep-role">{rep.role}</span>
                  <span className="rep-name">{rep.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="locality-section">
            <h3><Building2 size={18} /> Government Offices</h3>
            <div className="office-grid">
              {selected.offices.map((office) => (
                <div className="office-card" key={office.name}>
                  <span className="office-type">{office.type}</span>
                  <span className="office-name">{office.name}</span>
                  <span className="office-address"><MapPin size={13} /> {office.address}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="locality-section-row">
            <div className="locality-section">
              <h3><Briefcase size={18} /> Public Services</h3>
              <ul className="tag-list">
                {selected.services.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>

            <div className="locality-section">
              <h3><Hospital size={18} /> Local Infrastructure</h3>
              <ul className="tag-list">
                {selected.infrastructure.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>

          <div className="locality-section">
            <h3><Phone size={18} /> Useful Contacts</h3>
            <div className="contact-grid">
              {selected.contacts.map((c) => (
                <div className="contact-card" key={c.label}>
                  <span>{c.label}</span>
                  <strong>{c.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
