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
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="reveal" style={{
            fontSize: '0.78rem', fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: '#64748B', marginBottom: '0.75rem', display: 'block'
          }}>
            {t('fleet_label')}
          </span>

          <h2 className="reveal d1" style={{
            color: '#0F172A', fontWeight: 800,
            fontSize: 'clamp(1.75rem, 4vw, 2.6rem)', lineHeight: 1.2,
            marginBottom: '1rem', letterSpacing: '-0.02em'
          }}>
            {t('fleet_title_1')} {t('fleet_title_2')}
          </h2>

          <p className="reveal d2" style={{
            color: '#4B5563', maxWidth: 560, margin: '0 auto', fontSize: '1.025rem',
            lineHeight: 1.7, fontWeight: 400
          }}>
            {t('fleet_desc')}
          </p>
        </div>

        {/* Crane Variations — Clean Cards */}
        <div className="reveal d3" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem', marginBottom: '3.5rem',
        }}>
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

        {/* Mobile Grid */}
        <div className="md:hidden" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {IMGS.map((img, i) => (
            <div key={img.src} className={`reveal d${(i % 3) + 1}`}
              style={{
                borderRadius: 12, overflow: 'hidden', backgroundColor: '#F8FAFC',
                border: '1px solid #E5E7EB'
              }}>
              <img src={img.src} alt={img.alt} loading={i > 1 ? 'lazy' : 'eager'} className="full-img" />
            </div>
          ))}
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid" style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'auto auto',
          gap: '1.25rem',
        }}>
          {IMGS.map((img, i) => {
            const isFull = i === 4;
            const isWide = i === 0 || i === 3;
            return (
              <div key={img.src} className={`reveal d${(i % 3) + 1}`}
                style={{
                  borderRadius: 12, overflow: 'hidden', backgroundColor: '#F8FAFC',
                  border: '1px solid #E5E7EB',
                  gridColumn: isFull ? 'span 3' : (isWide ? 'span 2' : 'span 1'),
                  aspectRatio: isFull ? '21/9' : (isWide ? '16/9' : '4/5'),
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(15,23,42,0.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = 'none'
                }}>
                <img src={img.src} alt={img.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="reveal d3" style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href="#contact" className="btn-primary" style={{ fontSize: '0.9rem', padding: '12px 28px' }}>
            {t('book_crane')}
          </a>
        </div>

      </div>
    </section>
  )
}


