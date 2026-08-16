import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { Menu, X, MapPinned, ChevronDown, LayoutDashboard, LogOut, User } from 'lucide-react'
import { useAuth } from '../utils/AuthContext.jsx'
import LoginModal from './LoginModal.jsx'
import RegisterModal from './RegisterModal.jsx'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Locality' },
  { to: '/complaints', label: 'Complaints' },
  { to: '/schemes', label: 'Schemes' },
  { to: '/track', label: 'Track Complaint' },
  { to: '/government', label: 'How Government Works' },
  { to: '/about', label: 'About Us' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleLogout() {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand" onClick={() => setMobileOpen(false)}>
            <span className="brand-icon"><MapPinned size={22} /></span>
            <span className="brand-text">
              <span className="brand-name">LokLink</span>
              <span className="brand-tagline">Your Locality. Your Voice. Your Government.</span>
            </span>
          </Link>

          <nav className="navbar-links" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar-actions">
            {user ? (
              <div className="user-menu" ref={menuRef}>
                <button
                  className="user-menu-trigger"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-haspopup="true"
                  aria-expanded={menuOpen}
                >
                  <span className="user-avatar">{user.fullName.charAt(0).toUpperCase()}</span>
                  <span className="user-name">{user.fullName.split(' ')[0]}</span>
                  <ChevronDown size={16} />
                </button>
                {menuOpen && (
                  <div className="user-dropdown" role="menu">
                    <Link to="/dashboard" role="menuitem" onClick={() => setMenuOpen(false)}>
                      <LayoutDashboard size={16} /> Dashboard
                    </Link>
                    <button role="menuitem" onClick={handleLogout}>
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button className="btn btn-outline btn-sm" onClick={() => setLoginOpen(true)}>
                  Login
                </button>
                <button className="btn btn-primary btn-sm" onClick={() => setRegisterOpen(true)}>
                  Register
                </button>
              </>
            )}

            <button
              className="hamburger"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            {!user && (
              <div className="mobile-nav-auth">
                <button className="btn btn-outline btn-md" onClick={() => { setLoginOpen(true); setMobileOpen(false) }}>
                  Login
                </button>
                <button className="btn btn-primary btn-md" onClick={() => { setRegisterOpen(true); setMobileOpen(false) }}>
                  Register
                </button>
              </div>
            )}
            {user && (
              <div className="mobile-nav-auth">
                <Link to="/dashboard" className="btn btn-outline btn-md" onClick={() => setMobileOpen(false)}>
                  <User size={16} /> Dashboard
                </Link>
                <button className="btn btn-primary btn-md" onClick={handleLogout}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </nav>
        )}
      </header>

      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToRegister={() => { setLoginOpen(false); setRegisterOpen(true) }}
      />
      <RegisterModal
        isOpen={registerOpen}
        onClose={() => setRegisterOpen(false)}
        onSwitchToLogin={() => { setRegisterOpen(false); setLoginOpen(true) }}
      />
    </>
  )
}
