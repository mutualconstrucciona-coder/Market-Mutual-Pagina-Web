import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { CartProvider } from '@/components/market/cart-store'
import { CatalogProvider } from '@/components/market/catalog-store'
import { SITE_ORIGIN } from '@/lib/site-origin'
import './globals.css'

const title = 'Market Mutual | Compras online en Comodoro Rivadavia'
const description = 'Compr� en Market Mutual. Explor� el cat�logo, arm� tu carrito y coordin� tu pedido por WhatsApp con retiro o env�o en Comodoro Rivadavia.'

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(SITE_ORIGIN),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Market Mutual',
    locale: 'es_AR',
    title,
    description,
    images: [{ url: '/images/market-mutual-share.jpg', width: 1200, height: 630, alt: 'Market Mutual' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/market-mutual-share.jpg'] },
  icons: {
    icon: [
      { url: '/images/market-mutual-favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/images/market-mutual-favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/market-mutual-favicon-48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: { url: '/images/market-mutual-favicon-180.png', sizes: '180x180' },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <CatalogProvider>
          <CartProvider>{children}</CartProvider>
        </CatalogProvider>
        {process.env.NODE_ENV === 'production' && process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
