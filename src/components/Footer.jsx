import { useLanguage } from '../LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer style={{
      backgroundColor: '#0F172A',
      color: '#F8FAFC',
      borderTop: '1px solid #1E293B',
      padding: '3rem 1.4rem 7.5rem',
    }}
    className="md:pb-12">
      <div style={{
        maxWidth: 1400, margin: '0 auto',
        display: 'flex', flexWrap: 'wrap',
        alignItems: 'center', justifyContent: 'space-between',
        gap: '1.5rem',
      }}>
        <div>
          <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: '1.15rem', display: 'block', letterSpacing: '-0.01em' }}>
            S.N Crane Service
          </span>
          <p style={{ color: '#94A3B8', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 3 }}>
            Puttur &amp; Surrounding Regions
          </p>
        </div>

        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '1.75rem' }}>
          {[
            ['#about', t('nav_about')],
            ['#fleet', t('nav_fleet')],
            ['#services', t('nav_services')],
            ['#contact', t('nav_contact')]
          ].map(([h,l]) => (
            <a key={h} href={h}
              style={{
                color: '#CBD5E1', textDecoration: 'none',
                fontSize: '0.875rem', fontWeight: 500,
                transition: 'color 0.15s ease'
              }}
              onMouseEnter={e => e.target.style.color = '#FFFFFF'}
              onMouseLeave={e => e.target.style.color = '#CBD5E1'}>
              {l}
            </a>
          ))}
        </nav>

        <div style={{ textAlign: 'center', width: '100%', marginTop: '1rem', borderTop: '1px solid #1E293B', paddingTop: '1.5rem' }}>
          <p style={{ color: '#94A3B8', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} S.N Crane Service Puttur. All rights reserved.
          </p>
          <p style={{ color: '#64748B', fontSize: '0.8rem', marginTop: 4 }}>
            Built by <a href="https://optqvo.vercel.app/" target="_blank" rel="noreferrer" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: 600 }}>Optqvo</a>
          </p>
        </div>
      </div>
    </footer>
  )
}


