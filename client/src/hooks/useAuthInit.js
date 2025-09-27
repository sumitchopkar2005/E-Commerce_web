import { useEffect } from 'react'
import { useAuthStore } from '../store/useStore'

export const useAuthInit = () => {
  const initializeAuth = useAuthStore(state => state.initializeAuth)

  useEffect(() => {
    // Initialize Firebase auth state listener
    const unsubscribe = initializeAuth()
    
    // Cleanup function
    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [initializeAuth])
}