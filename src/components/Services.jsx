import { useLanguage } from '../LanguageContext'

export default function Services() {
  const { t } = useLanguage()

  const SERVICES = [
    {
      title: t('s1_t'),
      desc: t('s1_d'),
      tag: 'Construction'
    },
    {
      title: t('s2_t'),
      desc: t('s2_d'),
      tag: 'Industrial'
    },
    {
      title: t('s3_t'),
      desc: t('s3_d'),
      tag: 'Logistics'
    },
    {
      title: t('s4_t'),
      desc: t('s4_d'),
      tag: 'Shifting'
    },
    {
      title: t('s5_t'),
      desc: t('s5_d'),
      tag: '24/7 Dispatch'
    },
  ]

  return (
    <section id="services" className="sp" style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{
            fontSize: '0.78rem', fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: '#64748B', marginBottom: '0.75rem', display: 'block'
          }}>
            {t('serv_label')}
          </span>

          <h2 style={{
            color: '#0F172A', fontWeight: 800,
            fontSize: 'clamp(1.75rem, 4vw, 2.6rem)', lineHeight: 1.2,
            marginBottom: '1rem', letterSpacing: '-0.02em'
          }}>
            {t('serv_title_1')} {t('serv_title_2')}
          </h2>
          
          <p style={{
            color: '#4B5563', maxWidth: 540, margin: '0 auto', fontSize: '1.025rem',
            lineHeight: 1.7, fontWeight: 400
          }}>
            {t('serv_desc')}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}>
          {SERVICES.map((s, i) => (
            <div key={i} className={`reveal d${(i % 3) + 1}`}
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #E5E7EB',
                borderRadius: 12, padding: '1.6rem',
                cursor: 'default',
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#CBD5E1'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(15,23,42,0.05)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#E5E7EB'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div>
                <span style={{
                  display: 'inline-block',
                  fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.05em',
                  color: '#475569', backgroundColor: '#E2E8F0',
                  padding: '3px 10px', borderRadius: 4, marginBottom: '1rem',
                  textTransform: 'uppercase'
                }}>
                  {s.tag}
                </span>
                <h3 style={{
                  color: '#0F172A', fontWeight: 700,
                  fontSize: '1.1rem', marginBottom: '0.5rem',
                  lineHeight: 1.35
                }}>{s.title}</h3>
                <p style={{ color: '#4B5563', fontSize: '0.925rem', lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}


