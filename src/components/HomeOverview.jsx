import { useLanguage } from '../LanguageContext'

const WORK_IMAGES = [
  { src: '/images/crane4.webp', alt: 'S.N Crane Service fleet in Puttur' },
  { src: '/images/crane1.webp', alt: 'S.N crane lifting at a Puttur work site' },
  { src: '/images/crane7.webp', alt: 'S.N Crane Service working at a building site' },
]

export default function HomeOverview() {
  const { t } = useLanguage()
  const services = [
    { title: t('s1_t'), description: t('s1_d') },
    { title: t('s2_t'), description: t('s2_d') },
    { title: t('s3_t'), description: t('s3_d') },
  ]

  return (
    <main>
      <section className="home-about-preview">
        <div className="home-about-inner">
          <img className="home-about-photo" src="/images/crane5.webp" alt="S.N Crane Service crane at a Puttur work site" loading="lazy" />
          <div className="home-about-copy">
            <span className="home-eyebrow">{t('about_label')}</span>
            <h2>{t('about_title_1')} {t('about_title_2')}</h2>
            <p>{t('about_p1')}</p>
            <a href="/about" className="home-text-link">Learn about S.N Crane Service <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="home-services-preview">
        <div className="home-section-heading">
          <div>
            <span className="home-eyebrow">{t('serv_label')}</span>
            <h2>Crane support for the work ahead</h2>
          </div>
          <a href="/services" className="home-text-link">Explore services <span aria-hidden="true">→</span></a>
        </div>
        <div className="home-service-grid">
          {services.map((service, index) => (
            <article className="home-service-item" key={service.title}>
              <span className="home-service-number">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-work-preview">
        <div className="home-section-heading">
          <div>
            <span className="home-eyebrow">Our Work</span>
            <h2>Our cranes at work</h2>
          </div>
          <a href="/work" className="home-text-link">View our work <span aria-hidden="true">→</span></a>
        </div>
        <div className="home-photo-grid">
          {WORK_IMAGES.map((image) => (
            <a href="/work" key={image.src} aria-label={`View work gallery: ${image.alt}`}>
              <img src={image.src} alt={image.alt} loading="lazy" />
            </a>
          ))}
        </div>
      </section>

      <section className="home-contact-prompt">
        <div>
          <span className="home-eyebrow">Puttur &amp; nearby areas</span>
          <h2>Have a lift to plan?</h2>
          <p>Tell us about your site and the work you need done. We’re available day and night.</p>
        </div>
        <a href="/contact" className="home-contact-link">Contact our team <span aria-hidden="true">→</span></a>
      </section>
    </main>
  )
}
