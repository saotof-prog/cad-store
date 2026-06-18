import type { Metadata } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import '@/styles/globals.css'
import { Navbar }       from '@/components/layout/Navbar'
import { Footer }       from '@/components/layout/Footer'
import { CartPanel }    from '@/components/layout/CartPanel'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { Analytics }     from '@/components/ui/Analytics'
import { AdminAccess }    from '@/components/ui/AdminAccess'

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
    siteName:    'CAD — Campus Accoutrement Divers',
  },
  other: {
    'google-site-verification': '',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://campusaccoutrement.com'
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'CAD — Campus Accoutrement Divers'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ClothingStore',
    name: siteName,
    description: 'Boutique de prêt-à-porter masculin de luxe à Dakar. Costumes, chemises, chaussures, montres et accessoires haut de gamme.',
    url: siteUrl,
    foundingDate: '2020',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Campus 2, Cantine Gris, À gauche du Pavillon D',
      addressLocality: 'Bambey',
      addressRegion: 'Diourbel',
      addressCountry: 'SN',
    },
    telephone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+221 77 584 47 72',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@campusaccoutrement.com',
    sameAs: [
      process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK,
      process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM,
      process.env.NEXT_PUBLIC_SOCIAL_TIKTOK,
    ].filter(Boolean),
  }

  return (
    <html lang="fr" className={`${cormorant.variable} ${montserrat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Grain overlay cinématique */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Curseur custom (desktop uniquement) */}
        <CustomCursor />

        {/* Accès admin secret */}
        <AdminAccess />

        {/* Analytics */}
        <Analytics />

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
