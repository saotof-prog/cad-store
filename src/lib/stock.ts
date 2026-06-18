import { products } from './products'
import { LOW_STOCK_THRESHOLD } from './store'
import type { StockOverride } from './store'

export function getEffectiveStock(productId: string, overrides: StockOverride): number {
  if (productId in overrides) return overrides[productId]
  const product = products.find(p => p.id === productId)
  return product?.stock ?? 0
}

export function getStockStatus(stock: number): 'out' | 'low' | 'available' {
  if (stock <= 0) return 'out'
  if (stock <= LOW_STOCK_THRESHOLD) return 'low'
  return 'available'
}

export function getStockLabel(stock: number): string | null {
  if (stock <= 0) return 'Rupture de stock'
  if (stock <= LOW_STOCK_THRESHOLD) return `Plus que ${stock} en stock`
  return null
}
