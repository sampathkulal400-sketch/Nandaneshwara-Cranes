import { useState } from 'react'
import { useLanguage } from '../LanguageContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()

  const links = [
    { label: 'Home', href: '/' },
    { label: t('nav_about'), href: '/about' },
    { label: t('nav_fleet'), href: '/cranes' },
    { label: 'Our Services', href: '/services' },
    { label: 'Our Work', href: '/work' },
    { label: t('nav_contact'), href: '/contact' },
  ]

  return (
    <header className="site-navbar">
      <div className={`site-navbar-panel${open ? ' is-open' : ''}`}>
        <div className="site-navbar-main">
          <a className="site-navbar-brand" href="/" onClick={() => setOpen(false)}>
            <img src="/images/sn-crane-mark.webp" alt="S.N Crane Service logo" />
          </a>

          <nav className="site-navbar-links" aria-label="Main navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="site-navbar-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        <div
          id="mobile-navigation"
          className="site-navbar-mobile"
          aria-hidden={!open}
          inert={!open}
          style={{ maxHeight: open ? 390 : 0 }}
        >
          <nav aria-label="Mobile navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
