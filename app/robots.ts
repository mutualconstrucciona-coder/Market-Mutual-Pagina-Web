import type { MetadataRoute } from 'next'
import { SITE_ORIGIN } from '@/lib/site-origin'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/api/catalog$', '/api/catalog/images/'],
      disallow: ['/admin', '/api/', '/checkout'],
    },
    sitemap: new URL('/sitemap.xml', SITE_ORIGIN).href,
  }
}
