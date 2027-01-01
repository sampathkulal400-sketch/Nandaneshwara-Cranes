import type { MetadataRoute } from 'next'
import { absoluteSiteUrl } from '../src/seo'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  const sitemapUrl = absoluteSiteUrl('/sitemap.xml')

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    ...(sitemapUrl ? { sitemap: sitemapUrl } : {}),
  }
}
