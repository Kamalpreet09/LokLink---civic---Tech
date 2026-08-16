import { useNavigate } from 'react-router-dom'
import { Search, FileWarning, MapPin } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import Button from './Button.jsx'
import { searchLocalities } from '../data/localities.js'

export default function Hero() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const navigate = useNavigate()
  const wrapperRef = useRef(null)

  useEffect(() => {
    setSuggestions(query ? searchLocalities(query).slice(0, 5) : [])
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
    setQuery(locality.name)
    setShowSuggestions(false)
    navigate(`/explore?locality=${locality.id}`)
  }

  function handleSearchSubmit(e) {
    e.preventDefault()
    const matches = searchLocalities(query)
    if (matches.length > 0) {
      navigate(`/explore?locality=${matches[0].id}`)
    } else {
      navigate('/explore')
    }
  }

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <span className="eyebrow">Your local government, simplified</span>
          <h1 className="hero-heading">
            Know Your Locality.<br />Know Your Government.
          </h1>
          <p className="hero-sub">
            Discover local administration, report civic issues, find government
            schemes and stay connected with the services around you.
          </p>

          <div className="hero-actions">
            <Button variant="primary" size="lg" icon={MapPin} onClick={() => navigate('/explore')}>
              Explore My Locality
            </Button>
            <Button variant="outline" size="lg" icon={FileWarning} onClick={() => navigate('/complaints')}>
              File a Complaint
            </Button>
          </div>

          <div className="hero-search" ref={wrapperRef}>
            <form onSubmit={handleSearchSubmit} className="locality-search-form">
              <label htmlFor="hero-search-input" className="sr-only">Find your locality</label>
              <Search size={19} className="locality-search-icon" aria-hidden="true" />
              <input
                id="hero-search-input"
                type="text"
                placeholder="Enter village, town, city or district"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true) }}
                onFocus={() => setShowSuggestions(true)}
                autoComplete="off"
              />
              <button type="submit" className="btn btn-primary btn-md locality-search-btn">
                Search
              </button>
            </form>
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
          <p className="hero-search-note">Demo data — showing sample localities like Chandigarh, Amritsar, Ludhiana, Delhi and Jaipur.</p>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <svg viewBox="0 0 400 400" className="hero-illustration">
            <circle cx="200" cy="200" r="190" fill="#E8F5EE" />
            <path d="M200 70 L320 320 L80 320 Z" fill="none" stroke="#0B4F3A" strokeWidth="3" opacity="0.35" />
            <circle cx="200" cy="150" r="10" fill="#159957" />
            <circle cx="150" cy="240" r="8" fill="#0B4F3A" />
            <circle cx="260" cy="260" r="8" fill="#0B4F3A" />
            <path d="M200 150 L150 240 M200 150 L260 260 M150 240 L260 260" stroke="#159957" strokeWidth="2" opacity="0.5" />
            <path d="M120 320 Q200 260 280 320" fill="none" stroke="#0B4F3A" strokeWidth="3" opacity="0.4" />
            <rect x="170" y="110" width="60" height="45" rx="4" fill="#0B4F3A" />
            <path d="M165 110 L200 85 L235 110 Z" fill="#159957" />
          </svg>
        </div>
      </div>
    </section>
  )
}
