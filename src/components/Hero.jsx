import { useState, useEffect } from 'react'
import { useLanguage } from '../LanguageContext'

const SLIDES = [
  { src: '/images/crane1.jpg', alt: 'S.N Crane Service lifting' },
  { src: '/images/crane3.jpg', alt: 'S.N Crane fleet' },
  { src: '/images/crane4.jpg', alt: 'S.N Cranes at work' },
]

export default function Hero() {
  const [cur, setCur] = useState(0)
  const { t } = useLanguage()

  useEffect(() => {
    const timer = setInterval(() => setCur(c => (c + 1) % SLIDES.length), 5500)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" style={{
      backgroundColor: '#FFFFFF',
      padding: '7rem 1.25rem 4rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1fr',
        gap: '3rem', alignItems: 'center'
      }} className="lg:grid-cols-12">
        
        {/* Text Content Column */}
        <div className="afu lg:col-span-6" style={{ zIndex: 2 }}>
          {/* Badge */}
          <div className="badge-subtle" style={{ marginBottom: '1.5rem' }}>
            <span>📍 {t('hero_badge')}</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
            fontWeight: 800, lineHeight: 1.15, margin: 0,
            color: '#0F172A', letterSpacing: '-0.025em'
          }}>
            {t('hero_title_1')} {t('hero_title_2')}
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.125rem)',
            color: '#4B5563', marginTop: '1.25rem', marginBottom: '2.25rem',
            maxWidth: 520, lineHeight: 1.7, fontWeight: 400
          }}>
            {t('hero_desc')}
          </p>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button 
              onClick={() => window.dispatchEvent(new Event('openContactModal'))} 
              className="btn-primary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              {t('call_whatsapp')}
            </button>
            <a href="#fleet" className="btn-secondary">
              {t('nav_fleet')}
            </a>
          </div>
        </div>

        {/* Image Showcase Column */}
        <div className="afu a2 lg:col-span-6" style={{ position: 'relative' }}>
          <div style={{
            position: 'relative',
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid #E5E7EB',
            backgroundColor: '#F8FAFC',
            boxShadow: '0 12px 32px rgba(15, 23, 42, 0.08)',
            aspectRatio: '4/3',
            width: '100%'
          }}>
            {SLIDES.map((s, i) => (
              <div key={s.src} style={{
                position: 'absolute', inset: 0,
                opacity: i === cur ? 1 : 0,
                transition: 'opacity 1s ease-in-out',
              }}>
                <img src={s.src} alt={s.alt} style={{
                  width: '100%', height: '100%', objectFit: 'cover'
                }} />
              </div>
            ))}

            {/* Slide dots */}
            <div style={{
              position: 'absolute', bottom: '1rem', right: '1rem', zIndex: 10,
              display: 'flex', gap: 6, backgroundColor: 'rgba(255,255,255,0.85)',
              backdropFilter: 'blur(8px)', padding: '6px 12px', borderRadius: 9999,
              border: '1px solid rgba(229,231,235,0.8)'
            }}>
              {SLIDES.map((_, i) => (
                <button key={i} onClick={() => setCur(i)} aria-label={`Image ${i + 1}`}
                  style={{
                    border: 'none', cursor: 'pointer', padding: 0,
                    background: 'transparent', minHeight: 0, height: 8,
                    display: 'flex', alignItems: 'center'
                  }}>
                  <div style={{
                    borderRadius: 50,
                    transition: 'all 0.3s ease',
                    width: i === cur ? 20 : 6, height: 6,
                    backgroundColor: i === cur ? '#0F172A' : '#94A3B8',
                  }} />
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

