import { useLanguage } from '../LanguageContext'

const IMGS = [
  { src: '/images/crane1.jpg', alt: 'S.N Crane Service lifting' },
  { src: '/images/crane3.jpg', alt: 'S.N Crane fleet' },
  { src: '/images/crane4.jpg', alt: 'S.N Cranes lineup' },
  { src: '/images/crane5.jpg', alt: 'S.N Crane in Puttur' },
  { src: '/images/crane7.jpg', alt: 'S.N Crane on site' },
]

export default function Fleet() {
  const { t } = useLanguage()

  return (
    <section id="fleet" className="sp" style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
      <div className="fleet-content">
        
        {/* Header */}
        <div className="fleet-intro">
          <span className="fleet-eyebrow reveal">
            {t('fleet_label')}
          </span>

          <h2 className="fleet-title reveal d1">
            <span className="fleet-title-first">{t('fleet_title_1')}</span>{' '}
            <span className="fleet-title-second">{t('fleet_title_2')}</span>
          </h2>

          <p className="fleet-description reveal d2">
            {t('fleet_desc')}
          </p>
        </div>

        {/* Crane Variations — Clean Cards */}
        <div className="fleet-variants-grid reveal d3">
          {[
            { t: t('fleet_v1_title'), d: t('fleet_v1_desc'), tag: '15 TON CAPACITY' },
            { t: t('fleet_v2_title'), d: t('fleet_v2_desc'), tag: '12 TON CAPACITY' },
            { t: t('fleet_v3_title'), d: t('fleet_v3_desc'), tag: '9 TON CAPACITY' }
          ].map((v, i) => (
            <div key={i} style={{
              backgroundColor: '#F8FAFC',
              border: '1px solid #E5E7EB',
              borderRadius: 12, padding: '1.6rem 1.4rem',
              display: 'flex', flexDirection: 'column', gap: '0.75rem',
              transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#CBD5E1'
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(15,23,42,0.05)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#E5E7EB'
              e.currentTarget.style.boxShadow = 'none'
            }}>
              <div>
                <span style={{
                  fontSize: '0.72rem', fontWeight: 700,
                  color: '#1E293B', backgroundColor: '#E2E8F0',
                  padding: '4px 10px', borderRadius: 6, letterSpacing: '0.05em'
                }}>
                  {v.tag}
                </span>
              </div>
              <div style={{ marginTop: 4 }}>
                <h3 style={{ color: '#0F172A', fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.35rem' }}>{v.t}</h3>
                <p style={{ color: '#64748B', fontSize: '0.9rem', margin: 0, lineHeight: 1.5 }}>{v.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="fleet-gallery-grid">
          {IMGS.map((img, i) => {
            return (
              <div
                key={img.src}
                className={`fleet-gallery-card${img.src === '/images/crane3.jpg' ? ' mobile-only-photo' : ''} reveal d${(i % 3) + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  className="fleet-gallery-image"
                />
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="fleet-cta reveal d3">
          <a href="/contact" className="btn-primary" style={{ fontSize: '0.9rem', padding: '12px 28px' }}>
            {t('book_crane')}
          </a>
        </div>

      </div>
    </section>
  )
}


