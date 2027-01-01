import type { ReactNode } from 'react'
import { createPageMetadata } from '../../src/seo'

export const metadata = createPageMetadata(
  'Crane Services in Puttur',
  'Book crane support in Puttur for house and building construction, heavy lifting, loading and unloading, pick-and-carry shifting, and urgent work.',
  '/services',
)

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children
}
