import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HomeOverview from './components/HomeOverview'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'
import { LanguageProvider } from './LanguageContext'

export default function App() {
  return (
    <LanguageProvider>
      <div style={{ background: '#FFFFFF', color: '#0F172A', overflowX: 'hidden' }}>
        <Navbar />
        <Hero />
        <HomeOverview />
        <Footer />
        <ContactModal />
      </div>
    </LanguageProvider>
  )
}
