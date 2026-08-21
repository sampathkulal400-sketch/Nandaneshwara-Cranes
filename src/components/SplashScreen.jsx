import { useEffect, useState } from 'react'

export default function SplashScreen() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    
    const fadeTimer = setTimeout(() => {
      setFading(true)
      document.body.style.overflow = ''
    }, 1800)

    const removeTimer = setTimeout(() => {
      setVisible(false)
    }, 2400)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(removeTimer)
      document.body.style.overflow = ''
    }
  }, [])

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      backgroundColor: '#FFFFFF',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      opacity: fading ? 0 : 1,
      visibility: fading ? 'hidden' : 'visible',
      transition: 'opacity 0.5s ease, visibility 0.5s ease',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', textAlign: 'center' }}>
        
        {/* Main Title */}
        <div>
          <h1 style={{
            color: '#0F172A',
            fontSize: 'clamp(2.2rem, 7vw, 4rem)',
            fontWeight: 800, margin: 0, letterSpacing: '-0.025em',
            animation: 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            opacity: 0,
          }}>
            S.N Crane Service
          </h1>

          <h2 style={{
            color: '#64748B', fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            fontWeight: 600, margin: '0.4rem 0 0 0', letterSpacing: '0.04em',
            textTransform: 'uppercase',
            animation: 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            animationDelay: '0.12s',
            opacity: 0,
          }}>
            Puttur
          </h2>
        </div>

        {/* Location Badge */}
        <div style={{
          backgroundColor: '#F1F5F9',
          border: '1px solid #E2E8F0',
          borderRadius: 9999,
          padding: '6px 20px',
          animation: 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          animationDelay: '0.24s',
          opacity: 0
        }}>
          <p style={{
            color: '#334155', fontSize: '0.8rem',
            fontWeight: 600, margin: 0, letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            24/7 Crane Hire &amp; Recovery
          </p>
        </div>

      </div>
    </div>
  )
}


