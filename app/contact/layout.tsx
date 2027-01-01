import type { ReactNode } from 'react'
import { createPageMetadata } from '../../src/seo'

export const metadata = createPageMetadata(
  'Contact Crane Hire in Puttur',
  'Call or WhatsApp S.N Crane Service to check crane availability, request a quote, or plan building work and heavy lifting in Puttur and nearby areas.',
  '/contact',
)

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children
}
