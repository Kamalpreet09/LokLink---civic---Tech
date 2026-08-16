import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X, Info } from 'lucide-react'
import SchemeCard from '../components/SchemeCard.jsx'
import { schemes, schemeCategories, schemeStates, schemeAgeGroups } from '../data/schemes.js'
import { useAuth } from '../utils/AuthContext.jsx'
import { useToast } from '../utils/ToastContext.jsx'
import { getSavedSchemes, toggleSavedScheme } from '../utils/storage.js'

export default function Schemes() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [state, setState] = useState('')
  const [ageGroup, setAgeGroup] = useState('')
  const [savedIds, setSavedIds] = useState(() => (user ? getSavedSchemes(user.email) : []))

  const filtered = useMemo(() => {
    return schemes.filter((s) => {
      const matchesQuery = query
        ? s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.description.toLowerCase().includes(query.toLowerCase())
        : true
      const matchesCategory = category ? s.category === category : true
      const matchesState = state ? s.state === state : true
      const matchesAge = ageGroup ? s.ageGroup === ageGroup : true
      return matchesQuery && matchesCategory && matchesState && matchesAge
    })
  }, [query, category, state, ageGroup])

  function handleToggleSave(schemeId) {
    if (!user) {
      showToast('Please login to save schemes.', 'info')
      return
    }
    const updated = toggleSavedScheme(user.email, schemeId)
    setSavedIds(updated)
  }

  function clearFilters() {
    setCategory(''); setState(''); setAgeGroup('')
  }

  const hasActiveFilters = category || state || ageGroup

  return (
    <div className="page-container">
      <div className="page-header">
        <span className="eyebrow">Government Schemes</span>
        <h1>Discover Government Schemes</h1>
        <p className="page-header-desc">
          Search and filter schemes across housing, agriculture, health, education and more.
        </p>
      </div>

      <div className="scheme-toolbar">
        <div className="input-with-icon scheme-search-input">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search government schemes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search schemes"
          />
        </div>

        <div className="scheme-filters">
          <div className="filter-select">
            <SlidersHorizontal size={15} />
            <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
              <option value="">All Categories</option>
              {schemeCategories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="filter-select">
            <select value={state} onChange={(e) => setState(e.target.value)} aria-label="Filter by state">
              <option value="">All States</option>
              {schemeStates.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="filter-select">
            <select value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)} aria-label="Filter by age group">
              <option value="">All Age Groups</option>
              {schemeAgeGroups.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          {hasActiveFilters && (
            <button className="chip chip-clear" onClick={clearFilters}>
              <X size={14} /> Clear filters
            </button>
          )}
        </div>
      </div>

      <p className="results-count">{filtered.length} scheme{filtered.length !== 1 ? 's' : ''} found</p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Info size={28} />
          <h3>No schemes match your filters</h3>
          <p>Try adjusting your search or clearing the filters.</p>
        </div>
      ) : (
        <div className="scheme-grid">
          {filtered.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              isSaved={savedIds.includes(scheme.id)}
              onToggleSave={handleToggleSave}
            />
          ))}
        </div>
      )}

      <p className="demo-disclaimer centered">
        <Info size={14} /> Verify current eligibility and application information through the official government portal.
      </p>
    </div>
  )
}
