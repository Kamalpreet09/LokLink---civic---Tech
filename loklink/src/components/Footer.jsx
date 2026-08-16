import { Link } from 'react-router-dom'
import { MapPinned, Mail, Phone, MapPin, Info } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col footer-brand-col">
          <div className="footer-brand">
            <MapPinned size={20} />
            <span>LokLink</span>
          </div>
          <p>
            A civic-tech platform prototype that helps citizens understand their
            locality, connect with local government and access public services.
          </p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/explore">Explore Locality</Link></li>
            <li><Link to="/government">How Government Works</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/complaints">File a Complaint</Link></li>
            <li><Link to="/track">Track Complaint</Link></li>
            <li><Link to="/schemes">Government Schemes</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">Our Mission</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/register">Create Account</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li><Mail size={14} /> support@loklink.in</li>
            <li><Phone size={14} /> 1800-000-0000 (Demo)</li>
            <li><MapPin size={14} /> New Delhi, India</li>
          </ul>
        </div>
      </div>

      <div className="footer-legal">
        <div className="footer-legal-links">
          <Link to="/about">Privacy Policy</Link>
          <Link to="/about">Terms</Link>
          <Link to="/about">Contact</Link>
        </div>
        <p>© {year} LokLink. All rights reserved.</p>
      </div>

      <div className="footer-disclaimer">
        <Info size={15} />
        <p>
          LokLink is a civic information prototype and is not an official government
          website. Information should be verified through official government sources.
        </p>
      </div>
    </footer>
  )
}
