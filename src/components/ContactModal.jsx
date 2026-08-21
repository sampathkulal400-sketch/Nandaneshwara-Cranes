import { useState, useEffect } from 'react'

const OWNERS = [
  { num: '72598 71285', val: '7259871285' },
  { num: '95350 19402', val: '9535019402' },
  { num: '94813 79134', val: '9481379134' },
  { num: '99026 48298', val: '9902648298' },
]

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener('openContactModal', handleOpen)
    return () => window.removeEventListener('openContactModal', handleOpen)
  }, [])

  if (!isOpen) return null

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)',
      WebkitBackdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999, padding: '1rem',
      animation: 'fadeIn 0.2s ease-out'
    }}>
      <div style={{
        backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB',
        borderRadius: 16, width: '100%', maxWidth: 420,
        boxShadow: '0 20px 50px rgba(15, 23, 42, 0.15)',
        animation: 'fadeUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        overflow: 'hidden', color: '#0F172A'
      }}>
        {/* Header */}
        <div style={{ 
          padding: '1.25rem 1.5rem', 
          borderBottom: '1px solid #E5E7EB',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div>
            <h3 style={{ color: '#0F172A', fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>
              Contact Us
            </h3>
            <p style={{ color: '#64748B', fontSize: '0.85rem', margin: '0.2rem 0 0 0' }}>
              Select a number to call or WhatsApp directly
            </p>
          </div>
          <button onClick={() => setIsOpen(false)} style={{
            backgroundColor: '#F1F5F9', border: 'none', color: '#475569',
            width: 32, height: 32, borderRadius: '50%', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.2rem', minHeight: 32
          }}>
            &times;
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {OWNERS.map((owner, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 14px', backgroundColor: '#F8FAFC',
              borderRadius: 10, border: '1px solid #E5E7EB'
            }}>
              <span style={{ color: '#0F172A', fontSize: 'clamp(0.95rem, 4vw, 1rem)', fontWeight: 700 }}>
                +91 {owner.num}
              </span>

              <div style={{ display: 'flex', gap: 6 }}>
                <a href={`tel:+91${owner.val}`} title="Call" className="btn-primary" style={{
                  padding: '6px 12px', minHeight: 36, fontSize: '0.8rem'
                }}>
                  Call
                </a>
                
                <a href={`https://wa.me/91${owner.val}?text=Hello%2C%20I%20need%20crane%20service`} target="_blank" rel="noreferrer" title="WhatsApp" className="btn-secondary" style={{
                  padding: '6px 12px', minHeight: 36, fontSize: '0.8rem'
                }}>
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


