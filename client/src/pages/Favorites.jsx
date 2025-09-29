import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Star, ShoppingCart, Trash2, Filter, Grid, List, Eye } from 'lucide-react'
import { useFavorites } from '../contexts/FavoritesContext'

const Favorites = () => {
  const { favorites, removeFromFavorites, clearAllFavorites, getFavoritesByType } = useFavorites()
  const [viewMode, setViewMode] = useState('grid')
  const [filterType, setFilterType] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  const filteredFavorites = filterType === 'all' 
    ? favorites 
    : getFavoritesByType(filterType)

  const sortedFavorites = [...filteredFavorites].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.addedAt) - new Date(a.addedAt)
      case 'oldest':
        return new Date(a.addedAt) - new Date(b.addedAt)
      case 'name':
        return a.name.localeCompare(b.name)
      case 'price':
        return (a.price || 0) - (b.price || 0)
      default:
        return 0
    }
  })

  const favoriteTypes = [
    { value: 'all', label: 'All Items', count: favorites.length },
    { value: 'product', label: 'Products', count: getFavoritesByType('product').length },
    { value: 'design', label: 'Designs', count: getFavoritesByType('design').length },
    { value: 'template', label: 'Templates', count: getFavoritesByType('template').length }
  ]

  if (favorites.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <Heart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">No Favorites Yet</h1>
          <p className="text-xl text-gray-600 mb-8">
            Start exploring our products and designs to add them to your favorites!
          </p>
          <div className="space-x-4">
            <Link
              to="/products"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
            >
              Browse Products
            </Link>
            <Link
              to="/templates"
              className="bg-gray-100 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors inline-flex items-center"
            >
              View Templates
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Favorites</h1>
          <p className="text-gray-600">
            {favorites.length} item{favorites.length !== 1 ? 's' : ''} in your favorites
          </p>
        </div>
        
        <div className="mt-4 lg:mt-0 flex items-center space-x-4">
          <button
            onClick={clearAllFavorites}
            className="text-red-600 hover:text-red-800 font-medium flex items-center"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Clear All
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Type</h3>
            <div className="space-y-2">
              {favoriteTypes.map(type => (
                <button
                  key={type.value}
                  onClick={() => setFilterType(type.value)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                    filterType === type.value
                      ? 'bg-blue-100 text-blue-800'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span>{type.label}</span>
                  <span className="text-sm bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                    {type.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name A-Z</option>
              <option value="price">Price Low-High</option>
            </select>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* View Mode Toggle */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
            
            <p className="text-sm text-gray-600">
              Showing {sortedFavorites.length} of {favorites.length} items
            </p>
          </div>

          {/* Favorites Grid/List */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedFavorites.map((item) => (
                <div key={`${item.type}-${item.id}`} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={item.image || '/api/placeholder/300/200'}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.type === 'product' ? 'bg-blue-100 text-blue-800' :
                        item.type === 'design' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {item.type || 'Product'}
                      </span>
                    </div>
                    <button
                      onClick={() => removeFromFavorites(item.id, item.type)}
                      className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur rounded-full text-red-500 hover:text-red-600 transition-colors"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                    {item.rating && (
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < Math.floor(item.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-1">
                          ({item.reviews || 0})
                        </span>
                      </div>
                    )}
                    
                    {item.price && (
                      <div className="flex items-center mb-3">
                        <span className="text-lg font-bold text-gray-900">${item.price}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-gray-500 line-through ml-2">
                            ${item.originalPrice}
                          </span>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        Added {new Date(item.addedAt).toLocaleDateString()}
                      </span>
                      <div className="flex space-x-2">
                        <Link
                          to={`/${item.type === 'product' ? 'products' : item.type}/${item.id}`}
                          className="p-2 text-blue-600 hover:text-blue-800 transition-colors"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        {item.type === 'product' && (
                          <button className="p-2 text-green-600 hover:text-green-800 transition-colors" title="Add to Cart">
                            <ShoppingCart className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {sortedFavorites.map((item) => (
                <div key={`${item.type}-${item.id}`} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.image || '/api/placeholder/100/100'}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                            item.type === 'product' ? 'bg-blue-100 text-blue-800' :
                            item.type === 'design' ? 'bg-green-100 text-green-800' :
                            'bg-purple-100 text-purple-800'
                          }`}>
                            {item.type || 'Product'}
                          </span>
                          
                          {item.rating && (
                            <div className="flex items-center mt-2">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < Math.floor(item.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-600 ml-1">
                                ({item.reviews || 0} reviews)
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="text-right">
                          {item.price && (
                            <div className="flex items-center">
                              <span className="text-xl font-bold text-gray-900">${item.price}</span>
                              {item.originalPrice && (
                                <span className="text-sm text-gray-500 line-through ml-2">
                                  ${item.originalPrice}
                                </span>
                              )}
                            </div>
                          )}
                          <p className="text-xs text-gray-500 mt-1">
                            Added {new Date(item.addedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      <Link
                        to={`/${item.type === 'product' ? 'products' : item.type}/${item.id}`}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      {item.type === 'product' && (
                        <button className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors" title="Add to Cart">
                          <ShoppingCart className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() => removeFromFavorites(item.id, item.type)}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                        title="Remove from Favorites"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {sortedFavorites.length === 0 && filterType !== 'all' && (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No {filterType} favorites found.</p>
              <button
                onClick={() => setFilterType('all')}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                Show all favorites
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Favorites