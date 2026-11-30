import { SocialLinks } from '@/components/market/social-links'

export function SocialSection() {
  return (
    <section aria-labelledby="social-title" className="bg-[#e7f2fc] py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between lg:px-8">
        <h2 id="social-title" className="text-2xl font-bold text-[#12355f]">Seguinos en nuestras redes sociales</h2>
        <SocialLinks />
      </div>
    </section>
  )
}
