'use client'

import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { LanguageProvider } from '../LanguageContext'

export default function SitePageShell({ children }) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08 })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <LanguageProvider>
      <div style={{ background: '#FFFFFF', color: '#0F172A', overflowX: 'hidden' }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}
