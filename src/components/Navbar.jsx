import { useState } from 'react'
import { useLanguage } from '../LanguageContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()

  const LINKS = [
    { label: t('nav_about'),   href: '#about'    },
    { label: t('nav_fleet'),   href: '#fleet'    },
    { label: t('nav_services'),href: '#services' },
    { label: t('nav_contact'), href: '#contact'  },
  ]

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      backgroundColor: 'rgba(255, 255, 255, 0.92)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid #E5E7EB',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0.85rem 1.25rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Brand Logo */}
        <a href="#home" style={{ textDecoration: 'none' }} onClick={() => setOpen(false)}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{
              fontWeight: 800, fontSize: '1.2rem',
              letterSpacing: '-0.01em', color: '#0F172A', lineHeight: 1.15
            }}>
              S.N Crane Service
            </span>
            <span style={{
              fontSize: '0.72rem', color: '#64748B', fontWeight: 600,
              textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 2
            }}>
              Puttur
            </span>
          </div>
        </a>

        {/* Desktop Links & Actions */}
        <div className="hidden md:flex" style={{ gap: '2rem', alignItems: 'center' }}>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} style={{
              color: '#334155', textDecoration: 'none',
              fontSize: '0.9rem', fontWeight: 500,
              transition: 'color 0.15s ease',
            }}
            onMouseEnter={e => e.target.style.color = '#0F172A'}
            onMouseLeave={e => e.target.style.color = '#334155'}>
              {l.label}
            </a>
          ))}
          <button 
            onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
            className="btn-secondary"
            style={{ 
              fontSize: '0.8rem', padding: '6px 14px', minHeight: 38
            }}
          >
            {lang === 'en' ? 'ಕನ್ನಡ' : 'ENG'}
          </button>
          <button 
            onClick={() => window.dispatchEvent(new Event('openContactModal'))} 
            className="btn-primary"
            style={{ fontSize: '0.85rem', padding: '8px 20px', minHeight: 40 }}
          >
            {t('call_now')}
          </button>
        </div>

        {/* Mobile Toggle & Lang */}
        <div className="md:hidden" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
            className="btn-secondary"
            style={{ 
              fontSize: '0.75rem', padding: '4px 10px', minHeight: 34
            }}
          >
            {lang === 'en' ? 'ಕನ್ನಡ' : 'ENG'}
          </button>
          <button onClick={() => setOpen(!open)} style={{
            background: 'none', border: 'none', color: '#0F172A',
            cursor: 'pointer', padding: '0.4rem',
            minHeight: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className="md:hidden" style={{
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
        transition: 'max-height 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        maxHeight: open ? 260 : 0,
        borderBottom: open ? '1px solid #E5E7EB' : 'none',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '0.5rem 1.25rem 1.25rem' }}>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              color: '#1E293B', textDecoration: 'none',
              fontSize: '0.95rem', fontWeight: 500,
              padding: '0.75rem 0',
              borderBottom: '1px solid #F1F5F9',
              minHeight: 44, display: 'flex', alignItems: 'center'
            }}>
              {l.label}
            </a>
          ))}
          <button 
            onClick={() => { setOpen(false); window.dispatchEvent(new Event('openContactModal')) }}
            className="btn-primary"
            style={{ marginTop: '1rem', width: '100%' }}
          >
            {t('call_now')}
          </button>
        </div>
      </div>
    </header>
  )
}

