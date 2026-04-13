import './About.css'

const USPS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
      </svg>
    ),
    title: 'Vast Product Range',
    desc: 'Over 2500 SKUs covering every category — from daily FMCG essentials to specialty items.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
      </svg>
    ),
    title: 'Competitive Wholesale Pricing',
    desc: 'Direct from distributors — you get the best rates available in the region.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    title: 'Bulk Availability',
    desc: 'Consistent stock levels so retailers never face shortages during peak seasons.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    title: 'Trusted by Hundreds',
    desc: 'Long-term relationships with kirana stores, retailers, and small businesses across Kashipur.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Fast Order Processing',
    desc: 'Place your order via WhatsApp and have it ready for pickup or delivery quickly.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: 'Prime Location',
    desc: 'Centrally located on Bazpur Road, Kashipur — easily accessible for all retailers.',
  },
]

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__layout">
          {/* Left: Text */}
          <div className="about__left">
            <p className="section-eyebrow">About Us</p>
            <h2 className="section-title">
              Kashipur's Trusted<br />Wholesale Partner
            </h2>
            <div className="divider" />
            <p className="about__body">
              M/S Bajaj Confectionary has been serving the retail and trade community of
              Kashipur and the surrounding Uttarakhand region for decades. What started as a
              small neighbourhood shop has grown into one of the region's most well-stocked
              wholesale distributors of FMCG goods.
            </p>
            <p className="about__body">
              Our store on Bazpur Road stocks over <strong>2500+ products</strong> across 17+
              categories — from everyday biscuits and beverages to personal care, tobacco, and
              home essentials. We pride ourselves on competitive pricing, reliable stock, and
              the personal relationships we've built with hundreds of kirana store owners,
              retailers, and small businesses across the district.
            </p>
            <div className="about__highlights">
              <div className="about__highlight">
                <span className="about__highlight-num">2500+</span>
                <span className="about__highlight-label">Products in Stock</span>
              </div>
              <div className="about__highlight">
                <span className="about__highlight-num">17+</span>
                <span className="about__highlight-label">Product Categories</span>
              </div>
              <div className="about__highlight">
                <span className="about__highlight-num">100s</span>
                <span className="about__highlight-label">Satisfied Retailers</span>
              </div>
            </div>
          </div>

          {/* Right: USP Grid */}
          <div className="about__right">
            <div className="usp-grid">
              {USPS.map(({ icon, title, desc }) => (
                <div key={title} className="usp-card">
                  <div className="usp-card__icon">{icon}</div>
                  <div>
                    <h4 className="usp-card__title">{title}</h4>
                    <p className="usp-card__desc">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
