'use client'

import { useState } from 'react'
import { ShoppingBag, Eye, Heart, AlertTriangle } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Product, useStore } from '@/lib/store'
import { formatPrice } from '@/lib/products'
import { getEffectiveStock, getStockStatus, getStockLabel } from '@/lib/stock'
import { clsx } from 'clsx'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product.sizes?.[0])
  const [added, setAdded] = useState(false)
  const { addToCart, toggleWishlist, isInWishlist, stockOverrides } = useStore()
  const inWishlist = isInWishlist(product.id)

  const stock = getEffectiveStock(product.id, stockOverrides)
  const stockStatus = getStockStatus(stock)
  const stockLabel = getStockLabel(stock)
  const isOutOfStock = stockStatus === 'out'

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    if (isOutOfStock) return
    addToCart(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.id)
  }

  return (
    <article className="reveal group" style={{ transitionDelay: `${index * 0.08}s` }}>
      <Link href={`/produit/${product.id}`} className="block">
        <div className="relative overflow-hidden bg-parchemin aspect-[3/4] img-zoom">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
          {/* Badges */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            {(product.badge || product.isNew) && (
              <span className="badge-or text-[10px] sm:text-[9px]">{product.isNew ? 'Nouveau' : product.badge}</span>
            )}
            {isOutOfStock && (
              <span className="badge-or text-[10px] sm:text-[9px]" style={{ background: '#6B1E3A' }}>Rupture</span>
            )}
            {stockStatus === 'low' && (
              <span className="badge-or text-[10px] sm:text-[9px]" style={{ background: '#A07A2E', color: '#F7F3EC' }}>
                Bientôt épuisé
              </span>
            )}
          </div>

          {/* Wishlist button — always visible */}
          <button
            onClick={handleWishlist}
            aria-label={inWishlist ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            className="absolute top-4 right-4 z-10 p-2.5 bg-ivoire/80 backdrop-blur-sm hover:bg-ivoire transition-all duration-300"
          >
            <Heart
              size={14}
              className={clsx(
                'transition-colors duration-300',
                inWishlist ? 'fill-bordeaux text-bordeaux' : 'text-encre/60'
              )}
            />
          </button>

          {/* Hover overlay — desktop only */}
          <div className="absolute inset-0 bg-encre/0 group-hover:bg-encre/20 transition-all duration-500 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 max-lg:hidden">
            <div className="flex gap-2">
              <button onClick={handleAdd}
                disabled={isOutOfStock}
                className={clsx(
                  'flex items-center gap-2 px-5 py-3 text-[10px] font-sans font-medium tracking-widest uppercase transition-all duration-300',
                  isOutOfStock
                    ? 'bg-gris/20 text-gris cursor-not-allowed'
                    : added ? 'bg-bordeaux text-ivoire' : 'bg-ivoire text-encre hover:bg-or hover:text-ivoire'
                )}>
                {isOutOfStock ? <AlertTriangle size={12} /> : <ShoppingBag size={12} />}
                {isOutOfStock ? 'Indisponible' : added ? 'Ajouté ✓' : 'Ajouter'}
              </button>
              <Link href={`/produit/${product.id}`}
                className="bg-ivoire/20 backdrop-blur-sm text-ivoire p-3 hover:bg-ivoire hover:text-encre transition-all duration-300">
                <Eye size={14} />
              </Link>
            </div>
          </div>
        </div>
      </Link>

      <div className="pt-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <span className="text-label text-or">{product.category}</span>
            <Link href={`/produit/${product.id}`}>
              <h3 className="font-serif text-encre text-xl font-light mt-1 hover:text-or transition-colors duration-300 leading-tight">
                {product.name}
              </h3>
            </Link>
          </div>
          {/* Mobile add to cart button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              if (!isOutOfStock) handleAdd(e as any)
            }}
            disabled={isOutOfStock}
            aria-label={isOutOfStock ? 'Indisponible' : 'Ajouter au panier'}
            className={clsx(
              'lg:hidden p-3 border transition-all duration-300 flex-shrink-0',
              isOutOfStock
                ? 'border-gris/30 text-gris/50 cursor-not-allowed'
                : added ? 'bg-bordeaux border-bordeaux text-ivoire' : 'border-lin text-encre/60 hover:border-or hover:text-or'
            )}
          >
            {isOutOfStock ? <AlertTriangle size={14} /> : added ? <span className="text-[10px] sm:text-[9px] font-sans font-medium">✓</span> : <ShoppingBag size={14} />}
          </button>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="font-serif text-or text-lg">{formatPrice(product.price)}</p>
            {stockLabel && (
              <p className={clsx(
                'text-[10px] sm:text-[9px] font-sans font-medium uppercase tracking-widest mt-1',
                isOutOfStock ? 'text-bordeaux' : 'text-or-profond'
              )}>
                {stockLabel}
              </p>
            )}
          </div>
          {product.sizes && product.sizes.length > 0 && (
            <div className="flex gap-1">
              {product.sizes.slice(0, 4).map(size => (
                <button key={size}
                  onClick={(e) => { e.preventDefault(); setSelectedSize(size) }}
                  className={clsx(
                    'w-9 h-9 sm:w-7 sm:h-7 text-[10px] sm:text-[9px] font-sans border transition-all duration-200',
                    selectedSize === size ? 'border-or bg-or text-ivoire' : 'border-lin text-gris hover:border-encre'
                  )}>
                  {size}
                </button>
              ))}
              {product.sizes.length > 4 && (
                <span className="w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center text-[10px] sm:text-[9px] text-gris border border-lin">
                  +{product.sizes.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}