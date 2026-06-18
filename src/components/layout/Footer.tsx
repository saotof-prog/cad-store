import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  const year = new Date().getFullYear()
  const contactAddress = process.env.NEXT_PUBLIC_CONTACT_ADDRESS || 'Campus 2, Cantine Gris'
  const contactLocation = process.env.NEXT_PUBLIC_CONTACT_LOCATION || 'À gauche du Pavillon D'
  const contactCity = process.env.NEXT_PUBLIC_CONTACT_CITY || 'Bambey, Diourbel, Sénégal'
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+221 77 584 47 72'

  return (
    <footer className="bg-encre text-ivoire">
      {/* Top band — marquee */}
      <div className="border-b border-ivoire/10 py-5 overflow-hidden">
        <div className="marquee-track whitespace-nowrap">
          {Array(8).fill('Luxury in Every Stitch · Campus Accoutrement Divers · Élégance · ').map((t, i) => (
            <span key={i} className="text-label text-or/60 mx-8">{t}</span>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-screen-xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Logo + tagline */}
        <div className="md:col-span-1">
          <div className="relative w-[110px] h-[55px] mb-6">
            <Image
              src="/logo/logo-cad.png"
              alt="CAD"
              fill
              className="object-contain brightness-0 invert opacity-80"
            />
          </div>
          <p className="font-serif text-lg font-light italic text-ivoire/60 leading-relaxed">
            &ldquo;Luxury in Every Stitch&rdquo;
          </p>
          <div className="gold-line mt-6" />
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-label text-or mb-6">Navigation</h3>
          <ul className="space-y-3">
            {[
              { label: 'Accueil',    href: '/' },
              { label: 'Collection', href: '/collection' },
              { label: 'Boutique',   href: '/boutique' },
              { label: 'À Propos',   href: '/a-propos' },
              { label: 'Contact',    href: '/contact' },
            ].map(link => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="font-serif text-lg font-light text-ivoire/50 hover:text-or transition-colors duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Catégories */}
        <div>
          <h3 className="text-label text-or mb-6">Catégories</h3>
          <ul className="space-y-3">
            {['Costumes & Vestes', 'Chemises', 'Pantalons', 'Chaussures', 'Montres & Accessoires'].map(cat => (
              <li key={cat}>
                <Link
                  href="/boutique"
                  className="font-serif text-lg font-light text-ivoire/50 hover:text-or transition-colors duration-300"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-label text-or mb-6">Nous trouver</h3>
          <address className="not-italic space-y-4">
            <p className="font-serif text-lg font-light text-ivoire/60 leading-relaxed">
              {contactAddress}<br />
              {contactLocation}<br />
              {contactCity}
            </p>
            <p className="font-serif text-lg font-light text-ivoire/60">
              {contactPhone}
            </p>
          </address>

          {/* Réseaux */}
          <div className="flex gap-4 mt-8">
            {[
              { name: 'FB',  href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || '#' },
              { name: 'IG',  href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || '#' },
              { name: 'TK',  href: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || '#' },
            ].map(s => (
              <Link
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 border border-ivoire/20 hover:border-or flex items-center justify-center text-label text-ivoire/50 hover:text-or transition-all duration-300"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-ivoire/10 px-8 py-6 max-w-screen-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-label text-ivoire/30">
          © 2026 Campus Accoutrement Divers · Tous droits réservés
        </p>
        <p className="text-label text-ivoire/20">
          @Leonmackfaye
        </p>
      </div>
    </footer>
  )
}
