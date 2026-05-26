'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Search, Menu, X } from 'lucide-react'
import { useStore } from '@/lib/store'
import { clsx } from 'clsx'

const navLinks = [
  { href: '/',            label: 'Accueil'     },
  { href: '/collection',  label: 'Collection'  },
  { href: '/boutique',    label: 'Boutique'    },
  { href: '/a-propos',    label: 'À Propos'    },
  { href: '/contact',     label: 'Contact'     },
]

export function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const { toggleCart, cartCount } = useStore()
  const count = cartCount()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

          {/* Logo — centré */}
          <Link href="/" className="flex-shrink-0 mx-auto lg:mx-0">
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
                aria-label="Rechercher"
                className="text-encre/60 hover:text-or transition-colors duration-300"
              >
                <Search size={16} />
              </button>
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

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-encre/70 hover:text-or transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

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
            <button className="text-label text-gris">Facebook</button>
            <span className="text-lin">·</span>
            <button className="text-label text-gris">Instagram</button>
            <span className="text-lin">·</span>
            <button className="text-label text-gris">TikTok</button>
          </div>
        </div>
      </div>
    </>
  )
}
