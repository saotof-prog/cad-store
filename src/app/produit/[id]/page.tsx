'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ShoppingBag, Check, Shield, Truck, RotateCcw, Heart, MessageCircle, AlertTriangle } from 'lucide-react'
import { products, formatPrice } from '@/lib/products'
import { ProductCard } from '@/components/ui/ProductCard'
import { useStore } from '@/lib/store'
import { getEffectiveStock, getStockStatus, getStockLabel } from '@/lib/stock'
import { clsx } from 'clsx'

export default function ProduitPage() {
  const params = useParams()
  const product = products.find(p => p.id === params.id)
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes?.[0])
  const [added, setAdded] = useState(false)
  const { addToCart, toggleWishlist, isInWishlist, stockOverrides } = useStore()
  const inWishlist = product ? isInWishlist(product.id) : false
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '221775844772'

  const stock = product ? getEffectiveStock(product.id, stockOverrides) : 0
  const stockStatus = getStockStatus(stock)
  const stockLabel = getStockLabel(stock)
  const isOutOfStock = stockStatus === 'out'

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

  const relatedProducts = products.filter(
    p => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  return (
    <>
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
            <div className="relative aspect-[3/4] bg-parchemin overflow-hidden">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                priority
              />
              <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
                {(product.badge || product.isNew) && (
                  <span className="badge-or">{product.isNew ? 'Nouveau' : product.badge}</span>
                )}
                {isOutOfStock && (
                  <span className="badge-or" style={{ background: '#6B1E3A' }}>Rupture de stock</span>
                )}
                {stockStatus === 'low' && (
                  <span className="badge-or" style={{ background: '#A07A2E', color: '#F7F3EC' }}>Stock limité</span>
                )}
              </div>
            </div>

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

              {stockLabel && (
                <div className={clsx(
                  'flex items-center gap-2 mt-6 px-4 py-3 border text-xs font-sans font-medium uppercase tracking-widest',
                  isOutOfStock ? 'border-bordeaux/30 text-bordeaux bg-bordeaux/5' : 'border-or-profond/30 text-or-profond bg-or-profond/5'
                )}>
                  <AlertTriangle size={14} />
                  <span>{stockLabel}</span>
                </div>
              )}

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

              <div className="mt-12 space-y-4">
                <div className="flex gap-3">
                  <button
                    onClick={handleAdd}
                    disabled={isOutOfStock}
                    className={clsx(
                      'flex-1 py-4 text-label flex items-center justify-center gap-3 transition-all duration-500',
                      isOutOfStock
                        ? 'bg-gris/20 text-gris/60 cursor-not-allowed'
                        : added ? 'bg-bordeaux text-ivoire' : 'bg-encre text-ivoire hover:bg-or'
                    )}
                  >
                    {isOutOfStock ? (
                      <><AlertTriangle size={16} /> Indisponible</>
                    ) : added ? (
                      <><Check size={16} /> Ajouté au panier</>
                    ) : (
                      <><ShoppingBag size={16} /> Ajouter au panier</>
                    )}
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={inWishlist ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                    className={clsx(
                      'px-5 py-4 border transition-all duration-300',
                      inWishlist
                        ? 'border-bordeaux bg-bordeaux/5 text-bordeaux'
                        : 'border-lin text-encre/40 hover:text-or hover:border-or'
                    )}
                  >
                    <Heart size={16} className={inWishlist ? 'fill-bordeaux' : ''} />
                  </button>
                </div>

                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Bonjour CAD, je suis intéressé par "${product.name}" (${formatPrice(product.price)}). Pouvez-vous me donner plus d'informations ?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 text-label flex items-center justify-center gap-2 text-gris border border-lin hover:border-or hover:text-or transition-all duration-300"
                >
                  <MessageCircle size={14} />
                  <span>Demander conseil sur WhatsApp</span>
                </a>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  {[
                    { icon: Shield, label: 'Qualité premium' },
                    { icon: Truck, label: 'Livraison Dakar' },
                    { icon: RotateCcw, label: 'Échanges possibles' },
                  ].map(item => (
                    <div key={item.label} className="text-center">
                      <item.icon size={16} className="mx-auto text-or mb-2" />
                      <span className="text-[10px] sm:text-[9px] font-sans font-medium text-gris uppercase tracking-widest block">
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

      {relatedProducts.length > 0 && (
        <section className="py-24 bg-parchemin">
          <div className="max-w-screen-xl mx-auto px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <span className="text-label text-or flex items-center gap-3 mb-4">
                  <span className="gold-line" />
                  Vous aimerez aussi
                </span>
                <h2 className="font-serif text-encre text-3xl font-light">
                  Articles <em className="text-or italic">similaires</em>
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
