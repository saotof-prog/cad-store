'use client'

import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { products, categories } from '@/lib/products'
import { ProductCard } from '@/components/ui/ProductCard'
import { clsx } from 'clsx'

export default function BoutiqueContent() {
  const searchParams = useSearchParams()
  const initialCat = searchParams.get('cat') || 'tout'
  const [activeCat, setActiveCat] = useState(initialCat)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cat = searchParams.get('cat')
    if (cat) setActiveCat(cat)
  }, [searchParams])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80)
            })
          }
        })
      },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [activeCat])

  const filtered = activeCat === 'tout'
    ? products
    : products.filter(p => p.category === activeCat)

  return (
    <>
      <section className="pt-40 pb-12 bg-encre">
        <div className="max-w-screen-xl mx-auto px-8 text-center">
          <span className="text-label text-or/60 flex items-center justify-center gap-3 mb-4">
            <span className="gold-line" />
            Notre Collection
            <span className="gold-line" />
          </span>
          <h1 className="font-serif text-ivoire" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05 }}>
            L&rsquo;Élégance <em className="text-or italic">Masculine</em>
          </h1>
          <p className="font-sans text-ivoire/40 text-sm font-light mt-4 max-w-md mx-auto">
            Chaque pièce est choisie pour sa qualité, sa coupe et son intemporalité.
          </p>
        </div>
      </section>

      <section ref={sectionRef} className="py-16 lg:py-20 bg-ivoire">
        <div className="max-w-screen-xl mx-auto px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={clsx(
                  'px-6 py-3 text-[10px] font-sans font-medium tracking-widest uppercase transition-all duration-300',
                  activeCat === cat.id
                    ? 'bg-encre text-ivoire'
                    : 'bg-transparent text-encre/50 border border-lin hover:border-encre/30'
                )}
              >
                {cat.label}
                <span className="ml-2 opacity-50">({cat.count})</span>
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif text-2xl text-gris/60">Aucun produit dans cette catégorie</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
