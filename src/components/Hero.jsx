import { useLanguage } from '../LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="hero-section" style={{
      backgroundColor: '#FFFFFF',
      padding: '7rem clamp(1.25rem, 4vw, 4.5rem) 2rem',
      position: 'relative',
      overflow: 'hidden',
      minHeight: 'clamp(580px, 82vh, 840px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: 1400, margin: '0 auto', width: '100%',
        alignItems: 'center'
      }} className="hero-grid">
        
        {/* Text Content Column */}
        <div className="hero-copy" style={{ zIndex: 2 }}>
          {/* Badge */}
          <div className="badge-subtle" style={{ marginBottom: '1.5rem' }}>
            <span>{t('hero_badge')}</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)',
            fontWeight: 700, lineHeight: 1.02, margin: 0,
            color: '#0F172A', letterSpacing: '-0.045em'
          }}>
            <span style={{ display: 'block' }}>{t('hero_title_1')}</span>
            <span style={{ display: 'block', color: '#2563EB' }}>{t('hero_title_2')}</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.2rem)',
            color: '#4B5563', marginTop: '1.35rem', marginBottom: '2rem',
            maxWidth: 560, lineHeight: 1.7, fontWeight: 400
          }}>
            {t('hero_desc')}
          </p>

          <div className="hero-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button 
              onClick={() => window.dispatchEvent(new Event('openContactModal'))} 
              className="btn-primary"
              style={{ padding: '12px 28px', fontSize: '0.95rem' }}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              {t('call_whatsapp')}
            </button>
            <a href="/cranes" className="btn-secondary" style={{ padding: '12px 26px', fontSize: '0.95rem' }}>
              {t('nav_fleet')}
            </a>
          </div>
          <a className="hero-phone-link" href="tel:+917259871285">Call +91 72598 71285</a>
        </div>

        {/* Image Showcase Column */}
        <div className="hero-image" style={{ position: 'relative' }}>
          <div style={{
            position: 'relative',
            borderRadius: 6,
            overflow: 'hidden',
            border: '1px solid #E5E7EB',
            backgroundColor: '#F1F5F9',
            boxShadow: '0 18px 40px rgba(15, 23, 42, 0.1)',
            aspectRatio: '1.35/1',
            width: '100%'
          }}>
            <img src="/images/crane1.webp" alt="S.N Crane Service crane at work" fetchPriority="high" decoding="async" style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'
            }} />
          </div>
        </div>

      </div>
      <div className="hero-stats" style={{ maxWidth: 1400, margin: 'clamp(2.5rem, 5vw, 4.5rem) auto 0', width: '100%', display: 'grid', borderTop: '1px solid #E5E7EB', paddingTop: '1.5rem', gap: '1.25rem' }}>
        {[
          { value: '7', label: t('stat_cranes') },
          { value: '10+', label: t('stat_years') },
          { value: '24/7', label: t('hero_availability') },
        ].map((stat) => (
          <div key={stat.label} style={{ borderLeft: '2px solid #2563EB', paddingLeft: '1rem' }}>
            <div style={{ color: '#0F172A', fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)', fontWeight: 700, lineHeight: 1.1 }}>{stat.value}</div>
            <div style={{ color: '#64748B', fontSize: '0.85rem', marginTop: '0.35rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

