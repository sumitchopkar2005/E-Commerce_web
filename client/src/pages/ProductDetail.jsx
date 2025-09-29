import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Star, ShoppingBag, Heart, Truck, Shield, ArrowLeft, Plus, Minus, Edit3, Palette, Upload, Download, Eye, Layers, Zap, CheckCircle, Settings, Sparkles, Save, Share2, Layout, Wand2 } from 'lucide-react'
import { useCartStore, useAuthStore } from '../store/useStore'
import { getProductById } from '../data/products'
import DesignEditor from '../components/DesignEditor'
import SmartCustomizer from '../components/SmartCustomizer'
import AdvancedProductCustomizer from '../components/AdvancedProductCustomizer'
import TemplateSelector from '../components/TemplateSelector'
import TemplateDesigner from '../components/NewTemplateDesigner'
import ModernProductEditor from '../components/ModernProductEditor'
import EnhancedProductEditor from '../components/EnhancedProductEditor'
import TestModernProductEditor from '../components/TestModernProductEditor'
import ErrorBoundary from '../components/ErrorBoundary'
import SmartBadge from '../components/SmartBadge'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { addItem } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('Standard')
  const [selectedMaterial, setSelectedMaterial] = useState('Premium Matte')
  const [selectedFinish, setSelectedFinish] = useState('Matte')
  const [showDesignEditor, setShowDesignEditor] = useState(false)
  const [showSmartCustomizer, setShowSmartCustomizer] = useState(false)
  const [showAdvancedCustomizer, setShowAdvancedCustomizer] = useState(false)
  const [showTemplateSelector, setShowTemplateSelector] = useState(false)
  const [showTemplateDesigner, setShowTemplateDesigner] = useState(false)
  const [showModernEditor, setShowModernEditor] = useState(false)
  const [selectedTemplateId, setSelectedTemplateId] = useState(null)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [customizationOptions, setCustomizationOptions] = useState({})
  const [customizations, setCustomizations] = useState({})
  const [savedDesigns, setSavedDesigns] = useState([])
  const [activeCustomizationTab, setActiveCustomizationTab] = useState('templates')

  // Get product data from database
  const product = getProductById(id)

  // Check for customize parameter in URL
  useEffect(() => {
    const shouldCustomize = searchParams.get('customize')
    if (shouldCustomize === 'true') {
      setShowModernEditor(true)
      // Remove the parameter from URL without causing a page reload
      const newSearchParams = new URLSearchParams(searchParams)
      newSearchParams.delete('customize')
      navigate(`/products/${id}${newSearchParams.toString() ? '?' + newSearchParams.toString() : ''}`, { replace: true })
    }
  }, [searchParams, id, navigate])
  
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

    // Calculate additional price based on customizations
    let additionalPrice = 0
    if (customizations.rushOrder) additionalPrice += 15
    if (customizations.cardFinish === 'foil') additionalPrice += 25
    if (customizations.cardThickness === '32pt') additionalPrice += 20
    if (customizations.pages > 50) additionalPrice += (customizations.pages - 50) * 0.5

    const cartItem = {
      id: safeProduct.id,
      name: safeProduct.name,
      price: safeProduct.price + additionalPrice,
      originalPrice: safeProduct.price,
      quantity,
      selectedOptions: {
        size: selectedSize,
        material: selectedMaterial,
        finish: selectedFinish
      },
      customizations: {
        ...customizations,
        hasLogo: !!customizations.logo,
        logoPosition: customizations.logoPosition,
        businessInfo: customizations.businessInfo,
        designPreferences: customizations.designPreferences
      },
      image: safeProduct.images[0],
      customizationSummary: generateCustomizationSummary(),
      timestamp: new Date().toISOString()
    }

    addItem(cartItem)
    toast.success(`Added to cart with ${Object.keys(customizations).length} customization(s)!`)
  }

  const generateCustomizationSummary = () => {
    const summary = []
    if (customizations.logo) summary.push('Custom logo')
    if (customizations.businessInfo?.businessName) summary.push('Business information')
    if (customizations.designPreferences) summary.push('Custom colors & fonts')
    if (customizations.pages) summary.push(`${customizations.pages} pages`)
    if (customizations.cardFinish) summary.push(`${customizations.cardFinish} finish`)
    return summary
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

            {/* Dynamic Pricing */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg text-gray-600">Base Price:</span>
                <span className="text-2xl font-bold text-gray-900">${safeProduct.price}</span>
              </div>
              
              {/* Customization pricing breakdown */}
              {Object.keys(customizations).length > 0 && (
                <div className="border-t pt-3 mt-3">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Customizations:</h4>
                  <div className="space-y-1">
                    {customizations.rushOrder && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Rush Order</span>
                        <span className="text-green-600">+$15.00</span>
                      </div>
                    )}
                    {customizations.cardFinish === 'foil' && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Foil Finish</span>
                        <span className="text-green-600">+$25.00</span>
                      </div>
                    )}
                    {customizations.cardThickness === '32pt' && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Ultra Thick (32pt)</span>
                        <span className="text-green-600">+$20.00</span>
                      </div>
                    )}
                    {customizations.pages > 50 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Extra Pages ({customizations.pages - 50})</span>
                        <span className="text-green-600">+${((customizations.pages - 50) * 0.5).toFixed(2)}</span>
                      </div>
                    )}
                    {customizations.logo && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Logo Integration</span>
                        <span className="text-blue-600">Included</span>
                      </div>
                    )}
                  </div>
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-900">Total Price:</span>
                      <span className="text-2xl font-bold text-blue-600">
                        ${(() => {
                          let total = parseFloat(safeProduct.price)
                          if (customizations.rushOrder) total += 15
                          if (customizations.cardFinish === 'foil') total += 25
                          if (customizations.cardThickness === '32pt') total += 20
                          if (customizations.pages > 50) total += (customizations.pages - 50) * 0.5
                          return total.toFixed(2)
                        })()}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              
              {safeProduct.originalPrice && safeProduct.originalPrice > safeProduct.price && (
                <div className="text-sm text-gray-500 mt-2">
                  <span className="line-through">${safeProduct.originalPrice}</span>
                  <span className="ml-2 text-green-600 font-medium">
                    Save ${(safeProduct.originalPrice - safeProduct.price).toFixed(2)}
                  </span>
                </div>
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

            {/* Advanced Customization Section */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Product Customization</h3>
                  <p className="text-sm text-gray-600">Make it uniquely yours with our advanced design tools</p>
                </div>
                <Sparkles className="w-6 h-6 text-blue-600" />
              </div>

              {/* Customization Tabs */}
              <div className="flex space-x-1 mb-6 bg-white p-1 rounded-lg">
                <button
                  onClick={() => setActiveCustomizationTab('templates')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeCustomizationTab === 'templates'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Templates
                </button>
                <button
                  onClick={() => setActiveCustomizationTab('quick')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeCustomizationTab === 'quick'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Quick Options
                </button>
                <button
                  onClick={() => setActiveCustomizationTab('advanced')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeCustomizationTab === 'advanced'
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Advanced Design
                </button>
              </div>

              {activeCustomizationTab === 'templates' && (
                <div className="space-y-4">
                  <div className="text-center">
                    <Layout className="w-12 h-12 text-blue-500 mx-auto mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Professional Templates</h4>
                    <p className="text-sm text-gray-600 mb-6">
                      Choose from professionally designed templates for {safeProduct.name}
                    </p>
                  </div>

                  {/* Template Actions */}
                  <div className="grid grid-cols-1 gap-3">
                    <button
                      onClick={() => setShowTemplateSelector(true)}
                      className="flex items-center justify-center p-4 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      <Layout className="w-6 h-6 mr-3" />
                      <div className="text-left">
                        <div className="font-medium">Browse Templates</div>
                        <div className="text-sm text-gray-600">Choose from 20+ professional designs</div>
                      </div>
                    </button>

                    {selectedTemplateId && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h5 className="font-medium text-green-800">Template Selected</h5>
                            <p className="text-sm text-green-600">Ready to customize your design</p>
                          </div>
                          <button
                            onClick={() => setShowModernEditor(true)}
                            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          >
                            <Edit3 className="w-4 h-4 mr-2" />
                            Open Editor
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Template Categories Quick Access */}
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                      <span className="text-2xl mb-2 block">💼</span>
                      <span className="text-xs font-medium text-gray-700">Business Cards</span>
                    </div>
                    <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                      <span className="text-2xl mb-2 block">📄</span>
                      <span className="text-xs font-medium text-gray-700">Billbooks</span>
                    </div>
                    <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                      <span className="text-2xl mb-2 block">💌</span>
                      <span className="text-xs font-medium text-gray-700">Invitations</span>
                    </div>
                    <div className="text-center p-3 bg-white border border-gray-200 rounded-lg">
                      <span className="text-2xl mb-2 block">👕</span>
                      <span className="text-xs font-medium text-gray-700">T-Shirts</span>
                    </div>
                  </div>
                </div>
              )}

              {activeCustomizationTab === 'quick' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                      <select
                        value={selectedSize}
                        onChange={(e) => setSelectedSize(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Small">Small</option>
                        <option value="Standard">Standard</option>
                        <option value="Large">Large</option>
                        <option value="Extra Large">Extra Large</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Material</label>
                      <select
                        value={selectedMaterial}
                        onChange={(e) => setSelectedMaterial(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Standard">Standard</option>
                        <option value="Premium Matte">Premium Matte</option>
                        <option value="Glossy">Glossy</option>
                        <option value="Recycled">Recycled</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Finish</label>
                      <select
                        value={selectedFinish}
                        onChange={(e) => setSelectedFinish(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Matte">Matte</option>
                        <option value="Glossy">Glossy</option>
                        <option value="Satin">Satin</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 border border-gray-300 rounded-lg min-w-[60px] text-center font-medium">
                          {quantity}
                        </span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeCustomizationTab === 'advanced' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 mb-4">
                    <button
                      onClick={() => setShowModernEditor(true)}
                      className="flex items-center justify-center p-4 border-2 border-dashed border-purple-300 rounded-lg text-purple-600 hover:bg-purple-50 transition-colors"
                    >
                      <Sparkles className="w-6 h-6 mr-2" />
                      <div className="text-left">
                        <div className="font-medium">Modern Design Editor</div>
                        <div className="text-sm text-gray-600">Professional design tools with templates</div>
                      </div>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setShowAdvancedCustomizer(true)}
                      className="flex items-center justify-center p-4 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      <Settings className="w-6 h-6 mr-2" />
                      <div className="text-left">
                        <div className="font-medium">Quick Customizer</div>
                        <div className="text-sm text-gray-600">Upload logo, set business details</div>
                      </div>
                    </button>
                    <button
                      onClick={() => setShowDesignEditor(true)}
                      className="flex items-center justify-center p-4 border-2 border-dashed border-green-300 rounded-lg text-green-600 hover:bg-green-50 transition-colors"
                    >
                      <Palette className="w-6 h-6 mr-2" />
                      <div className="text-left">
                        <div className="font-medium">Legacy Editor</div>
                        <div className="text-sm text-gray-600">Simple design tools</div>
                      </div>
                    </button>
                  </div>

                  {/* Saved Designs */}
                  {savedDesigns.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Saved Designs</h4>
                      <div className="grid grid-cols-3 gap-3">
                        {savedDesigns.map((design, index) => (
                          <div
                            key={index}
                            className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                            onClick={() => setCustomizations(design)}
                          >
                            <div className="text-xs font-medium text-gray-900">{design.name}</div>
                            <div className="text-xs text-gray-500">Saved {design.date}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Customization Summary */}
            {Object.keys(customizations).length > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-green-800">Customizations Applied</h4>
                    <p className="text-sm text-green-600">
                      {Object.keys(customizations).length} customization(s) active
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        const designName = `Design-${Date.now()}`
                        setSavedDesigns(prev => [...prev, { 
                          ...customizations, 
                          name: designName, 
                          date: new Date().toLocaleDateString() 
                        }])
                        toast.success('Design saved successfully!')
                      }}
                      className="flex items-center px-3 py-1 text-sm bg-green-100 text-green-700 rounded-md hover:bg-green-200"
                    >
                      <Save className="w-4 h-4 mr-1" />
                      Save
                    </button>
                    <button
                      onClick={() => {
                        navigator.share?.({
                          title: `Custom ${safeProduct.name}`,
                          text: `Check out my custom design for ${safeProduct.name}`,
                          url: window.location.href
                        }) || toast.info('Sharing feature not supported on this device')
                      }}
                      className="flex items-center px-3 py-1 text-sm bg-green-100 text-green-700 rounded-md hover:bg-green-200"
                    >
                      <Share2 className="w-4 h-4 mr-1" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Customize Product Button */}
            <div className="mb-6">
              <button
                onClick={() => setShowModernEditor(true)}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-6 h-6 mr-3" />
                Customize This Product
                <span className="ml-2 text-sm bg-white bg-opacity-20 px-2 py-1 rounded">New</span>
              </button>
              <p className="text-center text-sm text-gray-600 mt-2">
                Design your perfect product with our professional editor
              </p>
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

      {/* Advanced Product Customizer Modal */}
      {showAdvancedCustomizer && (
        <AdvancedProductCustomizer
          product={safeProduct}
          customizations={customizations}
          onCustomizationChange={(newCustomizations) => {
            setCustomizations(prev => ({ ...prev, ...newCustomizations }))
          }}
          onClose={() => setShowAdvancedCustomizer(false)}
        />
      )}

      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <TemplateSelector
          product={safeProduct}
          selectedTemplateId={selectedTemplateId}
          onSelectTemplate={(templateId, templateData) => {
            setSelectedTemplateId(templateId);
            setSelectedTemplate(templateData);
            setCustomizationOptions(templateData.defaultFields || {});
            setShowTemplateSelector(false);
            setShowTemplateDesigner(true); // Open the template designer after selecting a template
          }}
          onClose={() => setShowTemplateSelector(false)}
        />
      )}

      {/* Template Designer Modal */}
      {showTemplateDesigner && selectedTemplate && (
        <TemplateDesigner
          template={selectedTemplate}
          product={safeProduct}
          customizationData={customizationOptions}
          onSave={(data) => {
            setCustomizationOptions({ ...customizationOptions, ...data });
            setShowTemplateDesigner(false);
          }}
          onClose={() => setShowTemplateDesigner(false)}
        />
      )}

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

      {/* Enhanced Product Editor Modal */}
      {showModernEditor && (
        <ErrorBoundary>
          <EnhancedProductEditor
            isOpen={showModernEditor}
            onClose={() => setShowModernEditor(false)}
            product={safeProduct}
            selectedTemplate={selectedTemplate}
          />
        </ErrorBoundary>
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