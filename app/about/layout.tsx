import type { ReactNode } from 'react'
import { createPageMetadata } from '../../src/seo'

export const metadata = createPageMetadata(
  'About Our Crane Service in Puttur',
  'Meet S.N Crane Service, a local Puttur crane hire team with more than 10 years of experience and a seven-crane fleet available day and night.',
  '/about',
)

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children
}
