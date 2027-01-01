import { useLanguage } from '../LanguageContext'

export default function AboutPage() {
  const { t } = useLanguage()
  const points = [t('point_1'), t('point_2'), t('point_3'), t('point_4')]

  return (
    <main>
      <section className="about-page-banner">
        <div className="about-page-banner-inner">
          <p className="about-breadcrumb"><a href="/">Home</a><span aria-hidden="true">»</span>About Us</p>
          <span className="about-eyebrow">S.N Crane Service · Puttur</span>
          <h1>Local crane service, built on experience.</h1>
          <p className="about-banner-copy">{t('hero_desc')}</p>
        </div>
      </section>

      <section className="about-page-story">
        <div className="about-page-photo">
          <img src="/images/crane7.webp" alt="S.N Crane Service supporting a building project in Puttur" />
        </div>
        <div className="about-page-copy">
          <span className="about-eyebrow">About our company</span>
          <h2>{t('about_title_1')} {t('about_title_2')}</h2>
          <p>{t('about_p1')}</p>
          <p>{t('about_p2')}</p>

          <div className="about-page-stats" aria-label="Company details">
            <div><strong>7</strong><span>{t('stat_cranes')}</span></div>
            <div><strong>10+</strong><span>{t('stat_years')}</span></div>
            <div><strong>24/7</strong><span>{t('hero_availability')}</span></div>
          </div>

          <ul className="about-page-points">
            {points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <a href="/contact" className="btn-primary about-page-cta">Contact our team</a>
        </div>
      </section>
    </main>
  )
}
