import type { Metadata } from 'next'
import Link from 'next/link'
import { MARKET_CONFIG } from '@/lib/market-config'

export const metadata: Metadata = {
  title: 'Pol�tica de privacidad | Market Mutual',
  description: 'C�mo se usan los datos del carrito y de los pedidos de Market Mutual.',
  alternates: { canonical: '/privacidad' },
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f4f9fe] px-4 py-12 text-[#12243b] sm:px-6">
      <article className="mx-auto max-w-2xl space-y-6 rounded-3xl bg-white p-6 sm:p-10">
        <Link href="/" className="text-sm font-semibold text-[#1456a0] underline">Volver a la tienda</Link>
        <h1 className="text-3xl font-extrabold">Pol�tica de privacidad</h1>
        <p>Market Mutual es un servicio de la <strong>Mutual de los Trabajadores de la Construcci�n de la Patagonia (M.T.C.P.)</strong>, con domicilio en Av. Ricardo Guti�rrez N.� 1 (rotonda Km 5), Comodoro Rivadavia, Chubut.</p>
        <section className="space-y-2">
          <h2 className="text-xl font-bold">Datos del pedido</h2>
          <p>Pedimos tu nombre, tel�fono y modalidad de entrega. Si eleg�s env�o, pedimos la direcci�n. Pod�s agregar una referencia, observaciones e indicar si cont�s con afiliaci�n. Usamos estos datos �nicamente para coordinar el pedido, la entrega, la facturaci�n y los beneficios que correspondan seg�n tu condici�n de afiliado.</p>
          <p>La tienda prepara el mensaje en tu navegador. Al abrir WhatsApp, incorpora esos datos al mensaje junto con los productos y el total. Vos decid�s si lo envi�s. A partir del env�o, WhatsApp procesa el mensaje seg�n sus propias condiciones y pol�ticas de privacidad.</p>
          <p>Los datos recibidos por la Mutual se resguardan bajo medidas de seguridad internas y se conservan solo durante el tiempo necesario para gestionar la operaci�n y cumplir con las obligaciones administrativas y contables vigentes.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold">Carrito y sesi�n</h2>
          <p>El navegador guarda los productos y cantidades del carrito de forma local para que puedas retomarlo. El acceso al panel administrativo utiliza una cookie de sesi�n t�cnica. Pod�s borrar el carrito desde la tienda o eliminar los datos y cookies del sitio en cualquier momento desde la configuraci�n de tu navegador.</p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-bold">Consultas y derechos sobre tus datos</h2>
          <p>Como titular de los datos personales, ten�s derecho a solicitar el acceso, rectificaci�n, actualizaci�n o supresi�n de tu informaci�n de manera gratuita.</p>
          <p>Para ejercer estos derechos o hacer consultas, pod�s comunicarte con Market Mutual por <a className="text-[#1456a0] underline" href={`https://wa.me/${MARKET_CONFIG.whatsappNumber}`}>WhatsApp (+54 9 297 443 1131)</a> o escribirnos a <a className="text-[#1456a0] underline" href="mailto:mtcpch@hotmail.com">mtcpch@hotmail.com</a>.</p>
        </section>
      </article>
    </main>
  )
}
