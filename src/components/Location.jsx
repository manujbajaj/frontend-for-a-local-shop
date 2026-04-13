import './Location.css'

export default function Location() {
  return (
    <section className="section location" id="location">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '48px' }}>
          <p className="section-eyebrow">Find Us</p>
          <h2 className="section-title section-title--light">Visit Our Store</h2>
          <div className="divider" style={{ margin: '0 auto 16px' }} />
          <p className="section-subtitle section-subtitle--light" style={{ margin: '0 auto' }}>
            Easily accessible from all areas of Kashipur. Come visit us or send a WhatsApp to place your order.
          </p>
        </div>

        <div className="location__layout">
          {/* Map */}
          <div className="location__map-wrap">
            <iframe
              title="Bajaj Confectionary Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3492.2!2d78.9559!3d29.2129!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1681000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="location__map-overlay">
              <div className="location__map-pin">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                Bajaj Confectionary
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div className="location__info">
            <div className="location__info-card">
              <h3 className="location__info-title">Store Information</h3>

              <div className="location__info-item">
                <div className="location__info-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <span className="location__info-label">Address</span>
                  <span className="location__info-value">Near [Landmark], Bazpur Road,<br />Kashipur, Uttarakhand – 244713</span>
                </div>
              </div>

              <div className="location__info-item">
                <div className="location__info-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <span className="location__info-label">Business Hours</span>
                  <span className="location__info-value">Thu-Tue, 10 AM – 8 PM</span>
                  <span className="location__info-note">Wednesday: Closed</span>
                </div>
              </div>

              <div className="location__info-item">
                <div className="location__info-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.5 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.41 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.69a16 16 0 006.29 6.29l1.06-1.06a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <div>
                  <span className="location__info-label">Phone</span>
                  <a href="tel:+919927405796" className="location__info-value location__info-link">
                    +91-XXXXXXXXXX
                  </a>
                </div>
              </div>

              <div className="location__info-actions">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=29.2129,78.9559"
                  target="_blank" rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                  </svg>
                  Get Directions
                </a>
                <a
                  href="https://wa.me/919927405796?text=Hello%20Bajaj%20Confectionary%2C%20I%20want%20to%20visit%20your%20store."
                  target="_blank" rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
