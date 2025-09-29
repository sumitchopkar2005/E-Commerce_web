import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Star, ShoppingBag, Heart, Truck, Shield, ArrowLeft, Plus, Minus, Edit3, Palette, Upload, Download, Eye, Layers, Zap, CheckCircle } from 'lucide-react'
import { useCartStore, useAuthStore } from '../store/useStore'
import { getProductById } from '../data/products'
import DesignEditor from '../components/DesignEditor'
import SmartCustomizer from '../components/SmartCustomizer'
import SmartBadge from '../components/SmartBadge'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('Standard')
  const [selectedMaterial, setSelectedMaterial] = useState('Premium Matte')
  const [selectedFinish, setSelectedFinish] = useState('Matte')
  const [showDesignEditor, setShowDesignEditor] = useState(false)
  const [showSmartCustomizer, setShowSmartCustomizer] = useState(false)
  const [customizations, setCustomizations] = useState({})

  // Get product data from database
  const product = getProductById(id)
  
  // Handle case where product is not found
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link
            to="/products"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  // Create a safe product object with fallbacks
  const safeProduct = {
    id: product.id || id,
    name: product.name || 'Product Name',
    price: product.price || 0,
    originalPrice: product.originalPrice || product.price || 0,
    images: product.images || [product.image] || ['https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=600&h=400&fit=crop'],
    rating: product.rating || 4.5,
    reviews: product.reviews || 0,
    category: product.category || 'Products',
    description: product.description || 'High-quality product with professional design and customization options.',
    features: product.features || [
      'Professional quality',
      'Customizable design',
      'Fast delivery',
      'Premium materials',
      'Expert support'
    ],
    inStock: product.inStock !== false
  }

  // Handle add to cart functionality
  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart')
      navigate('/auth')
      return
    }

    const cartItem = {
      id: safeProduct.id,
      name: safeProduct.name,
      price: safeProduct.price,
      quantity,
      selectedOptions: {
        size: selectedSize,
        material: selectedMaterial,
        finish: selectedFinish
      },
      customizations,
      image: safeProduct.images[0]
    }

    addItem(cartItem)
    toast.success('Added to cart!')
  }

  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=600&h=400&fit=crop'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>
            <nav className="text-sm text-gray-500">
              <Link to="/" className="hover:text-gray-700">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/products" className="hover:text-gray-700">Products</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{safeProduct.name}</span>
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-start">
          {/* Product Images */}
          <div className="flex flex-col-reverse">
            <div className="hidden mt-6 w-full max-w-2xl mx-auto sm:block lg:max-w-none">
              <div className="grid grid-cols-4 gap-6">
                {safeProduct.images.map((image, index) => (
                  <button
                    key={index}
                    className={`relative h-24 bg-white rounded-md flex items-center justify-center text-sm font-medium uppercase text-gray-900 cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring focus:ring-opacity-50 focus:ring-offset-4 ${
                      selectedImage === index
                        ? 'ring-2 ring-blue-500 ring-opacity-50'
                        : 'ring-1 ring-gray-300'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${safeProduct.name} ${index + 1}`}
                      className="w-full h-full object-cover rounded-md"
                      onError={handleImageError}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full aspect-w-1 aspect-h-1">
              <img
                src={safeProduct.images[selectedImage]}
                alt={safeProduct.name}
                className="w-full h-full object-cover rounded-lg"
                onError={handleImageError}
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <div className="mb-6">
              <SmartBadge category={safeProduct.category} />
            </div>
            
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
              {safeProduct.name}
            </h1>

            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[0, 1, 2, 3, 4].map((rating) => (
                  <Star
                    key={rating}
                    className={`h-5 w-5 ${
                      rating < Math.floor(safeProduct.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="ml-2 text-sm text-gray-600">
                  {safeProduct.rating} ({safeProduct.reviews} reviews)
                </span>
              </div>
            </div>

            <div className="text-3xl font-bold text-gray-900 mb-6">
              ${safeProduct.price}
              {safeProduct.originalPrice && safeProduct.originalPrice > safeProduct.price && (
                <span className="text-lg font-normal text-gray-500 line-through ml-2">
                  ${safeProduct.originalPrice}
                </span>
              )}
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">
              {safeProduct.description}
            </p>

            {/* Product Features */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {safeProduct.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Customization Options */}
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Size
                </label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Small">Small</option>
                  <option value="Standard">Standard</option>
                  <option value="Large">Large</option>
                  <option value="Extra Large">Extra Large</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Material
                </label>
                <select
                  value={selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Standard">Standard</option>
                  <option value="Premium Matte">Premium Matte</option>
                  <option value="Glossy">Glossy</option>
                  <option value="Recycled">Recycled</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Finish
                </label>
                <select
                  value={selectedFinish}
                  onChange={(e) => setSelectedFinish(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Matte">Matte</option>
                  <option value="Glossy">Glossy</option>
                  <option value="Satin">Satin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 border border-gray-300 rounded-md min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Design Tools */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => setShowDesignEditor(true)}
                className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Palette className="w-5 h-5 mr-2" />
                Design Editor
              </button>
              <button
                onClick={() => setShowSmartCustomizer(true)}
                className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Zap className="w-5 h-5 mr-2" />
                Smart Customizer
              </button>
            </div>

            {/* Add to Cart */}
            <div className="flex space-x-4 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={!safeProduct.inStock}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                {safeProduct.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Heart className="w-6 h-6" />
              </button>
            </div>

            {/* Shipping Info */}
            <div className="border-t pt-6">
              <div className="flex items-center mb-4">
                <Truck className="w-5 h-5 text-green-600 mr-3" />
                <span className="text-sm text-gray-700">
                  Free shipping on orders over $50
                </span>
              </div>
              <div className="flex items-center">
                <Shield className="w-5 h-5 text-blue-600 mr-3" />
                <span className="text-sm text-gray-700">
                  30-day satisfaction guarantee
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Design Editor Modal */}
      {showDesignEditor && (
        <DesignEditor
          product={safeProduct}
          onClose={() => setShowDesignEditor(false)}
          onSave={(design) => {
            setCustomizations(prev => ({ ...prev, design }))
            setShowDesignEditor(false)
            toast.success('Design saved!')
          }}
        />
      )}

      {/* Smart Customizer Modal */}
      {showSmartCustomizer && (
        <SmartCustomizer
          product={safeProduct}
          onClose={() => setShowSmartCustomizer(false)}
          onSave={(customization) => {
            setCustomizations(prev => ({ ...prev, ...customization }))
            setShowSmartCustomizer(false)
            toast.success('Customization applied!')
          }}
        />
      )}
    </div>
  )
}

export default ProductDetail