import { Target, Sparkles, Layers, Telescope } from 'lucide-react'

export default function About() {
  return (
    <div className="page-container">
      <div className="page-header">
        <span className="eyebrow">About LokLink</span>
        <h1>Bridging citizens and local government</h1>
        <p className="page-header-desc">
          LokLink is a civic-tech prototype built to make local governance more
          understandable, accessible and transparent for every citizen.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <div className="about-icon"><Target size={22} /></div>
          <h3>Our Mission</h3>
          <p>
            To simplify how citizens understand their locality and interact with
            local government — from knowing who represents them to reporting a
            civic issue in minutes.
          </p>
        </div>
        <div className="about-card">
          <div className="about-icon"><Sparkles size={22} /></div>
          <h3>Why LokLink</h3>
          <p>
            Civic information is often scattered across dozens of government
            websites. LokLink brings locality data, complaints and schemes into
            one clean, citizen-first experience.
          </p>
        </div>
        <div className="about-card">
          <div className="about-icon"><Layers size={22} /></div>
          <h3>What We Offer</h3>
          <p>
            Locality profiles, civic issue reporting with tracking, a searchable
            government schemes directory, and plain-language explanations of how
            government works.
          </p>
        </div>
        <div className="about-card">
          <div className="about-icon"><Telescope size={22} /></div>
          <h3>Our Vision</h3>
          <p>
            A future where every citizen can access accurate local governance
            information and have their civic concerns heard, tracked and resolved
            transparently.
          </p>
        </div>
      </div>

      <div className="demo-disclaimer centered">
        LokLink is a civic information prototype and is not an official government
        website. It is currently a demonstration project and does not connect to any
        live government system.
      </div>
    </div>
  )
}
