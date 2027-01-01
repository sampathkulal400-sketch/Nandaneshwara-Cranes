import type { Metadata } from 'next'

export const SITE_NAME = 'S.N Crane Service'

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

export const siteOrigin = (() => {
  if (!configuredSiteUrl) return undefined

  try {
    return new URL(configuredSiteUrl).origin
  } catch {
    return undefined
  }
})()

export function absoluteSiteUrl(path: string) {
  return siteOrigin ? new URL(path, `${siteOrigin}/`).toString() : undefined
}

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = absoluteSiteUrl(path)
  const image = absoluteSiteUrl('/images/crane1.webp')

  return {
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE_NAME,
      title,
      description,
      ...(canonical ? { url: canonical } : {}),
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  }
}
