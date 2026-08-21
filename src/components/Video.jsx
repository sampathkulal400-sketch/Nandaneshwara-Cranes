import { useEffect, useRef } from 'react'

export default function Video() {
  const videoRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting && videoRef.current) {
            videoRef.current.pause()
          }
        })
      },
      { threshold: 0.2 }
    )

    if (videoRef.current) observer.observe(videoRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="video" className="sp" style={{ backgroundColor: '#F9FAFB', color: '#0F172A', borderTop: '1px solid #E5E7EB', borderBottom: '1px solid #E5E7EB' }}>

      {/* Header */}
      <div className="reveal" style={{ padding: '0 1.25rem', maxWidth: 900, margin: '0 auto 2.5rem' }}>
        <span style={{
          fontSize: '0.78rem', fontWeight: 600,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#64748B', marginBottom: '0.75rem', display: 'block',
          textAlign: 'center'
        }}>
          WATCH OUR EQUIPMENT
        </span>
        <h2 style={{
          color: '#0F172A', fontWeight: 800, lineHeight: 1.2,
          fontSize: 'clamp(1.75rem, 4vw, 2.6rem)', marginBottom: 0,
          textAlign: 'center', letterSpacing: '-0.02em'
        }}>
          See Our Cranes at Work
        </h2>
      </div>

      {/* Video Wrapper */}
      <div className="reveal d1" style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '0 1rem',
      }}>
        <div style={{
          maxWidth: 800,
          width: '100%',
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid #E5E7EB',
          boxShadow: '0 8px 30px rgba(15, 23, 42, 0.06)',
          lineHeight: 0,
          display: 'inline-flex',
          backgroundColor: '#0F172A',
        }}>
          <video
            ref={videoRef}
            src="/crane-video.mp4"
            controls
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            onContextMenu={(e) => e.preventDefault()}
            playsInline
            preload="metadata"
            style={{
              maxHeight: '70vh',
              maxWidth: '100%',
              width: 'auto',
              height: 'auto',
              display: 'block',
              borderRadius: 16,
            }}
          >
            Your browser does not support video.
          </video>
        </div>
      </div>

      {/* Caption */}
      <p className="reveal d2" style={{
        color: '#64748B', fontSize: '0.875rem',
        textAlign: 'center', marginTop: '1.5rem',
        padding: '0 1.25rem', lineHeight: 1.6,
        fontWeight: 500
      }}>
        S.N Crane Service — Serving Puttur &amp; nearby areas
      </p>

    </section>
  )
}


