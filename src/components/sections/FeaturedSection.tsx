'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { featuredProducts } from '@/lib/products'
import { ProductCard } from '@/components/ui/ProductCard'

export function FeaturedSection() {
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
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-parchemin">
      <div className="max-w-screen-xl mx-auto px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div className="reveal">
            <span className="text-label text-or flex items-center gap-3 mb-4">
              <span className="gold-line" />
              Sélection du moment
            </span>
            <h2 className="font-serif text-encre" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05 }}>
              Pièces <em className="text-or italic">Vedettes</em>
            </h2>
          </div>
          <Link href="/boutique" className="reveal reveal-delay-2 text-label text-encre/60 hover:text-or transition-colors duration-300 flex items-center gap-3 self-start lg:self-auto">
            Voir toute la collection <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {featuredProducts.slice(0, 4).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}