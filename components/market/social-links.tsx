import { MARKET_CONFIG } from '@/lib/market-config'

const links = [
  { label: 'Facebook', href: 'https://www.facebook.com/MarketMutualCR', icon: <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
  { label: 'Instagram', href: 'https://www.instagram.com/market.mutual/', icon: <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg> },
  { label: 'TikTok', href: 'https://www.tiktok.com/@market.mutual', icon: <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d="M16.6 2c.4 2.5 1.8 4 4.4 4.2v3.3a8.5 8.5 0 0 1-4.4-1.3v6.7a6 6 0 1 1-6-6c.3 0 .6 0 .9.1v3.4a2.7 2.7 0 1 0 1.8 2.5V2z" /></svg> },
  { label: 'WhatsApp', href: `https://wa.me/${MARKET_CONFIG.whatsappNumber}`, icon: <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.8 7.4L3 20.5l1.4-4.6A8.5 8.5 0 1 1 20.5 11.7Z" /><path d="M8.3 7.5c-.7 0-1.3.8-1.2 1.5.4 3.7 3.3 6.6 7 7 .8.1 1.6-.5 1.6-1.2l-2.4-1.4-.9 1c-1.6-.7-2.8-1.9-3.5-3.5l1-.9-1.3-2.5Z" /></svg> },
]

export function SocialLinks({ inHero = false }: { inHero?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Redes sociales">
      {links.filter(({ label }) => inHero || label !== 'WhatsApp').map(({ label, href, icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={inHero
            ? 'flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white'
            : 'inline-flex min-h-11 items-center gap-2 rounded-full border border-[#c8dff3] bg-white px-4 text-sm font-semibold text-[#12355f] transition-colors hover:bg-[#f4f9fe] focus-visible:outline-2 focus-visible:outline-[#1456a0]'}
        >
          {icon}
          {!inHero && label}
        </a>
      ))}
    </div>
  )
}
