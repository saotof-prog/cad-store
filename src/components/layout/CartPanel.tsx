'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { X, Minus, Plus, ShoppingBag, MessageCircle } from 'lucide-react'
import { useStore } from '@/lib/store'
import { formatPrice } from '@/lib/products'
import { clsx } from 'clsx'

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '221775844772'

export function CartPanel() {
  const { cart, isCartOpen, toggleCart, removeFromCart, updateQuantity, cartTotal, cartCount } = useStore()
  const total = cartTotal()
  const count = cartCount()

  // Fermer avec Échap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') toggleCart() }
    if (isCartOpen) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isCartOpen, toggleCart])

  // Bloquer le scroll du body
  useEffect(() => {
    document.body.style.overflow = isCartOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isCartOpen])

  const handleWhatsApp = () => {
    const lines = cart.map(item =>
      `• ${item.product.name}${item.size ? ` (${item.size})` : ''} × ${item.quantity} = ${formatPrice(item.product.price * item.quantity)}`
    )
    const message = [
      '🛍️ *Commande CAD — Campus Accoutrement Divers*',
      '',
      ...lines,
      '',
      `*Total : ${formatPrice(total)}*`,
      '',
      'Bonjour, je souhaite commander ces articles. Merci !',
    ].join('\n')

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={clsx(
          'fixed inset-0 z-50 bg-encre/40 backdrop-blur-sm transition-opacity duration-500',
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={toggleCart}
      />

      {/* Panel */}
      <div
        className={clsx(
          'fixed top-0 right-0 h-full w-full max-w-md z-50 bg-ivoire flex flex-col',
          'transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]',
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-7 border-b border-lin">
          <div>
            <span className="text-label text-gris">Votre sélection</span>
            <h2 className="font-serif text-2xl font-light text-encre mt-0.5">
              Panier
              {count > 0 && (
                <span className="ml-2 font-sans text-sm font-light text-gris">({count})</span>
              )}
            </h2>
          </div>
          <button
            onClick={toggleCart}
            className="text-encre/40 hover:text-or transition-colors duration-300 p-1"
            aria-label="Fermer le panier"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={40} className="text-lin" />
              <p className="font-serif text-xl text-encre/40">Votre panier est vide</p>
              <p className="text-label text-gris">Découvrez notre collection</p>
              <button onClick={toggleCart} className="btn-or mt-4">
                <span>Explorer</span>
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-lin/50 space-y-0">
              {cart.map((item, i) => (
                <li key={`${item.product.id}-${item.size}-${i}`} className="py-6 flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-24 bg-parchemin flex-shrink-0 relative overflow-hidden">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover object-center"
                      sizes="80px"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <span className="text-label text-or">{item.product.category}</span>
                    <p className="font-serif text-lg font-light text-encre leading-tight mt-0.5">
                      {item.product.name}
                    </p>
                    {item.size && (
                      <p className="text-label text-gris mt-1">Taille : {item.size}</p>
                    )}
                    <p className="font-serif text-base text-or mt-2">
                      {formatPrice(item.product.price)}
                    </p>

                    {/* Qty + Remove */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3 border border-lin">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          className="px-3 py-1 text-encre/60 hover:text-or transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-sans text-sm w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="px-3 py-1 text-encre/60 hover:text-or transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className="text-label text-gris hover:text-bordeaux transition-colors"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-lin px-8 py-7">
            <div className="flex items-baseline justify-between mb-6">
              <span className="text-label text-gris">Total estimé</span>
              <span className="font-serif text-3xl font-light text-encre">
                {formatPrice(total)}
              </span>
            </div>
            <button
              onClick={handleWhatsApp}
              className="w-full btn-encre justify-center gap-3 py-4"
            >
              <MessageCircle size={16} />
              <span>Commander via WhatsApp</span>
            </button>
            <p className="text-center text-label text-gris mt-4">
              Paiement & livraison confirmés par notre équipe
            </p>
          </div>
        )}
      </div>
    </>
  )
}
