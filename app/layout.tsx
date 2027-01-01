import type { Metadata } from 'next'
import { Manrope, Space_Grotesk } from 'next/font/google'
import { absoluteSiteUrl, SITE_NAME, siteOrigin } from '../src/seo'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const siteDescription = '24/7 crane hire in Puttur, Karnataka for building work, heavy lifting, loading, unloading, and shifting. S.N Crane Service has 7 cranes from 9 to 15 tons. Call +91 72598 71285.'
const socialImage = absoluteSiteUrl('/images/crane1.webp')
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE_NAME,
  description: siteDescription,
  telephone: '+91 72598 71285',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Puttur',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'City',
    name: 'Puttur',
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  }],
  ...(siteOrigin ? { url: siteOrigin } : {}),
  ...(socialImage ? { image: socialImage, logo: absoluteSiteUrl('/images/sn-crane-mark.webp') } : {}),
}

export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: new URL(`${siteOrigin}/`) } : {}),
  title: {
    default: 'Crane Hire in Puttur, Karnataka | S.N Crane Service',
    template: '%s | S.N Crane Service',
  },
  description: siteDescription,
  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,
  ...(siteOrigin ? { alternates: { canonical: absoluteSiteUrl('/') } } : {}),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_NAME,
    title: '24/7 Crane Hire in Puttur, Karnataka',
    description: siteDescription,
    ...(siteOrigin ? { url: siteOrigin } : {}),
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: '24/7 Crane Hire in Puttur, Karnataka',
    description: siteDescription,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
    </html>
  )
}
