/* Work gallery using the crane photos included in public/images. */

const IMGS = [
  { src:'/images/crane1.webp', alt:'Crane lifting cable drum' },
  { src:'/images/crane7.webp', alt:'Crane on job site' },
  { src:'/images/crane3.webp', alt:'Multiple cranes fleet' },
  { src:'/images/crane4.webp', alt:'Crane fleet lineup' },
  { src:'/images/crane5.webp', alt:'Crane at work in Puttur' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="sp" style={{ background:'#F8FAFC', color:'#0F172A' }}>
      <div style={{ maxWidth:1080, margin:'0 auto' }}>

        <div className="reveal" style={{ marginBottom:'2.2rem' }}>
          <p style={{ color: '#2563EB', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Our Work</p>
          <h2 style={{
            color:'#0F172A', fontWeight:700, lineHeight:1.1,
            fontSize:'clamp(1.8rem, 4vw, 2.5rem)',
          }}>
            Cranes in Action
          </h2>
        </div>

        <div className="work-gallery-grid">
          {IMGS.map((img, i) => (
            <div
              key={img.src}
              className={`work-gallery-card${img.src === '/images/crane3.webp' ? ' mobile-only-photo' : ''} reveal d${(i%3)+1}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="work-gallery-image"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
