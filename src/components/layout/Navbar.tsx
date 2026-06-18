'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react'
import { useStore } from '@/lib/store'
import { SearchOverlay } from '@/components/ui/SearchOverlay'

declare global {
  interface Window { __goToAdmin?: () => void }
}
import { clsx } from 'clsx'

const navLinks = [
  { href: '/',            label: 'Accueil'     },
  { href: '/collection',  label: 'Collection'  },
  { href: '/boutique',    label: 'Boutique'    },
  { href: '/wishlist',    label: 'Favoris'     },
  { href: '/a-propos',    label: 'À Propos'    },
  { href: '/contact',     label: 'Contact'     },
]

export function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { toggleCart, cartCount } = useStore()
  const count = cartCount()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Bloquer le scroll du body quand la recherche est ouverte
  useEffect(() => {
    document.body.style.overflow = searchOpen || menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [searchOpen, menuOpen])

  const socialLinks = [
    { name: 'Facebook', url: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || '#' },
    { name: 'Instagram', url: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || '#' },
    { name: 'TikTok', url: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || '#' },
  ]

  return (
    <>
      {/* ─── Desktop Navbar ─── */}
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-700',
          scrolled
            ? 'bg-ivoire/95 backdrop-blur-sm border-b border-lin/50 py-3'
            : 'bg-transparent py-6'
        )}
      >
        <div className="max-w-screen-xl mx-auto px-8 flex items-center justify-between">

          {/* Left nav */}
          <nav className="hidden lg:flex items-center gap-10 flex-1">
            {navLinks.slice(0, 2).map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-label text-encre/60 hover:text-or transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Logo — centré / 5 taps = admin (mobile & desktop) */}
          <Link href="/" className="flex-shrink-0 mx-auto lg:mx-0"
            onClick={(e) => {
              const key = 'cad-taps'
              const now = Date.now()
              const times = JSON.parse(sessionStorage.getItem(key) || '[]')
              const recent = times.filter((t: number) => now - t < 2000)
              recent.push(now)
              sessionStorage.setItem(key, JSON.stringify(recent))
              if (recent.length >= 5) {
                sessionStorage.removeItem(key)
                e.preventDefault()
                window.__goToAdmin?.()
              }
            }}
          >
            <div className="relative w-[140px] h-[70px]">
              <Image
                src="/logo/logo-cad.png"
                alt="CAD — Campus Accoutrement Divers"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Right nav */}
          <div className="hidden lg:flex items-center gap-10 flex-1 justify-end">
            {navLinks.slice(2).map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-label text-encre/60 hover:text-or transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}

            {/* Icons */}
            <div className="flex items-center gap-5 ml-4 border-l border-lin pl-6">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Rechercher un produit"
                className="text-encre/60 hover:text-or transition-colors duration-300"
              >
                <Search size={16} />
              </button>
              <Link
                href="/wishlist"
                aria-label="Mes favoris"
                className="text-encre/60 hover:text-or transition-colors duration-300"
              >
                <Heart size={16} />
              </Link>
              <button
                aria-label={`Panier — ${count} article${count > 1 ? 's' : ''}`}
                onClick={toggleCart}
                className="relative text-encre/60 hover:text-or transition-colors duration-300"
              >
                <ShoppingBag size={16} />
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-bordeaux text-ivoire text-[9px] flex items-center justify-center rounded-full font-medium">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile — Search + Cart + Menu */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Rechercher"
              className="text-encre/60 hover:text-or transition-colors p-2.5"
            >
              <Search size={18} />
            </button>
            <Link
              href="/wishlist"
              aria-label="Mes favoris"
              className="text-encre/60 hover:text-or transition-colors p-2.5"
            >
              <Heart size={18} />
            </Link>
            <button
              onClick={toggleCart}
              aria-label={`Panier — ${count} article${count > 1 ? 's' : ''}`}
              className="relative text-encre/60 hover:text-or transition-colors p-2.5"
            >
              <ShoppingBag size={18} />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-bordeaux text-ivoire text-[9px] flex items-center justify-center rounded-full font-medium">
                  {count}
                </span>
              )}
            </button>
            <button
              className="text-encre/70 hover:text-or transition-colors p-2.5"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ─── Search Overlay ─── */}
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* ─── Mobile Menu ─── */}
      <div
        className={clsx(
          'fixed inset-0 z-40 bg-ivoire transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-10">
          <div className="relative w-[120px] h-[60px] mb-8">
            <Image src="/logo/logo-cad.png" alt="CAD" fill className="object-contain" />
          </div>
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-serif text-4xl font-light text-encre hover:text-or transition-colors duration-300"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-6 mt-8">
            {socialLinks.map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
                className="text-label text-gris hover:text-or transition-colors duration-300">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
