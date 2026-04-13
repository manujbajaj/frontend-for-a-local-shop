import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Header.css'

const NAV_LINKS = [
  { label: 'Home',     to: '/',         hash: '' },
  { label: 'Products', to: '/#products', hash: 'products' },
  { label: 'About',    to: '/#about',   hash: 'about' },
  { label: 'Location', to: '/#location',hash: 'location' },
]

export default function Header() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [location])

  const handleHashNav = (e, hash) => {
    if (hash && location.pathname === '/') {
      e.preventDefault()
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        {/* Logo */}
        <Link to="/" className="header__logo">
          <div className="header__logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="7" fill="#F4A423"/>
              <text x="14" y="20" textAnchor="middle" fontSize="14" fontWeight="800"
                fontFamily="Montserrat,sans-serif" fill="#0D1B2A">B</text>
            </svg>
          </div>
          <div className="header__logo-text">
            <span className="header__logo-name">Bajaj Confectionary</span>
            <span className="header__logo-tagline">Wholesale Distributors Since Decades</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="header__nav">
          {NAV_LINKS.map(({ label, to, hash }) => (
            <a
              key={label}
              href={to}
              className="header__nav-link"
              onClick={(e) => handleHashNav(e, hash)}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="header__actions">
          <Link to="/contact" className="btn btn-primary header__cta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.41 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.69a16 16 0 006.29 6.29l1.06-1.06a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            Contact Us
          </Link>

          {/* Hamburger */}
          <button
            className={`header__hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`header__mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(({ label, to, hash }) => (
          <a
            key={label}
            href={to}
            className="header__mobile-link"
            onClick={(e) => handleHashNav(e, hash)}
          >
            {label}
          </a>
        ))}
        <Link to="/contact" className="btn btn-primary header__mobile-cta" onClick={() => setMenuOpen(false)}>
          Contact Us
        </Link>
      </div>
    </header>
  )
}
