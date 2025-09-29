import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Lock, Eye, Edit3, Save, Download, Palette, Layers } from 'lucide-react'
import { useCartStore, useAuthStore } from '../store/useStore'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

const Cart = () => {
  const navigate = useNavigate()
  const { items, total, itemCount, updateQuantity, removeItem, clearCart } = useCartStore()
  const { isAuthenticated } = useAuthStore()
  const [showDesignPreview, setShowDesignPreview] = useState(null)
  const [savedDesigns, setSavedDesigns] = useState([])

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please sign in to access your cart')
      navigate('/auth')
    }
  }, [isAuthenticated, navigate])

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return
    updateQuantity(productId, newQuantity)
  }

  const handleRemoveItem = (productId, productName) => {
    removeItem(productId)
    toast.success(`${productName} removed from cart`)
  }

  const handleClearCart = () => {
    clearCart()
    toast.success('Cart cleared')
  }

  const subtotal = total
  const shipping = subtotal > 50 ? 0 : 9.99
  const tax = subtotal * 0.08 // 8% tax
  const totalAmount = subtotal + shipping + tax

  // Show loading or redirect message while checking authentication
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Authentication Required</h2>
          <p className="text-gray-600 mb-4">Please sign in to access your cart</p>
          <Link
            to="/auth"
            className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Sign In
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Continue Shopping
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Shopping Cart ({itemCount} items)
        </h1>
        <button
          onClick={handleClearCart}
          className="text-red-600 hover:text-red-800 font-medium"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start space-x-4">
                {/* Product Image with Design Preview */}
                <div className="flex-shrink-0 relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                  {item.hasCustomDesign && (
                    <div className="absolute -top-2 -right-2 bg-purple-600 text-white rounded-full p-1">
                      <Palette className="w-4 h-4" />
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        <Link 
                          to={`/products/${item.id}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {item.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-gray-500 capitalize mb-2">
                        {item.category?.replace('-', ' ')}
                      </p>

                      {/* Customization Details */}
                      {(item.customization || item.hasCustomDesign) && (
                        <div className="bg-gray-50 rounded-lg p-3 mb-3">
                          <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                            <Edit3 className="w-4 h-4 mr-1" />
                            Customization Details
                          </h4>
                          
                          {/* Template Information */}
                          {item.customization?.templateName && (
                            <div className="mb-2 p-2 bg-blue-50 rounded border border-blue-200">
                              <div className="text-sm font-medium text-blue-800">
                                Template: {item.customization.templateName}
                              </div>
                              {item.customization.content && Object.keys(item.customization.content).length > 0 && (
                                <div className="mt-2 space-y-1">
                                  {Object.entries(item.customization.content).slice(0, 3).map(([key, value]) => (
                                    value && (
                                      <div key={key} className="text-xs text-blue-700">
                                        <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').toLowerCase()}:</span> {value.toString().substring(0, 30)}{value.toString().length > 30 ? '...' : ''}
                                      </div>
                                    )
                                  ))}
                                  {Object.keys(item.customization.content).length > 3 && (
                                    <div className="text-xs text-blue-600 italic">
                                      +{Object.keys(item.customization.content).length - 3} more fields
                                    </div>
                                  )}
                                </div>
                              )}
                              {item.customization.logo && (
                                <div className="text-xs text-blue-700 mt-1">
                                  <span className="font-medium">Logo:</span> Custom logo uploaded
                                </div>
                              )}
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                            {item.customization?.size && (
                              <div>
                                <span className="font-medium">Size:</span> {item.customization.size}
                              </div>
                            )}
                            {item.customization?.material && (
                              <div>
                                <span className="font-medium">Material:</span> {item.customization.material}
                              </div>
                            )}
                            {item.customization?.finish && (
                              <div>
                                <span className="font-medium">Finish:</span> {item.customization.finish}
                              </div>
                            )}
                            {item.customization?.color && (
                              <div className="flex items-center">
                                <span className="font-medium mr-1">Color:</span>
                                <div 
                                  className="w-4 h-4 rounded-full border border-gray-300"
                                  style={{ backgroundColor: item.customization.color }}
                                ></div>
                              </div>
                            )}
                          </div>
                          
                          {item.hasCustomDesign && (
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                              <div className="flex items-center text-xs text-purple-600">
                                <Layers className="w-3 h-3 mr-1" />
                                Custom Design Applied
                              </div>
                              <div className="flex space-x-1">
                                <button
                                  onClick={() => setShowDesignPreview(item.id)}
                                  className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs hover:bg-blue-200 transition-colors flex items-center"
                                >
                                  <Eye className="w-3 h-3 mr-1" />
                                  Preview
                                </button>
                                <Link
                                  to={`/products/${item.id}?edit-design=true`}
                                  className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs hover:bg-purple-200 transition-colors flex items-center"
                                >
                                  <Edit3 className="w-3 h-3 mr-1" />
                                  Edit
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Bulk Order Badge */}
                      {item.quantity >= 50 && (
                        <div className="inline-flex items-center bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium mb-2">
                          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Bulk Order Discount Applied
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-700">Qty:</span>
                          <div className="flex items-center border rounded-lg">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="px-4 py-2 font-semibold min-w-[3rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="p-2 hover:bg-gray-100"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          
                          {/* Bulk Order Info */}
                          {item.quantity >= 10 && item.quantity < 50 && (
                            <div className="text-xs text-blue-600 ml-2">
                              Order {50 - item.quantity} more for bulk discount!
                            </div>
                          )}
                        </div>

                        {/* Quick Actions */}
                        <div className="flex items-center space-x-2">
                          {item.hasCustomDesign && (
                            <button
                              onClick={() => {
                                // Save design functionality
                                setSavedDesigns([...savedDesigns, {
                                  id: Date.now(),
                                  productId: item.id,
                                  name: `${item.name} Design`,
                                  thumbnail: item.designPreview || item.image
                                }]);
                                toast.success('Design saved to your library!');
                              }}
                              className="text-green-600 hover:text-green-800 p-1 rounded hover:bg-green-50 transition-colors"
                              title="Save Design"
                            >
                              <Save className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleRemoveItem(item.id, item.name)}
                            className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50 transition-colors"
                            title="Remove from cart"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Price Section */}
                    <div className="text-right ml-4">
                      <div className="text-lg font-bold text-blue-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-500">
                        ${item.price} each
                      </div>
                      
                      {/* Customization Price Modifiers */}
                      {item.customization && (
                        <div className="text-xs text-gray-400 mt-1">
                          {Object.entries(item.customization).map(([key, value]) => {
                            if (key.includes('PriceModifier') && value !== 0) {
                              return (
                                <div key={key} className={value > 0 ? 'text-orange-600' : 'text-green-600'}>
                                  {value > 0 ? '+' : ''}${value} ({key.replace('PriceModifier', '')})
                                </div>
                              );
                            }
                            return null;
                          })}
                        </div>
                      )}

                      {/* Bulk Discount Info */}
                      {item.quantity >= 50 && (
                        <div className="text-xs text-green-600 mt-1">
                          20% bulk discount applied
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal ({itemCount} items)</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              
              {/* Customization Fees */}
              {items.some(item => item.customization) && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Customization fees</span>
                  <span className="font-semibold text-orange-600">
                    +${items.reduce((total, item) => {
                      if (!item.customization) return total;
                      return total + Object.values(item.customization)
                        .filter(val => typeof val === 'number' && val > 0)
                        .reduce((sum, val) => sum + val, 0) * item.quantity;
                    }, 0).toFixed(2)}
                  </span>
                </div>
              )}

              {/* Bulk Discounts */}
              {items.some(item => item.quantity >= 50) && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Bulk order discount</span>
                  <span className="font-semibold text-green-600">
                    -${items.reduce((total, item) => {
                      if (item.quantity >= 50) {
                        return total + (item.price * item.quantity * 0.2); // 20% discount
                      }
                      return total;
                    }, 0).toFixed(2)}
                  </span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">
                  {shipping === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
              
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-blue-600">${totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Special Offers */}
            <div className="mt-4 space-y-2">
              {/* Free Shipping Notice */}
              {subtotal < 50 && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    Add <span className="font-semibold">${(50 - subtotal).toFixed(2)}</span> more for free shipping!
                  </p>
                </div>
              )}

              {/* Bulk Order Incentive */}
              {items.some(item => item.quantity >= 10 && item.quantity < 50) && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700">
                    📊 Order 50+ of any item to get 20% bulk discount!
                  </p>
                </div>
              )}

              {/* Custom Design Promotion */}
              {items.some(item => !item.hasCustomDesign) && (
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-sm text-purple-700">
                    🎨 Add custom designs to make your products unique!
                  </p>
                </div>
              )}
            </div>

            {/* Promo Code */}
            <div className="mt-4">
              <div className="flex">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-r-lg text-sm hover:bg-gray-300 transition-colors">
                  Apply
                </button>
              </div>
            </div>

            {/* Checkout Button */}
            <div className="mt-6 space-y-3">
              <Link
                to="/checkout"
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                Proceed to Checkout
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              
              <Link
                to="/products"
                className="w-full bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-center block"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-4 space-y-2">
              <div className="text-center">
                <p className="text-xs text-gray-500 flex items-center justify-center">
                  <Lock className="w-3 h-3 mr-1" />
                  Secure checkout with SSL encryption
                </p>
              </div>
              <div className="flex justify-center space-x-4 text-xs text-gray-500">
                <span>🚚 Fast shipping</span>
                <span>↩️ Easy returns</span>
                <span>⭐ 4.8/5 rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recently Viewed or Recommendations */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              id: 5,
              name: "Corporate Letterhead",
              price: 34.99,
              image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=200&fit=crop",
            },
            {
              id: 6,
              name: "Event Posters",
              price: 24.99,
              image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=300&h=200&fit=crop",
            },
            {
              id: 7,
              name: "Flyers Pack",
              price: 19.99,
              image: "https://images.unsplash.com/photo-1572635196243-4dd75fbdbd7f?w=300&h=200&fit=crop",
            },
            {
              id: 8,
              name: "Menu Cards",
              price: 39.99,
              image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=300&h=200&fit=crop",
            }
          ].map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="card group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-600">
                    ${product.price}
                  </span>
                  <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                    <ShoppingBag className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Saved Designs Section */}
      {savedDesigns.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Save className="w-6 h-6 mr-2" />
            Your Saved Designs
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {savedDesigns.map((design) => (
              <div key={design.id} className="bg-white rounded-lg shadow p-3">
                <img
                  src={design.thumbnail}
                  alt={design.name}
                  className="w-full h-20 object-cover rounded mb-2"
                />
                <p className="text-xs font-medium text-gray-900 truncate">{design.name}</p>
                <div className="flex justify-between mt-2">
                  <button
                    onClick={() => setShowDesignPreview(design.id)}
                    className="text-blue-600 text-xs hover:text-blue-800"
                  >
                    <Eye className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.download = `${design.name}.png`;
                      link.href = design.thumbnail;
                      link.click();
                    }}
                    className="text-green-600 text-xs hover:text-green-800"
                  >
                    <Download className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Design Preview Modal */}
      {showDesignPreview && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Design Preview</h3>
              <button
                onClick={() => setShowDesignPreview(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              {/* Mock design preview - in real app, this would show the actual design */}
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <div className="bg-white rounded shadow-lg p-8 inline-block">
                  <h4 className="text-xl font-bold mb-2">Sample Business Card Design</h4>
                  <p className="text-sm text-gray-600">John Smith</p>
                  <p className="text-xs text-gray-500">Senior Designer</p>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500">john@smith.com</p>
                    <p className="text-xs text-gray-500">+1 555 1234 567</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-center space-x-4 mt-6">
                <Link
                  to={`/products/${showDesignPreview}?edit-design=true`}
                  className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit Design
                </Link>
                <button
                  onClick={() => {
                    // Mock download functionality
                    toast.success('Design exported successfully!');
                  }}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart