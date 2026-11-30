import type { MetadataRoute } from 'next'
import { getSiteOrigin } from '@/lib/site-origin'

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin()
  if (!origin) return { rules: { userAgent: '*', disallow: '/' } }

  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/checkout'] },
    sitemap: new URL('/sitemap.xml', origin).href,
  }
}
