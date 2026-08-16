import { Landmark, Building2, Users, MapPin, ArrowDown, Lightbulb, Milestone, ShieldCheck } from 'lucide-react'

const hierarchy = [
  {
    icon: Landmark,
    title: 'Central Government',
    desc: 'Sets national policy, laws and schemes; manages defence, foreign affairs, currency and issues affecting the whole country.',
  },
  {
    icon: Building2,
    title: 'State Government',
    desc: 'Manages subjects like state law and order, agriculture, public health, and implements central schemes at the state level.',
  },
  {
    icon: ShieldCheck,
    title: 'District Administration',
    desc: 'Headed by the District Collector/Deputy Commissioner; coordinates law and order, revenue, and district-level welfare schemes.',
  },
  {
    icon: Building2,
    title: 'Municipality / Municipal Corporation',
    desc: 'Manages urban civic services — roads, water supply, sanitation, street lighting and property tax within city or town limits.',
  },
  {
    icon: Users,
    title: 'Gram Panchayat',
    desc: 'Local self-government for rural areas, managing village-level infrastructure, sanitation and welfare schemes.',
  },
  {
    icon: MapPin,
    title: 'Ward / Local Community',
    desc: 'The smallest administrative unit — represented by a local ward councillor or panch who is the first point of contact for residents.',
  },
]

const routingExamples = [
  { issue: 'Street light not working', authority: 'Local Municipal Body / Electrical Wing' },
  { issue: 'Village road damaged', authority: 'Gram Panchayat / Local Authority' },
  { issue: 'District-level policy issue', authority: 'District Administration' },
  { issue: 'Water supply disruption in a city', authority: 'Municipal Water Supply Department' },
  { issue: 'State-level scheme query', authority: 'State Government Department' },
  { issue: 'National policy or law', authority: 'Central Government Ministry' },
]

export default function GovernmentWorks() {
  return (
    <div className="page-container">
      <div className="page-header">
        <span className="eyebrow">Civic Education</span>
        <h1>How Government Works</h1>
        <p className="page-header-desc">
          Understanding which level of government is responsible for what makes it
          much easier to report the right issue to the right authority.
        </p>
      </div>

      <div className="hierarchy-flow">
        {hierarchy.map((level, index) => (
          <div key={level.title} className="hierarchy-block-wrapper">
            <div className="hierarchy-block">
              <div className="hierarchy-icon"><level.icon size={22} /></div>
              <div>
                <h3>{level.title}</h3>
                <p>{level.desc}</p>
              </div>
            </div>
            {index < hierarchy.length - 1 && (
              <div className="hierarchy-arrow" aria-hidden="true"><ArrowDown size={20} /></div>
            )}
          </div>
        ))}
      </div>

      <section className="section-block">
        <div className="section-heading">
          <span className="eyebrow"><Lightbulb size={14} /> Practical Guide</span>
          <h2>Where should I report my issue?</h2>
        </div>
        <div className="routing-grid">
          {routingExamples.map((r) => (
            <div className="routing-card" key={r.issue}>
              <Milestone size={18} />
              <div>
                <span className="routing-issue">{r.issue}</span>
                <span className="routing-arrow">→</span>
                <span className="routing-authority">{r.authority}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
