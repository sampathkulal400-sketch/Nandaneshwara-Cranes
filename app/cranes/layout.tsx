import type { ReactNode } from 'react'
import { createPageMetadata } from '../../src/seo'

export const metadata = createPageMetadata(
  'Crane Fleet for Hire in Puttur',
  'View S.N Crane Service cranes for hire in Puttur, including 9-ton, 12-ton, and 15-ton cranes for construction, lifting, loading, and shifting work.',
  '/cranes',
)

export default function CranesLayout({ children }: { children: ReactNode }) {
  return children
}
