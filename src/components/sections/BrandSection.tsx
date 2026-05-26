'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function BrandSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 lg:py-36 bg-ivoire overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Gauche — Visuel */}
          <div className="reveal order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-3/4 h-3/4 border border-or/20 z-0" />
              <div className="relative z-10 bg-encre aspect-[4/5] overflow-hidden img-zoom">
                <Image
                  src="/images/CAD.png"
                  alt="Campus Accoutrement Divers — Magasin"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 opacity-[0.03]"
                  style={{ backgroundImage: `repeating-linear-gradient(-45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 20px)` }} />
              </div>
              <div className="absolute -bottom-5 -right-5 z-20 bg-bordeaux p-6 text-center">
                <p className="font-serif text-ivoire text-2xl font-light italic">Since</p>
                <p className="font-serif text-or text-4xl font-light">2020</p>
              </div>
            </div>
          </div>

          {/* Droite — Texte */}
          <div className="order-1 lg:order-2">
            <div className="reveal">
              <span className="text-label text-or flex items-center gap-3 mb-6">
                <span className="gold-line" />
                Notre Histoire
              </span>
            </div>
            <h2 className="reveal font-serif text-encre leading-tight mb-8"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', fontWeight: 300 }}>
              Né d&rsquo;une passion pour<br />
              <em className="text-or">l&rsquo;élégance masculine</em>
            </h2>
            <div className="reveal reveal-delay-2 space-y-5 font-sans text-gris text-sm font-light leading-relaxed">
              <p>Campus Accoutrement Divers est né d&rsquo;une conviction simple : chaque homme mérite de s&rsquo;habiller avec classe, sans compromis sur la qualité.</p>
              <p>Installés au cœur du Campus 2 de Bambey, nous proposons une sélection rigoureuse de pièces haut de gamme — des costumes taillés avec soin aux accessoires qui font la différence.</p>
              <p className="font-serif text-encre text-lg italic">
                &ldquo;Luxury in Every Stitch&rdquo; — c&rsquo;est notre promesse,<br />à chaque visite, à chaque pièce.
              </p>
            </div>
            <div className="reveal reveal-delay-3 mt-10 flex items-center gap-8">
              <Link href="/a-propos" className="btn-or">
                <span>Notre histoire</span>
                <ArrowRight size={14} />
              </Link>
              <div className="text-center">
                <p className="font-serif text-2xl text-or font-light">4.9</p>
                <p className="text-label text-gris mt-1">Satisfaction client</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}