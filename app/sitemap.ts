import type { MetadataRoute } from 'next'
import { absoluteSiteUrl, siteOrigin } from '../src/seo'

export const dynamic = 'force-static'

const publicPaths = ['/', '/about', '/cranes', '/services', '/work', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return []

  return publicPaths.map((path) => ({
    url: absoluteSiteUrl(path)!,
  }))
}
