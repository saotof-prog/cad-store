'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { products, formatPrice } from '@/lib/products'
import type { Product } from '@/lib/store'
import { clsx } from 'clsx'

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Product[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      setQuery('')
      setResults([])
    }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    const q = query.toLowerCase()
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    )
    setResults(filtered.slice(0, 8))
  }, [query])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-encre/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 max-w-2xl mx-auto px-8 pt-32">
        <div className="bg-ivoire border border-lin">
          <div className="flex items-center border-b border-lin px-6">
            <Search size={16} className="text-gris flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Rechercher un produit, une catégorie..."
              className="w-full bg-transparent py-5 px-4 font-sans text-sm text-encre font-light outline-none placeholder:text-gris/50"
            />
            <button onClick={onClose} className="text-gris hover:text-or transition-colors p-3">
              <X size={18} />
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto">
            {results.length > 0 ? (
              <ul className="divide-y divide-lin/50">
                {results.map(product => (
                  <li key={product.id}>
                    <Link
                      href={`/produit/${product.id}`}
                      onClick={onClose}
                      className="flex items-center gap-4 px-6 py-4 hover:bg-parchemin/50 transition-colors duration-200"
                    >
                      <div className="w-14 h-16 bg-parchemin relative overflow-hidden flex-shrink-0">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover object-center"
                          sizes="56px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-label text-or">{product.category}</span>
                        <p className="font-serif text-encre text-lg font-light truncate">{product.name}</p>
                      </div>
                      <p className="font-serif text-or text-base flex-shrink-0">{formatPrice(product.price)}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : query.trim() ? (
              <div className="text-center py-16">
                <p className="font-serif text-xl text-gris/60">Aucun résultat pour &ldquo;{query}&rdquo;</p>
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="font-serif text-xl text-gris/40">Tapez pour rechercher</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
