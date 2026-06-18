import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Product {
  id: string
  name: string
  category: string
  price: number
  currency: string
  images: string[]
  sizes?: string[]
  description: string
  badge?: string
  isNew?: boolean
  isFeatured?: boolean
}

export interface CartItem {
  product: Product
  size?: string
  quantity: number
}

interface StoreState {
  // Cart
  cart: CartItem[]
  isCartOpen: boolean
  addToCart: (product: Product, size?: string) => void
  removeFromCart: (productId: string, size?: string) => void
  updateQuantity: (productId: string, size: string | undefined, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  cartTotal: () => number
  cartCount: () => number

  // Wishlist
  wishlist: string[]
  toggleWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean

  // UI
  isMenuOpen: boolean
  toggleMenu: () => void
  activeCategory: string
  setActiveCategory: (cat: string) => void
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      isCartOpen: false,
      isMenuOpen: false,
      activeCategory: 'tout',
      wishlist: [],

      toggleWishlist: (productId) => {
        const wishlist = get().wishlist
        set({
          wishlist: wishlist.includes(productId)
            ? wishlist.filter(id => id !== productId)
            : [...wishlist, productId]
        })
      },

      isInWishlist: (productId) => get().wishlist.includes(productId),

      addToCart: (product, size) => {
        const cart = get().cart
        const existing = cart.find(
          item => item.product.id === product.id && item.size === size
        )
        if (existing) {
          set({
            cart: cart.map(item =>
              item.product.id === product.id && item.size === size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          })
        } else {
          set({ cart: [...cart, { product, size, quantity: 1 }] })
        }
      },

      removeFromCart: (productId, size) => {
        set({
          cart: get().cart.filter(
            item => !(item.product.id === productId && item.size === size)
          ),
        })
      },

      updateQuantity: (productId, size, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, size)
          return
        }
        set({
          cart: get().cart.map(item =>
            item.product.id === productId && item.size === size
              ? { ...item, quantity }
              : item
          ),
        })
      },

      clearCart: () => set({ cart: [] }),

      toggleCart: () => set(state => ({ isCartOpen: !state.isCartOpen })),

      cartTotal: () =>
        get().cart.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        ),

      cartCount: () =>
        get().cart.reduce((count, item) => count + item.quantity, 0),

      toggleMenu: () => set(state => ({ isMenuOpen: !state.isMenuOpen })),

      setActiveCategory: (cat) => set({ activeCategory: cat }),
    }),
    {
      name: 'cad-store',
      partialize: state => ({ cart: state.cart, wishlist: state.wishlist }),
    }
  )
)
