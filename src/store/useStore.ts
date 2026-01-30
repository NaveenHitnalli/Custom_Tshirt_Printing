// import { create } from 'zustand'
// import { persist } from 'zustand/middleware'
// import { Product, CartItem, WishlistItem, UserProfile } from '@/lib/supabase'

// interface CartStore {
//   cartItems: (CartItem & { product: Product })[]
//   addToCart: (product: Product, size: string, quantity?: number) => void
//   removeFromCart: (id: string) => void
//   updateCartQuantity: (id: string, quantity: number) => void
//   clearCart: () => void
//   getTotalPrice: () => number
//   getTotalItems: () => number
// }

// interface WishlistStore {
//   wishlistItems: (WishlistItem & { product: Product })[]
//   addToWishlist: (product: Product) => void
//   removeFromWishlist: (productId: string) => void
//   isInWishlist: (productId: string) => boolean
//   clearWishlist: () => void
// }

// interface UserStore {
//   user: UserProfile | null
//   isAuthenticated: boolean
//   setUser: (user: UserProfile | null) => void
//   logout: () => void
// }

// interface AppStore extends CartStore, WishlistStore, UserStore {
//   // Search & Filters
//   searchQuery: string
//   setSearchQuery: (query: string) => void
//   selectedCategory: string
//   setSelectedCategory: (category: string) => void
//   priceRange: [number, number]
//   setPriceRange: (range: [number, number]) => void
//   selectedSize: string
//   setSelectedSize: (size: string) => void
//   sortBy: string
//   setSortBy: (sort: string) => void
// }

// export const useStore = create<AppStore>()(
//   persist(
//     (set, get) => ({
//       // Cart State
//       cartItems: [],
//       addToCart: (product: Product, size: string, quantity: number = 1) => {
//         const existingItem = get().cartItems.find(
//           (item) => item.product_id === product.id && item.size === size
//         )
        
//         if (existingItem) {
//           get().updateCartQuantity(existingItem.id, existingItem.quantity + quantity)
//         } else {
//           const newItem: CartItem & { product: Product } = {
//             id: Math.random().toString(36).substring(7),
//             user_id: get().user?.id || 'guest',
//             product_id: product.id,
//             size,
//             quantity,
//             product,
//           }
//           set((state) => ({ cartItems: [...state.cartItems, newItem] }))
//         }
//       },
//       removeFromCart: (id: string) => {
//         set((state) => ({
//           cartItems: state.cartItems.filter((item) => item.id !== id)
//         }))
//       },
//       updateCartQuantity: (id: string, quantity: number) => {
//         if (quantity <= 0) {
//           get().removeFromCart(id)
//           return
//         }
//         set((state) => ({
//           cartItems: state.cartItems.map((item) =>
//             item.id === id ? { ...item, quantity } : item
//           )
//         }))
//       },
//       clearCart: () => set({ cartItems: [] }),
//       getTotalPrice: () => {
//         return get().cartItems.reduce(
//           (total, item) => total + (item.product.price_inr * item.quantity),
//           0
//         )
//       },
//       getTotalItems: () => {
//         return get().cartItems.reduce((total, item) => total + item.quantity, 0)
//       },

//       // Wishlist State
//       wishlistItems: [],
//       addToWishlist: (product: Product) => {
//         const newItem: WishlistItem & { product: Product } = {
//           id: Math.random().toString(36).substring(7),
//           user_id: get().user?.id || 'guest',
//           product_id: product.id,
//           product,
//         }
//         set((state) => ({
//           wishlistItems: [...state.wishlistItems.filter(item => item.product_id !== product.id), newItem]
//         }))
//       },
//       removeFromWishlist: (productId: string) => {
//         set((state) => ({
//           wishlistItems: state.wishlistItems.filter((item) => item.product_id !== productId)
//         }))
//       },
//       isInWishlist: (productId: string) => {
//         return get().wishlistItems.some((item) => item.product_id === productId)
//       },
//       clearWishlist: () => set({ wishlistItems: [] }),

//       // User State
//       user: null,
//       isAuthenticated: false,
//       setUser: (user: UserProfile | null) => {
//         set({ user, isAuthenticated: !!user })
//       },
//       logout: () => {
//         set({ user: null, isAuthenticated: false })
//         get().clearCart()
//         get().clearWishlist()
//       },

//       // Search & Filter State
//       searchQuery: '',
//       setSearchQuery: (query: string) => set({ searchQuery: query }),
//       selectedCategory: '',
//       setSelectedCategory: (category: string) => set({ selectedCategory: category }),
//       priceRange: [0, 2000],
//       setPriceRange: (range: [number, number]) => set({ priceRange: range }),
//       selectedSize: '',
//       setSelectedSize: (size: string) => set({ selectedSize: size }),
//       sortBy: 'newest',
//       setSortBy: (sort: string) => set({ sortBy: sort }),
//     }),
//     {
//       name: 'flex-fuel-store',
//       partialize: (state) => ({
//         // Only persist cart, wishlist, and user data
//         cartItems: state.cartItems,
//         wishlistItems: state.wishlistItems,
//         user: state.user,
//         isAuthenticated: state.isAuthenticated,
//       }),
//     }
//   )
// )

// // Separate stores for better organization
// export const useCartStore = () => {
//   const store = useStore()
//   return {
//     items: store.cartItems,
//     addItem: store.addToCart,
//     removeItem: store.removeFromCart,
//     updateQuantity: store.updateCartQuantity,
//     clearCart: store.clearCart,
//     getTotalPrice: store.getTotalPrice,
//     getTotalItems: store.getTotalItems,
//   }
// }

// export const useWishlistStore = () => {
//   const store = useStore()
//   return {
//     items: store.wishlistItems,
//     addItem: store.addToWishlist,
//     removeItem: store.removeFromWishlist,
//     isInWishlist: store.isInWishlist,
//     clearWishlist: store.clearWishlist,
//   }
// }



import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product, CartItem, WishlistItem, UserProfile } from '@/lib/supabase'

interface CartStore {
  cartItems: (CartItem & { product: Product })[]
  addToCart: (product: Product, size: string, quantity?: number) => void
  removeFromCart: (id: string) => void
  updateCartQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalItems: () => number
}

interface WishlistStore {
  wishlistItems: (WishlistItem & { product: Product })[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  clearWishlist: () => void
}

interface UserStore {
  user: UserProfile | null
  isAuthenticated: boolean
  setUser: (user: UserProfile | null) => void
  logout: () => void
  syncUserFromSupabase: () => Promise<void>
}

interface AppStore extends CartStore, WishlistStore, UserStore {
  searchQuery: string
  setSearchQuery: (query: string) => void
  selectedCategory: string
  setSelectedCategory: (category: string) => void
  priceRange: [number, number]
  setPriceRange: (range: [number, number]) => void
  selectedSize: string
  setSelectedSize: (size: string) => void
  sortBy: string
  setSortBy: (sort: string) => void
}

import { supabase } from '@/lib/supabase'

export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // 🛒 CART
      cartItems: [],
      addToCart: (product: Product, size: string, quantity: number = 1) => {
        const existingItem = get().cartItems.find(
          (item) => item.product_id === product.id && item.size === size
        )

        if (existingItem) {
          get().updateCartQuantity(existingItem.id, existingItem.quantity + quantity)
        } else {
          const newItem: CartItem & { product: Product } = {
            id: Math.random().toString(36).substring(7),
            user_id: get().user?.id || 'guest',
            product_id: product.id,
            size,
            quantity,
            product,
          }
          set((state) => ({ cartItems: [...state.cartItems, newItem] }))
        }
      },
      removeFromCart: (id: string) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== id),
        }))
      },
      updateCartQuantity: (id: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(id)
          return
        }
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        }))
      },
      clearCart: () => set({ cartItems: [] }),
      getTotalPrice: () =>
        get().cartItems.reduce(
          (total, item) => total + item.product.price_inr * item.quantity,
          0
        ),
      getTotalItems: () =>
        get().cartItems.reduce((total, item) => total + item.quantity, 0),

      // 💖 WISHLIST
      wishlistItems: [],
      addToWishlist: (product: Product) => {
        const newItem: WishlistItem & { product: Product } = {
          id: Math.random().toString(36).substring(7),
          user_id: get().user?.id || 'guest',
          product_id: product.id,
          product,
        }
        set((state) => ({
          wishlistItems: [
            ...state.wishlistItems.filter((item) => item.product_id !== product.id),
            newItem,
          ],
        }))
      },
      removeFromWishlist: (productId: string) => {
        set((state) => ({
          wishlistItems: state.wishlistItems.filter(
            (item) => item.product_id !== productId
          ),
        }))
      },
      isInWishlist: (productId: string) =>
        get().wishlistItems.some((item) => item.product_id === productId),
      clearWishlist: () => set({ wishlistItems: [] }),

      // 👤 USER
      user: null,
      isAuthenticated: false,
      setUser: (user: UserProfile | null) => {
        set({ user, isAuthenticated: !!user })
      },
      logout: () => {
        set({ user: null, isAuthenticated: false })
        get().clearCart()
        get().clearWishlist()
      },

      // 🧩 SYNC SUPABASE SESSION
      syncUserFromSupabase: async () => {
        const { data } = await supabase.auth.getSession()
        const u = data?.session?.user
        if (u) {
          set({
            user: {
              id: u.id,
              email: u.email!,
              username: u.user_metadata?.name || u.email!.split('@')[0],
              full_name: u.user_metadata?.name || '',
            },
            isAuthenticated: true,
          })
        } else {
          set({ user: null, isAuthenticated: false })
        }
      },

      // 🔎 SEARCH + FILTERS
      searchQuery: '',
      setSearchQuery: (query: string) => set({ searchQuery: query }),
      selectedCategory: '',
      setSelectedCategory: (category: string) => set({ selectedCategory: category }),
      priceRange: [0, 2000],
      setPriceRange: (range: [number, number]) => set({ priceRange: range }),
      selectedSize: '',
      setSelectedSize: (size: string) => set({ selectedSize: size }),
      sortBy: 'newest',
      setSortBy: (sort: string) => set({ sortBy: sort }),
    }),
    {
      name: 'flex-fuel-store',
      partialize: (state) => ({
        cartItems: state.cartItems,
        wishlistItems: state.wishlistItems,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

// Separate stores for organization
export const useCartStore = () => {
  const store = useStore()
  return {
    items: store.cartItems,
    addItem: store.addToCart,
    removeItem: store.removeFromCart,
    updateQuantity: store.updateCartQuantity,
    clearCart: store.clearCart,
    getTotalPrice: store.getTotalPrice,
    getTotalItems: store.getTotalItems,
  }
}

export const useWishlistStore = () => {
  const store = useStore()
  return {
    items: store.wishlistItems,
    addItem: store.addToWishlist,
    removeItem: store.removeFromWishlist,
    isInWishlist: store.isInWishlist,
    clearWishlist: store.clearWishlist,
  }
}
