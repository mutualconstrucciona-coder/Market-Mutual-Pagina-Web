import type { MetadataRoute } from 'next'
import { SITE_ORIGIN } from '@/lib/site-origin'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/privacidad'].map((path) => ({ url: new URL(path, SITE_ORIGIN).href }))
}
