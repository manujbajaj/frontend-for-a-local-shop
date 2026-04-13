import { useEffect } from 'react'
import './Contact.css'

const CONTACT_METHODS = [
  {
    id: 'whatsapp',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    label: 'WhatsApp',
    value: '+91-XXXXXXXXXX',
    sub: 'Tap to open a chat instantly',
    href: 'https://wa.me/919927405796?text=Hello%20Bajaj%20Confectionary%2C%20I%20would%20like%20to%20enquire%20about%20wholesale%20pricing.',
    color: '#25D366',
    btnLabel: 'Open WhatsApp',
    btnClass: 'btn-whatsapp',
  },
  {
    id: 'phone',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.41 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.69a16 16 0 006.29 6.29l1.06-1.06a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: 'Phone Call',
    value: '+91-9927405796',
    sub: 'Available Thu-Tue, 10 AM – 8 PM',
    href: 'tel:+919927405796',
    color: '#F4A423',
    btnLabel: 'Call Now',
    btnClass: 'btn-primary',
  },
]

const INFO_ITEMS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: 'Address',
    value: 'Near [Landmark], Bazpur Road, Kashipur, Uttarakhand – 244713',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Business Hours',
    value: 'Thursday – Tuesday: 10:00 AM to 8:00 PM\n Wednesday: Closed',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
      </svg>
    ),
    label: 'Business Type',
    value: 'Wholesale Distributor — FMCG & General Store\n2500+ Products across 17 Categories',
  },
]

export default function Contact() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="contact-page">
      {/* Hero banner */}
      <div className="contact-hero">
        <div className="contact-hero__bg" />
        <div className="container contact-hero__content">
          <p className="section-eyebrow" style={{ textAlign: 'center' }}>Get In Touch</p>
          <h1 className="contact-hero__title">Contact Us</h1>
          <p className="contact-hero__sub">
            Reach us directly on WhatsApp or Phone — no forms, no delays.
            We're here Thu-Tue, 10 AM – 8 PM.
          </p>
        </div>
      </div>

      {/* Contact Methods */}
      <section className="section contact-section">
        <div className="container">
          <div className="contact-methods">
            {CONTACT_METHODS.map((method) => (
              <div key={method.id} className="contact-card" style={{ '--method-color': method.color }}>
                <div className="contact-card__icon-wrap">
                  <div className="contact-card__icon">{method.icon}</div>
                </div>
                <div className="contact-card__body">
                  <p className="contact-card__label">{method.label}</p>
                  <p className="contact-card__value">{method.value}</p>
                  <p className="contact-card__sub">{method.sub}</p>
                </div>
                <a href={method.href} target={method.id === 'whatsapp' ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className={`btn ${method.btnClass} contact-card__btn`}>
                  {method.btnLabel}
                </a>
              </div>
            ))}
          </div>

          {/* Info Grid */}
          <div className="contact-info-grid">
            {INFO_ITEMS.map(({ icon, label, value }) => (
              <div key={label} className="contact-info-card">
                <div className="contact-info-card__icon">{icon}</div>
                <div>
                  <p className="contact-info-card__label">{label}</p>
                  <p className="contact-info-card__value" style={{ whiteSpace: 'pre-line' }}>{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Note box */}
          <div className="contact-note">
            <div className="contact-note__icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div>
              <p className="contact-note__title">How to place a wholesale order</p>
              <p className="contact-note__body">
                Simply send us a WhatsApp message or give us a call with your requirements — 
                product name, quantity, and your location. We'll get back to you with pricing 
                and availability right away. No online forms, no booking system — just direct 
                personal service.
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="contact-map-wrap">
            <iframe
              title="Bajaj Confectionary Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3492.2!2d78.9559!3d29.2129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1681000000000!5m2!1sen!2sin"
              width="100%" height="100%"
              style={{ border: 0 }}
              allowFullScreen="" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
