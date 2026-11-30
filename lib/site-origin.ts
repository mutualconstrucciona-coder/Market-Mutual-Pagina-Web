// Set the public HTTPS origin at build time once the official domain is confirmed.
export function getSiteOrigin(): URL | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!value) return
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.hostname.endsWith('.workers.dev') &&
        !url.username && !url.password && url.pathname === '/' && !url.search && !url.hash) {
      return url
    }
  } catch {
    // Leave preview deployments without a production canonical.
  }
}
