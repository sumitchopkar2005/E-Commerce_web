import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { signInWithGoogle, signInWithEmail, signUpWithEmail, logOut, onAuthStateChange } from '../config/firebase'
import toast from 'react-hot-toast'

// Auth Store
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      
      // Initialize auth state listener
      initializeAuth: () => {
        try {
          const unsubscribe = onAuthStateChange((user) => {
            if (user) {
              // User is signed in
              const userData = {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
                emailVerified: user.emailVerified
              }
              set({ 
                user: userData, 
                token: user.accessToken || 'auth_token_' + Date.now(),
                isAuthenticated: true,
                loading: false 
              })
            } else {
              // User is signed out
              set({ 
                user: null, 
                token: null, 
                isAuthenticated: false,
                loading: false 
              })
            }
          })
          return unsubscribe
        } catch (error) {
          console.warn('Auth initialization failed, continuing without authentication:', error)
          // Set loading to false so the app can continue
          set({ loading: false })
          return () => {} // Return empty cleanup function
        }
      },
      
      // Google Sign In
      signInWithGoogle: async () => {
        set({ loading: true })
        try {
          const result = await signInWithGoogle()
          if (result.success && result.user) {
            const userData = {
              uid: result.user.uid,
              email: result.user.email,
              displayName: result.user.displayName,
              photoURL: result.user.photoURL,
              emailVerified: result.user.emailVerified
            }
            set({ 
              user: userData, 
              token: result.user.accessToken || 'auth_token_' + Date.now(),
              isAuthenticated: true,
              loading: false 
            })
            toast.success(`Welcome, ${userData.displayName || userData.email}!`)
            return { success: true, user: userData }
          } else {
            set({ loading: false })
            toast.error(result.error || 'Sign-in failed')
            return { success: false, error: result.error }
          }
        } catch (error) {
          console.error('Sign-in error:', error)
          set({ loading: false })
          toast.error('Sign-in failed. Please try again.')
          return { success: false, error: error.message }
        }
      },

      // Email Sign In
      signInWithEmail: async (email, password) => {
        set({ loading: true })
        try {
          const result = await signInWithEmail(email, password)
          if (result.success && result.user) {
            const userData = {
              uid: result.user.uid,
              email: result.user.email,
              displayName: result.user.displayName,
              photoURL: result.user.photoURL,
              emailVerified: result.user.emailVerified
            }
            set({ 
              user: userData, 
              token: 'auth_token_' + Date.now(),
              isAuthenticated: true,
              loading: false 
            })
            toast.success(`Welcome back, ${userData.displayName || userData.email}!`)
            return { success: true, user: userData }
          }
        } catch (error) {
          console.error('Email sign-in error:', error)
          set({ loading: false })
          toast.error(error.message || 'Sign-in failed. Please try again.')
          return { success: false, error: error.message }
        }
      },

      // Email Sign Up
      signUpWithEmail: async (email, password, displayName) => {
        set({ loading: true })
        try {
          const result = await signUpWithEmail(email, password, displayName)
          if (result.success && result.user) {
            const userData = {
              uid: result.user.uid,
              email: result.user.email,
              displayName: result.user.displayName,
              photoURL: result.user.photoURL,
              emailVerified: result.user.emailVerified
            }
            set({ 
              user: userData, 
              token: 'auth_token_' + Date.now(),
              isAuthenticated: true,
              loading: false 
            })
            toast.success(`Welcome to PrintCraft, ${userData.displayName || userData.email}!`)
            return { success: true, user: userData }
          }
        } catch (error) {
          console.error('Email sign-up error:', error)
          set({ loading: false })
          toast.error(error.message || 'Sign-up failed. Please try again.')
          return { success: false, error: error.message }
        }
      },
      
      // Logout
      logout: async () => {
        set({ loading: true })
        try {
          const result = await logOut()
          if (result.success) {
            set({ 
              user: null, 
              token: null, 
              isAuthenticated: false,
              loading: false 
            })
            toast.success('Signed out successfully')
            return { success: true }
          } else {
            set({ loading: false })
            toast.error('Sign-out failed')
            return { success: false, error: result.error }
          }
        } catch (error) {
          console.error('Sign-out error:', error)
          set({ loading: false })
          toast.error('Sign-out failed. Please try again.')
          return { success: false, error: error.message }
        }
      },
      
      // Check if user is authenticated for protected actions
      requireAuth: () => {
        const { isAuthenticated } = get()
        if (!isAuthenticated) {
          toast.error('Please sign in to continue')
          return false
        }
        return true
      },
      
      // Legacy methods for backward compatibility
      login: (user, token) => {
        console.warn('login() is deprecated. Use signInWithEmail() instead.')
        set({ user, token, isAuthenticated: true })
      },
      
      updateUser: (userData) => {
        set({ user: { ...get().user, ...userData } })
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)

// Cart Store
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,
      
      addItem: (product, quantity = 1, requireAuth = true) => {
        // Check authentication if required
        if (requireAuth) {
          const authStore = useAuthStore.getState()
          if (!authStore.isAuthenticated) {
            authStore.requireAuth()
            return false
          }
        }

        const items = get().items
        const existingItem = items.find(item => item.id === product.id)
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          })
        } else {
          set({
            items: [...items, { ...product, quantity }]
          })
        }
        get().calculateTotals()
        return true
      },
      
      removeItem: (productId) => {
        set({
          items: get().items.filter(item => item.id !== productId)
        })
        get().calculateTotals()
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        
        set({
          items: get().items.map(item =>
            item.id === productId
              ? { ...item, quantity }
              : item
          )
        })
        get().calculateTotals()
      },
      
      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 })
      },
      
      calculateTotals: () => {
        const items = get().items
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
        set({ total, itemCount })
      },
    }),
    {
      name: 'cart-storage',
    }
  )
)

// UI Store
export const useUIStore = create((set) => ({
  isMenuOpen: false,
  isCartOpen: false,
  searchQuery: '',
  selectedCategory: 'all',
  
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
  closeCart: () => set({ isCartOpen: false }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
}))