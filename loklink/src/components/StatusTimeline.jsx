import { CheckCircle2, Circle, Clock } from 'lucide-react'
import { statusStages, getStatusIndex } from '../data/complaints.js'

export default function StatusTimeline({ status }) {
  const currentIndex = getStatusIndex(status)

  return (
    <ol className="status-timeline">
      {statusStages.map((stage, index) => {
        const isDone = index < currentIndex
        const isCurrent = index === currentIndex
        const state = isDone ? 'done' : isCurrent ? 'current' : 'pending'

        return (
          <li key={stage} className={`timeline-step timeline-${state}`}>
            <span className="timeline-icon" aria-hidden="true">
              {isDone && <CheckCircle2 size={20} />}
              {isCurrent && <Clock size={20} />}
              {!isDone && !isCurrent && <Circle size={20} />}
            </span>
            <span className="timeline-label">
              {stage}
              {isCurrent && <span className="timeline-current-tag"> — Current Status</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
