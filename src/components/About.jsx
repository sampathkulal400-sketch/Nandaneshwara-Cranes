import { useLanguage } from '../LanguageContext'

export default function About() {
  const { t } = useLanguage()

  const POINTS = [
    t('point_1'),
    t('point_2'),
    t('point_3'),
    t('point_4'),
  ]

  const STATS = [
    { num: '7',   label: t('stat_cranes') },
    { num: '10+', label: t('stat_years') },
  ]

  return (
    <section id="about" className="sp" style={{ backgroundColor: '#F9FAFB', color: '#0F172A', borderTop: '1px solid #E5E7EB', borderBottom: '1px solid #E5E7EB' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          
          <span className="reveal" style={{
            fontSize: '0.78rem', fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: '#64748B', marginBottom: '0.75rem', display: 'block'
          }}>
            {t('about_label')}
          </span>

          <h2 className="reveal d1" style={{
            color: '#0F172A', fontWeight: 800, lineHeight: 1.2,
            fontSize: 'clamp(1.75rem, 4vw, 2.6rem)', marginBottom: '1.5rem',
            letterSpacing: '-0.02em', maxWidth: 680
          }}>
            {t('about_title_1')} {t('about_title_2')}
          </h2>

          <div className="reveal d2" style={{ maxWidth: 680, marginBottom: '2.5rem' }}>
            <p style={{ color: '#4B5563', lineHeight: 1.75, marginBottom: '1rem', fontSize: '1.025rem', fontWeight: 400 }}>
              {t('about_p1')}
            </p>
            <p style={{ color: '#4B5563', lineHeight: 1.75, fontSize: '1.025rem', fontWeight: 400 }}>
              {t('about_p2')}
            </p>
          </div>

          {/* Stat callout boxes */}
          <div className="reveal d2" style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem',
            marginBottom: '3rem', width: '100%', maxWidth: 460
          }}>
            {STATS.map(s => (
              <div key={s.label} style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: 12, padding: '1.4rem 1rem',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
              }}>
                <span style={{
                  color: '#0F172A', fontWeight: 800,
                  fontSize: 'clamp(2.2rem, 5vw, 2.75rem)', lineHeight: 1, margin: 0
                }}>{s.num}</span>
                <span style={{
                  color: '#64748B', fontSize: '0.825rem', fontWeight: 600,
                  textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 8
                }}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Points list */}
          <div className="reveal d3" style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem', width: '100%', textAlign: 'left'
          }}>
            {POINTS.map((p, idx) => (
              <div key={idx} style={{
                fontSize: '0.925rem', fontWeight: 500, color: '#334155',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: 10, padding: '1rem 1.25rem',
                display: 'flex', alignItems: 'center', gap: '12px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.02)'
              }}>
                <span style={{
                  color: '#2563EB', backgroundColor: '#EFF6FF',
                  width: 24, height: 24, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700, flexShrink: 0
                }}>✓</span>
                <span>{p}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}


