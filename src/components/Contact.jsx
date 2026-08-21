import { useState } from 'react'
import { useLanguage } from '../LanguageContext'

const WA = 'https://wa.me/917259871285'

const inp = {
  width: '100%',
  backgroundColor: '#FFFFFF',
  border: '1px solid #D1D5DB',
  borderRadius: 8,
  padding: '12px 14px',
  color: '#0F172A',
  fontSize: '16px', // 16px prevents iOS Safari auto-zoom
  outline: 'none',
  transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
}

export default function Contact() {
  const { t } = useLanguage()
  const [f, setF] = useState({ name:'', phone:'', service:'', msg:'' })
  const set = e => setF(p => ({ ...p, [e.target.name]: e.target.value }))

  const send = e => {
    e.preventDefault()
    const txt = encodeURIComponent(
      `Hello S.N Crane Service,\n\nName: ${f.name}\nPhone: ${f.phone}\nService: ${f.service||'General Inquiry'}${f.msg?'\nMessage: '+f.msg:''}\n\nPlease call me back.`
    )
    window.open(`${WA}?text=${txt}`, '_blank')
  }

  const focus = e => {
    e.target.style.borderColor = '#0F172A'
    e.target.style.boxShadow = '0 0 0 2px rgba(15, 23, 42, 0.08)'
  }
  const blur  = e => {
    e.target.style.borderColor = '#D1D5DB'
    e.target.style.boxShadow = 'none'
  }

  return (
    <section id="contact" className="sp" style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        <div className="reveal" style={{ marginBottom: '3rem' }}>
          <span style={{
            fontSize: '0.78rem', fontWeight: 600,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            color: '#64748B', marginBottom: '0.75rem', display: 'block'
          }}>
            {t('contact_label')}
          </span>

          <h2 style={{
            color: '#0F172A', fontWeight: 800, lineHeight: 1.2,
            fontSize: 'clamp(1.75rem, 4vw, 2.6rem)', marginBottom: '0.75rem',
            letterSpacing: '-0.02em'
          }}>
            {t('contact_title_1')} {t('contact_title_2')}
          </h2>

          <p style={{ color: '#4B5563', fontSize: '1.025rem', lineHeight: 1.65, maxWidth: 540 }}>
            {t('contact_desc')}
          </p>
        </div>

        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1fr' }} className="lg:grid-cols-2">

          {/* Left — Phone numbers & Service Area */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h3 style={{ color: '#0F172A', fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>
                {t('call_whatsapp')}
              </h3>
              <p style={{ color: '#64748B', fontSize: '0.875rem', margin: 0 }}>{t('tap_icon')}</p>
              
              {[
                { num: '72598 71285', val: '7259871285' },
                { num: '95350 19402', val: '9535019402' },
                { num: '94813 79134', val: '9481379134' },
                { num: '99026 48298', val: '9902648298' },
              ].map((owner, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 16px', backgroundColor: '#F8FAFC', color: '#0F172A',
                  borderRadius: 12, border: '1px solid #E5E7EB',
                }}>
                  <span style={{
                    fontSize: 'clamp(0.95rem, 4vw, 1.05rem)', fontWeight: 700,
                    color: '#0F172A'
                  }}>
                    +91 {owner.num}
                  </span>

                  <div style={{ display: 'flex', gap: 8 }}>
                    {/* Call Button */}
                    <a href={`tel:+91${owner.val}`} title="Call" className="btn-primary" style={{
                      padding: '6px 14px', minHeight: 38, fontSize: '0.825rem'
                    }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      <span>Call</span>
                    </a>
                    
                    {/* WhatsApp Button */}
                    <a href={`https://wa.me/91${owner.val}?text=Hello%2C%20I%20need%20crane%20service`} target="_blank" rel="noreferrer" title="WhatsApp" className="btn-secondary" style={{
                      padding: '6px 14px', minHeight: 38, fontSize: '0.825rem'
                    }}>
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Area Note Card */}
            <div style={{
              backgroundColor: '#F8FAFC',
              border: '1px solid #E5E7EB',
              borderRadius: 12, padding: '1.25rem 1.4rem',
            }}>
              <p style={{ color: '#0F172A', fontWeight: 700, fontSize: '0.925rem', marginBottom: 4 }}>{t('our_area')}</p>
              <p style={{ color: '#4B5563', fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }}>
                {t('area_desc')}
              </p>
            </div>
          </div>

          {/* Right — Clean Contact Form Card */}
          <div className="reveal d2" style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
            borderRadius: 16, padding: '2rem 1.75rem',
            boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)',
          }}>
            <h3 style={{ color: '#0F172A', fontWeight: 700, fontSize: '1.2rem', marginBottom: 6 }}>
              {t('send_msg')}
            </h3>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1.6rem' }}>
              {t('form_desc')}
            </p>

            <form onSubmit={send} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {[
                { name:'name',  label: t('lbl_name'),   type:'text', ph:'Full name' },
                { name:'phone', label: t('lbl_phone'),  type:'tel',  ph:'+91 XXXXX XXXXX' },
              ].map(fi => (
                <div key={fi.name}>
                  <label style={{ display: 'block', color: '#334155', fontSize: '0.825rem', fontWeight: 600, marginBottom: 6 }}>
                    {fi.label}
                  </label>
                  <input name={fi.name} value={f[fi.name]} onChange={set} required
                    type={fi.type} placeholder={fi.ph}
                    style={inp} onFocus={focus} onBlur={blur} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', color: '#334155', fontSize: '0.825rem', fontWeight: 600, marginBottom: 6 }}>
                  {t('lbl_work')}
                </label>
                <select name="service" value={f.service} onChange={set}
                  style={{ ...inp, cursor: 'pointer' }}>
                  <option value="">{t('opt_select')}</option>
                  <option>{t('s1_t')}</option>
                  <option>{t('s2_t')}</option>
                  <option>{t('s3_t')}</option>
                  <option>{t('s4_t')}</option>
                  <option>{t('s5_t')}</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: '#334155', fontSize: '0.825rem', fontWeight: 600, marginBottom: 6 }}>
                  {t('lbl_msg')}
                </label>
                <textarea name="msg" value={f.msg} onChange={set} rows={3}
                  placeholder="..."
                  style={{ ...inp, resize: 'vertical' }} onFocus={focus} onBlur={blur} />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.4rem' }}>
                {t('btn_send')}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}


