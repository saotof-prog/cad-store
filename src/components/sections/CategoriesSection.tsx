'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

const categoryImages: Record<string, string> = {
  costumes:    '/images/costumes%20et%20vestes/01e505203c5e22c50f028fb6d88ec17c.jpg',
  chemises:    '/images/chemises%20et%20hauts/0d8c6f063d9494f833cb1dd96a2dbc51.jpg',
  accessoires: '/images/Accessoires%20Montres%20.%20Ceintures/0605ea677dee28d64e6b2aeb2946a894.jpg',
  chaussures:  '/images/chaussures%20et%20sneakers/069e095ff38fa7c475a587897df76b7b.jpg',
  pantalons:   '/images/pantalons%20Slim%20.%20Chino/06954256aceefffaf89dbe3887fa6b38.jpg',
}

const categories = [
  { id: 'costumes',    label: 'Costumes',    sub: '& Vestes',              desc: 'Coupe slim, tissu premium, finitions impeccables.',                   count: '15 pièces', col: 'col-span-2', row: 'row-span-2' },
  { id: 'chemises',    label: 'Chemises',    sub: '& Hauts',               desc: "Du classique au floral, l'élégance à tout moment.",                    count: '17 pièces' },
  { id: 'accessoires', label: 'Accessoires', sub: 'Montres · Ceintures',   desc: 'La touche finale qui fait la différence.',                            count: '26 pièces' },
  { id: 'chaussures',  label: 'Chaussures',  sub: '& Sneakers',            desc: 'Oxford, derby et sneakers de caractère.',                             count: '39 pièces' },
  { id: 'pantalons',   label: 'Pantalons',   sub: 'Slim · Chino',          desc: 'Tombé parfait, du bureau au dîner.',                                  count: '19 pièces' },
]

export function CategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-ivoire">
      <div className="max-w-screen-xl mx-auto px-8">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div className="reveal">
            <span className="text-label text-or flex items-center gap-3 mb-4">
              <span className="gold-line" />
              Nos Univers
            </span>
            <h2 className="font-serif text-encre" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05 }}>
              Toute votre<br /><em className="text-or">élégance</em>
            </h2>
          </div>
          <p className="reveal reveal-delay-2 font-sans text-gris text-sm font-light leading-relaxed max-w-xs lg:text-right">
            Chaque catégorie, une vision distincte du style masculin contemporain.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 auto-rows-[220px] lg:auto-rows-[260px]">

          {/* Grande carte Costumes */}
          <Link href="/boutique?cat=costumes"
            className="reveal col-span-2 row-span-2 lg:col-span-1 lg:row-span-2 group relative overflow-hidden bg-encre flex flex-col justify-end p-8">
            <Image
              src={categoryImages.costumes}
              alt="Costumes & Vestes"
              fill
              className="object-cover object-center opacity-60 group-hover:opacity-40 transition-opacity duration-700"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-encre via-encre/40 to-transparent" />
            <div className="absolute top-0 left-0 w-1 h-full transition-all duration-700 group-hover:w-2" style={{ background: 'var(--color-or)' }} />
            <div className="relative z-10">
              <span className="text-label text-or/80 block mb-3">{categories[0].count}</span>
              <h3 className="font-serif text-ivoire text-4xl lg:text-5xl font-light leading-none">{categories[0].label}</h3>
              <p className="font-serif text-or italic text-xl mt-1">{categories[0].sub}</p>
              <p className="font-sans text-ivoire/60 text-xs font-light mt-4 leading-relaxed max-w-[200px]">{categories[0].desc}</p>
              <div className="flex items-center gap-2 mt-6 text-label text-or opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                Voir la collection <span className="inline-block group-hover:translate-x-1 transition-transform duration-300">→</span>
              </div>
            </div>
          </Link>

          {/* Petites cartes */}
          {categories.slice(1).map((cat, i) => (
            <Link key={cat.id} href={`/boutique?cat=${cat.id}`}
              className={`reveal reveal-delay-${i + 1} group relative overflow-hidden flex flex-col justify-end p-6`}>
              <Image
                src={categoryImages[cat.id]}
                alt={cat.label}
                fill
                className="object-cover object-center transition-all duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-encre/80 via-encre/20 to-transparent" />
              <div className="absolute inset-0 bg-encre opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="absolute top-0 left-0 right-0 h-0.5 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
                style={{ background: 'var(--color-or)' }} />
              <div className="relative z-10">
                <span className="text-label block mb-2 text-ivoire/60">
                  <span className="group-hover:text-or/80 transition-colors duration-300">{cat.count}</span>
                </span>
                <h3 className="font-serif font-light leading-tight text-ivoire"
                  style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)' }}>
                  {cat.label}
                </h3>
                <p className="font-serif italic text-or/80"
                  style={{ fontSize: '0.95rem' }}>
                  {cat.sub}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}