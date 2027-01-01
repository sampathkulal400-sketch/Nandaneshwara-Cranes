import type { ReactNode } from 'react'
import { createPageMetadata } from '../../src/seo'

export const metadata = createPageMetadata(
  'Crane Work Photos in Puttur',
  'See S.N Crane Service cranes on construction, lifting, and other work in Puttur and nearby areas.',
  '/work',
)

export default function WorkLayout({ children }: { children: ReactNode }) {
  return children
}
