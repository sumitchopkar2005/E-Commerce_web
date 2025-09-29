import { useState, useEffect } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { Filter, Grid, List, Star, ShoppingBag, Search, Heart } from 'lucide-react'
import { useCartStore, useAuthStore } from '../store/useStore'
import { useFavorites } from '../contexts/FavoritesContext'
import { getAllProducts, getProductsByCategory, categories, searchProducts } from '../data/products'
import toast from 'react-hot-toast'

const Products = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { addItem } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const { toggleFavorite, isFavorite } = useFavorites()
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('name')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 500])
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 20

  // Get all products from database
  const allProducts = getAllProducts()

  // Filter and sort products
  const getFilteredProducts = () => {
    let filtered = allProducts

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = getProductsByCategory(selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = searchProducts(searchQuery.trim())
      if (selectedCategory !== 'all') {
        filtered = filtered.filter(product => product.category === selectedCategory)
      }
    }

    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'popular':
          return b.reviews - a.reviews
        case 'name':
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }

  const filteredProducts = getFilteredProducts()
  
  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
  const startIndex = (currentPage - 1) * productsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage)

  const handleAddToCart = (product) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart')
      navigate('/auth')
      return
    }

    const success = addItem(product, 1, true)
    if (success) {
      toast.success(`${product.name} added to cart!`)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setCurrentPage(1) // Reset to first page on search
  }

  useEffect(() => {
    const category = searchParams.get('category')
    if (category) {
      setSelectedCategory(category)
    }
    setCurrentPage(1) // Reset page when category changes
  }, [searchParams])

  useEffect(() => {
    setCurrentPage(1) // Reset page when filters change
  }, [selectedCategory, searchQuery, priceRange, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 mt-2">
            Showing {paginatedProducts.length} of {filteredProducts.length} products 
            <span className="text-blue-600 font-medium"> ({allProducts.length} total products)</span>
          </p>
        </div>
        
        {/* View Controls */}
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <div className="flex border rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="name">Sort by Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="space-y-6">
          {/* Search */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Search
            </h3>
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </form>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Categories
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {categories.map(category => {
                const count = category.id === 'all' ? allProducts.length : getProductsByCategory(category.id).length
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="flex items-center">
                        <span className="mr-2">{category.icon}</span>
                        {category.name}
                      </span>
                      <span className="text-sm opacity-75">({count})</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Price Range</h3>
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max="500"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                  className="w-1/2 px-2 py-1 border rounded text-sm"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 500])}
                  className="w-1/2 px-2 py-1 border rounded text-sm"
                />
              </div>
            </div>
          </div>

          {/* Quick Filters */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Filters</h3>
            <div className="space-y-2">
              <button
                onClick={() => setPriceRange([0, 25])}
                className="w-full text-left px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm"
              >
                Under $25
              </button>
              <button
                onClick={() => setPriceRange([25, 100])}
                className="w-full text-left px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm"
              >
                $25 - $100
              </button>
              <button
                onClick={() => setPriceRange([100, 500])}
                className="w-full text-left px-3 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm"
              >
                Over $100
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        <div className="lg:col-span-3 products-container">
          {paginatedProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSearchQuery('')
                  setPriceRange([0, 500])
                }}
                className="mt-4 text-blue-600 hover:text-blue-800"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className={
                viewMode === 'grid' 
                  ? 'product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6' 
                  : 'space-y-4'
              }>
                {paginatedProducts.map(product => (
                  <div
                    key={product.id}
                    className={
                      viewMode === 'grid'
                        ? 'card group w-full'
                        : 'card group flex'
                    }
                  >
                    {viewMode === 'grid' ? (
                      // Grid View
                      <>
                        <div className="relative overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <button
                            onClick={() => toggleFavorite(product)}
                            className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors"
                          >
                            <Heart 
                              className={`h-4 w-4 transition-colors ${
                                isFavorite(product.id) 
                                  ? 'text-red-500 fill-red-500' 
                                  : 'text-gray-600 hover:text-red-500'
                              }`} 
                            />
                          </button>
                          {product.originalPrice > product.price && (
                            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                              Sale
                            </div>
                          )}
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                              <span className="text-white font-semibold">Out of Stock</span>
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-500 capitalize">
                              {categories.find(cat => cat.id === product.category)?.name || product.category.replace('-', ' ')}
                            </span>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm text-gray-600">
                                {product.rating} ({product.reviews})
                              </span>
                            </div>
                          </div>
                          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center space-x-2 mb-4">
                            <span className="text-xl font-bold text-blue-600">
                              ${product.price}
                            </span>
                            {product.originalPrice > product.price && (
                              <span className="text-sm text-gray-500 line-through">
                                ${product.originalPrice}
                              </span>
                            )}
                          </div>
                          <div className="flex space-x-2">
                            <Link
                              to={`/products/${product.id}`}
                              className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg text-center font-semibold hover:bg-gray-300 transition-colors text-sm"
                            >
                              View Details
                            </Link>
                            <button
                              onClick={() => handleAddToCart(product)}
                              disabled={!product.inStock}
                              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                              <ShoppingBag className="h-5 w-5" />
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      // List View
                      <>
                        <div className="w-48 flex-shrink-0 relative overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                              <span className="text-white font-semibold text-sm">Out of Stock</span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 p-4">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-sm text-gray-500 capitalize">
                                  {categories.find(cat => cat.id === product.category)?.name || product.category.replace('-', ' ')}
                                </span>
                                <div className="flex items-center space-x-1">
                                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                  <span className="text-sm text-gray-600">
                                    {product.rating} ({product.reviews} reviews)
                                  </span>
                                </div>
                              </div>
                              <h3 className="font-semibold text-xl mb-2">{product.name}</h3>
                              <p className="text-gray-600 mb-4">{product.description}</p>
                              <div className="flex items-center space-x-2">
                                <span className="text-2xl font-bold text-blue-600">
                                  ${product.price}
                                </span>
                                {product.originalPrice > product.price && (
                                  <span className="text-lg text-gray-500 line-through">
                                    ${product.originalPrice}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex flex-col space-y-2 ml-4">
                              <button
                                onClick={() => toggleFavorite(product)}
                                className={`p-2 rounded-lg transition-colors ${
                                  isFavorite(product.id)
                                    ? 'bg-red-100 text-red-600'
                                    : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
                                }`}
                              >
                                <Heart 
                                  className={`h-4 w-4 ${
                                    isFavorite(product.id) ? 'fill-current' : ''
                                  }`} 
                                />
                              </button>
                              <Link
                                to={`/products/${product.id}`}
                                className="bg-gray-200 text-gray-800 py-2 px-4 rounded-lg text-center font-semibold hover:bg-gray-300 transition-colors whitespace-nowrap"
                              >
                                View Details
                              </Link>
                              <button
                                onClick={() => handleAddToCart(product)}
                                disabled={!product.inStock}
                                className="bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed whitespace-nowrap"
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center space-x-2 mt-8">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    Previous
                  </button>
                  
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const startPage = Math.max(1, currentPage - 2)
                    const pageNum = startPage + i
                    if (pageNum > totalPages) return null
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-2 border rounded-lg ${
                          currentPage === pageNum
                            ? 'bg-blue-600 text-white'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  })}
                  
                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="px-2">...</span>
                      <button
                        onClick={() => setCurrentPage(totalPages)}
                        className="px-3 py-2 border rounded-lg hover:bg-gray-100"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                  
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                  >
                    Next
                  </button>
                </div>
              )}

              <div className="text-center text-sm text-gray-600 mt-4">
                Page {currentPage} of {totalPages} • {filteredProducts.length} products found
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Products