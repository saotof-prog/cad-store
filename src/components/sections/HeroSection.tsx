'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'

export function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (!bgRef.current) return
      if (window.innerWidth < 768) return
      bgRef.current.style.transform = `translateY(${window.scrollY * 0.35}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-encre">
      <div ref={bgRef} className="absolute inset-0 will-change-transform" style={{ top: '-10%', height: '120%' }}>
        <Image
          src="/images/Accueil%20.jpg"
          alt="Campus Accoutrement Divers"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-encre/70 via-encre/50 to-encre/80" />
      </div>

      <div className="absolute left-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-or/20 to-transparent hidden lg:block" />
      <div className="absolute right-[10%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-or/10 to-transparent hidden lg:block" />

      <div className="absolute left-[10%] top-32 hidden lg:flex flex-col items-center gap-2">
        <span className="text-label text-or/30" style={{ writingMode: 'vertical-rl' }}>Collection 2026</span>
      </div>

      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-screen-xl mx-auto px-8 lg:px-20 pt-32 pb-20">

          <div className="flex items-center gap-4 mb-10 transition-all duration-1000"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)', transitionDelay: '0.2s' }}>
            <div className="gold-line" />
            <span className="text-label text-or">Campus Accoutrement Divers</span>
          </div>

          <div className="overflow-hidden mb-3">
            <h1 className="font-serif text-ivoire leading-none"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', fontWeight: 300, letterSpacing: '-0.02em', opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(60px)', transition: 'all 1.1s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.35s' }}>
              L&rsquo;Art de
            </h1>
          </div>

          <div className="overflow-hidden mb-8">
            <h1 className="font-serif leading-none"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', fontWeight: 300, fontStyle: 'italic', letterSpacing: '-0.02em', color: 'var(--color-or)', opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(60px)', transition: 'all 1.1s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.5s' }}>
              S&rsquo;Habiller
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-8 sm:gap-16"
            style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.75s' }}>
            <div>
              <p className="font-sans text-ivoire/50 text-sm font-light leading-relaxed max-w-xs">
                Costumes, chemises, chaussures et accessoires.<br />
                Chaque pièce, une déclaration d&rsquo;élégance.
              </p>
              <p className="text-label text-or/50 mt-3">Campus 2 · Bambey, Diourbel, Sénégal</p>
            </div>
            <div className="flex items-center gap-5">
              <Link href="/boutique" className="btn-or">
                <span>Découvrir</span>
                <ArrowRight size={14} />
              </Link>
              <Link href="/collection" className="text-label text-ivoire/40 hover:text-or transition-colors duration-300">
                Collection vedette
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-ivoire/10"
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1s ease', transitionDelay: '1.1s' }}>
        <div className="max-w-screen-xl mx-auto px-8 lg:px-20 py-8 grid grid-cols-3 divide-x divide-ivoire/10">
          {[
            { num: '116', label: 'Articles en boutique' },
            { num: '05',   label: 'Catégories' },
            { num: '∞',    label: 'Élégance garantie' },
          ].map(stat => (
            <div key={stat.label} className="px-8 first:pl-0 last:pr-0 text-center lg:text-left">
              <p className="font-serif text-or" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300 }}>{stat.num}</p>
              <p className="text-label text-ivoire/30 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{ opacity: loaded ? 0.5 : 0, transition: 'opacity 1s ease', transitionDelay: '1.4s', animation: 'shimmer 2s ease-in-out infinite' }}>
        <ChevronDown size={16} className="text-or" />
      </div>
    </section>
  )
}