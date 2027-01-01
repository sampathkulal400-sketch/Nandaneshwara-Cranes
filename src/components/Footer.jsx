import { useLanguage } from '../LanguageContext'

const PHONE_NUMBERS = [
  ['72598 71285', '7259871285'],
  ['95350 19402', '9535019402'],
  ['94813 79134', '9481379134'],
  ['99026 48298', '9902648298'],
]

export default function Footer() {
  const { t } = useLanguage()
  const links = [
    ['/', 'Home'],
    ['/services', 'Our Services'],
    ['/work', 'Our Work'],
    ['/about', t('nav_about')],
    ['/contact', t('nav_contact')],
  ]

  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <div className="site-footer-logo">
            <img src="/images/sn-crane-mark.webp" alt="S.N Crane Service logo" />
          </div>
          <p>{t('footer_desc')}</p>
        </div>

        <nav className="site-footer-explore" aria-label="Explore">
          <h2>Explore</h2>
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>

        <div className="site-footer-contact">
          <h2>Contact S.N Crane Service</h2>
          <div className="site-footer-phones">
            {PHONE_NUMBERS.map(([display, number]) => (
              <a key={number} href={`tel:+91${number}`}>+91 {display}</a>
            ))}
          </div>
          <p className="site-footer-area">Puttur and nearby areas</p>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>© {new Date().getFullYear()} S.N Crane Service Puttur. All rights reserved.</p>
        <p>Managed by <a href="https://elostara.vercel.app/" target="_blank" rel="noreferrer">Elostara Solutions</a></p>
      </div>
    </footer>
  )
}
