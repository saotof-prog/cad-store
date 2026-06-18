import { NextResponse } from 'next/server'
import { products } from '@/lib/products'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const featured = searchParams.get('featured')
  const search = searchParams.get('search')
  const id = searchParams.get('id')

  if (id) {
    const product = products.find(p => p.id === id)
    if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    return NextResponse.json(product)
  }

  let filtered = [...products]

  if (category && category !== 'tout') {
    filtered = filtered.filter(p => p.category === category)
  }

  if (featured === 'true') {
    filtered = filtered.filter(p => p.isFeatured)
  }

  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    )
  }

  return NextResponse.json(filtered)
}
