import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import '@/styles/globals.css'
import { Navbar }       from '@/components/layout/Navbar'
import { Footer }       from '@/components/layout/Footer'
import { CartPanel }    from '@/components/layout/CartPanel'
import { CustomCursor } from '@/components/ui/CustomCursor'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style:  ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default:  'CAD — Campus Accoutrement Divers | Luxury in Every Stitch',
    template: '%s | CAD',
  },
  description:
    'Boutique de prêt-à-porter masculin de luxe à Dakar. Costumes, chemises, chaussures, montres et accessoires haut de gamme. Campus 2, Cantine Gris.',
  keywords: ['mode masculine', 'vêtements luxe', 'costume', 'Dakar', 'CAD', 'Campus Accoutrement Divers'],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title:       'CAD — Luxury in Every Stitch',
    description: 'Boutique de prêt-à-porter masculin haut de gamme à Dakar',
    type:        'website',
    locale:      'fr_SN',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body>
        {/* Grain overlay cinématique */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Curseur custom (desktop uniquement) */}
        <CustomCursor />

        {/* Navigation */}
        <Navbar />

        {/* Panier slide-over */}
        <CartPanel />

        {/* Contenu de la page */}
        <main>{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  )
}
