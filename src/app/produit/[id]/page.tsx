'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ShoppingBag, Check, Shield, Truck, RotateCcw } from 'lucide-react'
import { products, formatPrice } from '@/lib/products'
import { useStore } from '@/lib/store'
import { clsx } from 'clsx'

export default function ProduitPage() {
  const params = useParams()
  const product = products.find(p => p.id === params.id)
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes?.[0])
  const [added, setAdded] = useState(false)
  const { addToCart } = useStore()

  if (!product) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-ivoire pt-32">
        <div className="text-center">
          <p className="font-serif text-4xl text-gris/60 mb-4">Produit introuvable</p>
          <Link href="/boutique" className="btn-or">
            <span>Retour à la boutique</span>
          </Link>
        </div>
      </section>
    )
  }

  const handleAdd = () => {
    addToCart(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <section className="min-h-screen bg-ivoire pt-32 pb-24">
      <div className="max-w-screen-xl mx-auto px-8">
        <Link
          href="/boutique"
          className="inline-flex items-center gap-2 text-label text-gris hover:text-or transition-colors duration-300 mb-12"
        >
          <ChevronLeft size={14} />
          Retour à la boutique
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Image */}
          <div className="relative aspect-[3/4] bg-parchemin overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
              priority
            />
            {(product.badge || product.isNew) && (
              <div className="absolute top-6 left-6 z-10">
                <span className="badge-or">{product.isNew ? 'Nouveau' : product.badge}</span>
              </div>
            )}
          </div>

          {/* Détails */}
          <div className="flex flex-col justify-center">
            <span className="text-label text-or mb-4">{product.category}</span>
            <h1 className="font-serif text-encre" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, lineHeight: 1.05 }}>
              {product.name}
            </h1>

            <div className="divider-or my-8" />

            <p className="font-serif text-or" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
              {formatPrice(product.price)}
            </p>

            <p className="font-sans text-gris text-sm font-light leading-relaxed mt-8">
              {product.description}
            </p>

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-10">
                <span className="text-label text-encre/60 block mb-4">
                  Taille — <span className="text-or">{selectedSize || 'Sélectionnez'}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={clsx(
                        'w-12 h-12 text-xs font-sans border transition-all duration-200',
                        selectedSize === size
                          ? 'border-or bg-or text-ivoire'
                          : 'border-lin text-encre/60 hover:border-encre/30'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to cart */}
            <div className="mt-12 space-y-4">
              <button
                onClick={handleAdd}
                className={clsx(
                  'w-full py-4 text-label flex items-center justify-center gap-3 transition-all duration-500',
                  added
                    ? 'bg-encre text-ivoire'
                    : 'bg-encre text-ivoire hover:bg-or'
                )}
              >
                {added ? (
                  <>
                    <Check size={16} />
                    Ajouté au panier
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    Ajouter au panier
                  </>
                )}
              </button>

              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { icon: Shield, label: 'Qualité premium' },
                  { icon: Truck, label: 'Livraison Dakar' },
                  { icon: RotateCcw, label: 'Échanges possibles' },
                ].map(item => (
                  <div key={item.label} className="text-center">
                    <item.icon size={16} className="mx-auto text-or mb-2" />
                    <span className="text-[9px] font-sans font-medium text-gris uppercase tracking-widest block">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
