import { Link } from 'react-router-dom'
import {
  MapPin, FileWarning, Search, Landmark, BookOpenCheck, Building2, ArrowRight,
} from 'lucide-react'
import Hero from '../components/Hero.jsx'
import LocalityCard from '../components/LocalityCard.jsx'
import { localities } from '../data/localities.js'

const quickServices = [
  {
    icon: MapPin,
    title: 'Explore Locality',
    desc: 'View population, administration, representatives and public services for your area.',
    to: '/explore',
    cta: 'Explore Now',
  },
  {
    icon: FileWarning,
    title: 'File a Complaint',
    desc: 'Report civic issues like broken roads, water supply or street lighting in minutes.',
    to: '/complaints',
    cta: 'File Complaint',
  },
  {
    icon: Search,
    title: 'Track Complaint',
    desc: 'Check the live status of a complaint you have already submitted using its ID.',
    to: '/track',
    cta: 'Track Now',
  },
  {
    icon: BookOpenCheck,
    title: 'Government Schemes',
    desc: 'Discover schemes you may be eligible for and save the ones relevant to you.',
    to: '/schemes',
    cta: 'Browse Schemes',
  },
  {
    icon: Landmark,
    title: 'How Government Works',
    desc: 'Understand which level of government handles which civic issue.',
    to: '/government',
    cta: 'Learn More',
  },
  {
    icon: Building2,
    title: 'Public Services',
    desc: 'Find offices, contacts and services available in your administrative area.',
    to: '/explore',
    cta: 'View Services',
  },
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section">
        <div className="section-inner">
          <div className="section-heading">
            <span className="eyebrow">What you can do</span>
            <h2>Everything about your locality, in one place</h2>
          </div>
          <div className="quick-services-grid">
            {quickServices.map((service) => (
              <div className="service-card" key={service.title}>
                <div className="service-card-icon">
                  <service.icon size={22} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <Link to={service.to} className="service-card-cta">
                  {service.cta} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-heading">
            <span className="eyebrow">Popular localities</span>
            <h2>Explore demo localities</h2>
            <p className="section-desc">
              A sample of localities available in this prototype. Search for your own
              locality on the Explore page.
            </p>
          </div>
          <div className="locality-card-grid">
            {localities.map((loc) => (
              <LocalityCard key={loc.id} locality={loc} />
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-band">
        <div className="section-inner cta-band-inner">
          <div>
            <h2>Have a civic issue to report?</h2>
            <p>Submit a complaint in under two minutes and track it right through to resolution.</p>
          </div>
          <Link to="/complaints" className="btn btn-primary btn-lg">
            File a Complaint <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
