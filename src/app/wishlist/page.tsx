'use client'

import { Heart } from 'lucide-react'
import Link from 'next/link'
import { products } from '@/lib/products'
import { useStore } from '@/lib/store'
import { useReveal } from '@/lib/useReveal'
import { ProductCard } from '@/components/ui/ProductCard'

export default function WishlistPage() {
  const wishlist = useStore(s => s.wishlist)
  const sectionRef = useReveal()

  const wishlistProducts = products.filter(p => wishlist.includes(p.id))

  return (
    <>
      <section className="pt-40 pb-12 bg-encre">
        <div className="max-w-screen-xl mx-auto px-8 text-center">
          <span className="text-label text-or/60 flex items-center justify-center gap-3 mb-4">
            <span className="gold-line" />
            Mes Favoris
            <span className="gold-line" />
          </span>
          <h1 className="font-serif text-ivoire" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05 }}>
            Articles <em className="text-or italic">aimés</em>
          </h1>
          <p className="font-sans text-ivoire/40 text-sm font-light mt-4 max-w-md mx-auto">
            Retrouvez tous vos coups de cœur en un coup d&rsquo;œil.
          </p>
        </div>
      </section>

      <section ref={sectionRef} className="py-20 bg-ivoire min-h-[50vh]">
        <div className="max-w-screen-xl mx-auto px-8">
          {wishlistProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <Heart size={48} className="text-lin mb-6" />
              <h2 className="font-serif text-2xl text-gris/60 font-light mb-4">Votre liste est vide</h2>
              <p className="font-sans text-sm text-gris/40 font-light mb-8">
                Ajoutez vos articles préférés en cliquant sur le cœur ❤️
              </p>
              <Link href="/boutique" className="btn-or">
                <span>Découvrir la boutique</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
              {wishlistProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
