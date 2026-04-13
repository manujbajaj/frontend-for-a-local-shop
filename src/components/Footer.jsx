import { Link } from 'react-router-dom'
import './Footer.css'

const QUICK_LINKS = [
  { label: 'Home', to: '/', hash: '' },
  { label: 'Products', to: '/#products', hash: 'products' },
  { label: 'About Us', to: '/#about', hash: 'about' },
  { label: 'Location', to: '/#location', hash: 'location' },
  { label: 'Contact Us', to: '/contact', hash: '' },
]

const CATEGORIES = [
  'Biscuits & Snacks', 'Beverages & Drinks', 'Soaps & Bathing',
  'Shampoos & Hair Care', 'Tea & Coffee', 'Spices & Masala',
  'Home Care', 'Personal Care', 'Baby Care',
]

export default function Footer() {
  const handleHashNav = (e, hash) => {
    if (hash && window.location.pathname === '/') {
      e.preventDefault()
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-icon">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <rect width="30" height="30" rx="8" fill="#F4A423"/>
                  <text x="15" y="22" textAnchor="middle" fontSize="16" fontWeight="800"
                    fontFamily="Montserrat,sans-serif" fill="#0D1B2A">B</text>
                </svg>
              </div>
              <div>
                <span className="footer__logo-name">Bajaj Confectionary</span>
                <span className="footer__logo-tag">M/S Bajaj Confectionary</span>
              </div>
            </div>
            <p className="footer__brand-desc">
              Wholesale Distributors Since Decades. Serving retailers and kirana stores
              across Kashipur and the Kumaon region with 2500+ products at competitive prices.
            </p>
            <div className="footer__social">
              <a href="https://wa.me/919927405796" target="_blank" rel="noopener noreferrer"
                className="footer__social-btn footer__social-btn--wa" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a href="tel:+919927405796" className="footer__social-btn footer__social-btn--ph" aria-label="Call">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.41 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.69a16 16 0 006.29 6.29l1.06-1.06a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__links">
              {QUICK_LINKS.map(({ label, to, hash }) => (
                <li key={label}>
                  <a href={to} className="footer__link"
                    onClick={(e) => handleHashNav(e, hash)}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="footer__col">
            <h4 className="footer__col-title">Categories</h4>
            <ul className="footer__links">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <a href="/#products" className="footer__link"
                    onClick={(e) => handleHashNav(e, 'products')}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact Info</h4>
            <div className="footer__contact-list">
              <div className="footer__contact-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Near [Landmark], Bazpur Road,<br/>Kashipur, Uttarakhand – 244713</span>
              </div>
              <div className="footer__contact-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.41 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.69a16 16 0 006.29 6.29l1.06-1.06a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                </svg>
                <a href="tel:+919927405796" className="footer__link">+91-XXXXXXXXXX</a>
              </div>
              <div className="footer__contact-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>Thu-Tue, 10 AM – 8 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} M/S Bajaj Confectionary. All rights reserved. | Kashipur, Uttarakhand
          </p>
          <p className="footer__tagline">Wholesale Distributors Since Decades</p>
        </div>
      </div>
    </footer>
  )
}
