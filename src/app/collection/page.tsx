'use client'

import { useEffect, useRef } from 'react'
import { featuredProducts, formatPrice } from '@/lib/products'
import { ProductCard } from '@/components/ui/ProductCard'

export default function CollectionPage() {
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
    <>
      <section className="pt-40 pb-12 bg-encre">
        <div className="max-w-screen-xl mx-auto px-8 text-center">
          <span className="text-label text-or/60 flex items-center justify-center gap-3 mb-4">
            <span className="gold-line" />
            Sélection du moment
            <span className="gold-line" />
          </span>
          <h1 className="font-serif text-ivoire" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05 }}>
            Pièces <em className="text-or italic">Vedettes</em>
          </h1>
          <p className="font-sans text-ivoire/40 text-sm font-light mt-4 max-w-md mx-auto">
            Les pièces les plus remarquables de notre collection, sélectionnées pour vous.
          </p>
        </div>
      </section>

      <section ref={sectionRef} className="py-20 bg-parchemin">
        <div className="max-w-screen-xl mx-auto px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
