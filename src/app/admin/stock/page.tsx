'use client'

import { useState, useMemo } from 'react'
import { Search, Save, RotateCcw, AlertTriangle, Package, TrendingDown, CheckCircle2 } from 'lucide-react'
import { products, categories } from '@/lib/products'
import { useStore, LOW_STOCK_THRESHOLD } from '@/lib/store'
import { getEffectiveStock, getStockStatus, getStockLabel } from '@/lib/stock'
import { clsx } from 'clsx'

export default function AdminStockPage() {
  const { stockOverrides, setProductStock, resetStock } = useStore()
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('all')
  const [filterStock, setFilterStock] = useState<'all' | 'out' | 'low' | 'available'>('all')
  const [editing, setEditing] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  const [saved, setSaved] = useState(false)

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      if (filterCat !== 'all' && p.category !== filterCat) return false
      const stock = getEffectiveStock(p.id, stockOverrides)
      const status = getStockStatus(stock)
      if (filterStock === 'out' && status !== 'out') return false
      if (filterStock === 'low' && status !== 'low') return false
      if (filterStock === 'available' && status !== 'available') return false
      if (search) {
        const q = search.toLowerCase()
        return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
      }
      return true
    })
  }, [search, filterCat, filterStock, stockOverrides])

  const stats = useMemo(() => {
    const total = products.length
    const outOfStock = products.filter(p => getEffectiveStock(p.id, stockOverrides) <= 0).length
    const lowStock = products.filter(p => {
      const s = getEffectiveStock(p.id, stockOverrides)
      return s > 0 && s <= LOW_STOCK_THRESHOLD
    }).length
    return { total, outOfStock, lowStock, available: total - outOfStock - lowStock }
  }, [stockOverrides])

  const startEdit = (productId: string, currentStock: number) => {
    setEditing(productId)
    setEditValue(String(currentStock))
  }

  const saveEdit = (productId: string) => {
    const val = parseInt(editValue, 10)
    if (!isNaN(val) && val >= 0) {
      setProductStock(productId, val)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
    setEditing(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent, productId: string) => {
    if (e.key === 'Enter') saveEdit(productId)
    if (e.key === 'Escape') setEditing(null)
  }

  return (
    <section className="min-h-screen bg-ivoire pt-32 pb-24">
      <div className="max-w-screen-xl mx-auto px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="text-label text-or flex items-center gap-3 mb-4">
              <span className="gold-line" />
              Administration
            </span>
            <h1 className="font-serif text-encre" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, lineHeight: 1.05 }}>
              Gestion des <em className="text-or italic">stocks</em>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={resetStock} className="text-label text-gris hover:text-or transition-colors flex items-center gap-2 px-4 py-3 border border-lin hover:border-or">
              <RotateCcw size={12} />
              Réinitialiser
            </button>
            {saved && (
              <div className="flex items-center gap-2 text-label text-green-600">
                <CheckCircle2 size={14} />
                Sauvegardé
              </div>
            )}
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total produits', value: stats.total, icon: Package, color: 'text-encre', bg: 'bg-parchemin' },
            { label: 'Disponibles', value: stats.available, icon: CheckCircle2, color: 'text-green-700', bg: 'bg-green-50' },
            { label: 'Stock faible', value: stats.lowStock, icon: TrendingDown, color: 'text-or-profond', bg: 'bg-amber-50' },
            { label: 'Rupture', value: stats.outOfStock, icon: AlertTriangle, color: 'text-bordeaux', bg: 'bg-red-50' },
          ].map(s => (
            <div key={s.label} className={`${s.bg} p-6`}>
              <div className="flex items-center gap-3 mb-3">
                <s.icon size={16} className={s.color} />
                <span className="text-label text-gris">{s.label}</span>
              </div>
              <p className={`font-serif text-3xl font-light ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gris" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher un produit..."
              className="w-full pl-10 pr-4 py-3 bg-parchemin border-none font-sans text-sm text-encre outline-none placeholder:text-gris/50"
            />
          </div>
          <select
            value={filterCat}
            onChange={e => setFilterCat(e.target.value)}
            className="px-4 py-3 bg-parchemin border-none font-sans text-sm text-encre outline-none cursor-pointer"
          >
            <option value="all">Toutes catégories</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
          <select
            value={filterStock}
            onChange={e => setFilterStock(e.target.value as any)}
            className="px-4 py-3 bg-parchemin border-none font-sans text-sm text-encre outline-none cursor-pointer"
          >
            <option value="all">Tous les stocks</option>
            <option value="out">Rupture</option>
            <option value="low">Stock faible</option>
            <option value="available">Disponible</option>
          </select>
        </div>

        {/* Products table */}
        <div className="bg-white border border-lin overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-encre text-ivoire">
                  <th className="text-left px-6 py-4 text-label">Produit</th>
                  <th className="text-left px-6 py-4 text-label">Catégorie</th>
                  <th className="text-left px-6 py-4 text-label">Prix</th>
                  <th className="text-center px-6 py-4 text-label">Stock</th>
                  <th className="text-center px-6 py-4 text-label">Statut</th>
                  <th className="text-right px-6 py-4 text-label">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-lin/50">
                {filteredProducts.map(p => {
                  const stock = getEffectiveStock(p.id, stockOverrides)
                  const status = getStockStatus(stock)
                  const label = getStockLabel(stock)
                  const isEditing = editing === p.id

                  return (
                    <tr key={p.id} className="hover:bg-parchemin/30 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-serif text-encre font-light">{p.name}</p>
                        <p className="text-[10px] text-gris font-mono mt-0.5">{p.id}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-label text-or">{p.category}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-serif text-encre">{p.price.toLocaleString('fr-FR')} F</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {isEditing ? (
                          <input
                            type="number"
                            min="0"
                            value={editValue}
                            onChange={e => setEditValue(e.target.value)}
                            onKeyDown={e => handleKeyDown(e, p.id)}
                            onBlur={() => saveEdit(p.id)}
                            autoFocus
                            className="w-20 text-center py-2 border border-or bg-ivoire font-sans text-sm outline-none"
                          />
                        ) : (
                          <span
                            onClick={() => startEdit(p.id, stock)}
                            className="cursor-pointer font-sans font-medium text-base"
                          >
                            {stock}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={clsx(
                          'inline-flex items-center gap-1.5 text-[10px] font-sans font-medium uppercase tracking-widest px-3 py-1.5',
                          status === 'out' && 'bg-red-50 text-bordeaux',
                          status === 'low' && 'bg-amber-50 text-or-profond',
                          status === 'available' && 'bg-green-50 text-green-700'
                        )}>
                          {status === 'out' && <AlertTriangle size={10} />}
                          {status === 'low' && <TrendingDown size={10} />}
                          {status === 'available' && <CheckCircle2 size={10} />}
                          {label || 'Disponible'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => isEditing ? saveEdit(p.id) : startEdit(p.id, stock)}
                          className={clsx(
                            'text-label px-4 py-2 transition-all duration-200',
                            isEditing
                              ? 'bg-or text-ivoire'
                              : 'text-gris border border-lin hover:border-or hover:text-or'
                          )}
                        >
                          {isEditing ? <Save size={12} /> : 'Modifier'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <Package size={32} className="text-lin mx-auto mb-4" />
              <p className="font-serif text-xl text-gris/60">Aucun produit trouvé</p>
            </div>
          )}
        </div>

        <p className="text-label text-gris/40 text-center mt-6">
          {filteredProducts.length} / {products.length} produits affichés
        </p>
      </div>
    </section>
  )
}
