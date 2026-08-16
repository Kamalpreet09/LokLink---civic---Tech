import { Loader2 } from 'lucide-react'

export default function LoadingSpinner({ label = 'Loading…', size = 28 }) {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <Loader2 size={size} className="spin-icon" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
