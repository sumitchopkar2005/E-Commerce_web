import { createContext, useContext, useState, useEffect } from 'react'

const FavoritesContext = createContext()

export const useFavorites = () => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([])

  // Load favorites from localStorage on mount
  useEffect(() => {
    const storedFavorites = localStorage.getItem('printcraft_favorites')
    if (storedFavorites) {
      try {
        setFavorites(JSON.parse(storedFavorites))
      } catch (error) {
        console.error('Error loading favorites from localStorage:', error)
        setFavorites([])
      }
    }
  }, [])

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('printcraft_favorites', JSON.stringify(favorites))
  }, [favorites])

  const addToFavorites = (item) => {
    setFavorites(prev => {
      // Check if item is already in favorites
      const isAlreadyFavorite = prev.some(fav => fav.id === item.id && fav.type === item.type)
      if (isAlreadyFavorite) {
        return prev
      }
      
      const favoriteItem = {
        ...item,
        addedAt: new Date().toISOString(),
        type: item.type || 'product' // default to product if no type specified
      }
      
      return [...prev, favoriteItem]
    })
  }

  const removeFromFavorites = (itemId, type = 'product') => {
    setFavorites(prev => prev.filter(fav => !(fav.id === itemId && fav.type === type)))
  }

  const isFavorite = (itemId, type = 'product') => {
    return favorites.some(fav => fav.id === itemId && fav.type === type)
  }

  const toggleFavorite = (item) => {
    const itemType = item.type || 'product'
    if (isFavorite(item.id, itemType)) {
      removeFromFavorites(item.id, itemType)
    } else {
      addToFavorites(item)
    }
  }

  const getFavoritesByType = (type) => {
    return favorites.filter(fav => fav.type === type)
  }

  const clearAllFavorites = () => {
    setFavorites([])
  }

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    toggleFavorite,
    getFavoritesByType,
    clearAllFavorites,
    favoritesCount: favorites.length
  }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}