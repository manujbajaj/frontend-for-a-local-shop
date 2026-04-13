import './Hero.css'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const STATS = [
  { value: '2500+', label: 'Products' },
  { value: 'Wholesale', label: 'Pricing' },
  { value: '17+', label: 'Categories' },
  { value: 'Trusted', label: 'Distributor' },
]

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
    }
    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  const handleBrowse = (e) => {
    e.preventDefault()
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" ref={heroRef}>
      {/* Background elements */}
      <div className="hero__bg">
        <div className="hero__circle hero__circle--1" />
        <div className="hero__circle hero__circle--2" />
        <div className="hero__dots" />
      </div>

      <div className="container hero__content">
        <div className="hero__text animate-fade-up">
          <div className="badge badge-accent mb-4" style={{ animationDelay: '0.1s' }}>
            <span className="badge__dot" />
            Kashipur's Most Trusted Wholesaler
          </div>

          <h1 className="hero__title">
            Your One-Stop<br />
            <span className="hero__title-accent">Wholesale</span> Partner
          </h1>

          <p className="hero__subtitle">
            M/S Bajaj Confectionary — supplying 2500+ FMCG products including biscuits, beverages,
            personal care, tobacco, and more at the best wholesale prices in Kashipur, Uttarakhand.
          </p>

          <div className="hero__actions">
            <a href="#products" className="btn btn-primary btn-lg" onClick={handleBrowse}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
              </svg>
              Browse Products
            </a>
            <a
              href="https://wa.me/919927405796?text=Hello%20Bajaj%20Confectionary%2C%20I%20would%20like%20to%20enquire%20about%20wholesale%20pricing."
              target="_blank" rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="hero__stats">
          {STATS.map(({ value, label }, i) => (
            <div key={label} className="hero__stat" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
              <span className="hero__stat-value">{value}</span>
              <span className="hero__stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero__scroll-cue">
        <span>Scroll to explore</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
