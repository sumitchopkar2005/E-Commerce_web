import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Grid3X3, FileText, Gift, Palette, Image, Shirt, Star, Building, Heart, Package, Zap, ChevronLeft, ChevronRight } from 'lucide-react'

const CategoriesNav = () => {
  const [openDropdown, setOpenDropdown] = useState(null)
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    const scrollAmount = 200
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const categories = [
    {
      id: 'all',
      name: 'All Categories',
      icon: Grid3X3,
      link: '/products',
      subcategories: []
    },
    {
      id: 'trending',
      name: '🔥 Trending',
      icon: Star,
      featured: true,
      subcategories: [
        { name: '⚡ Smart Billbooks', link: '/products?category=bill-books', smart: true, description: 'Auto-generated with your business info' },
        { name: '✨ Premium Business Cards', link: '/products?category=business-cards', smart: true, description: 'AI-designed professional cards' },
        { name: '📋 Custom Letterheads', link: '/products?category=letterheads', description: 'Professional branded letterheads' },
        { name: '📄 Marketing Brochures', link: '/products?category=brochures', smart: true, description: 'Smart marketing materials' },
        { name: '🎯 Eye-catching Posters', link: '/products?category=posters', description: 'High-impact visual displays' },
        { name: '👕 Custom T-Shirts', link: '/products?category=custom-t-shirts', description: 'Personalized apparel' }
      ]
    },
    {
      id: 'business',
      name: 'Business Forms',
      icon: Building,
      subcategories: [
        { name: 'Smart Billbooks', link: '/products?category=bill-books', smart: true, description: 'Auto-generated invoice books' },
        { name: 'Invoice Books', link: '/products?category=invoice-books', smart: true, description: 'Professional invoicing solutions' },
        { name: 'Receipt Books', link: '/products?category=receipt-books', description: 'Carbon copy receipt books' },
        { name: 'Purchase Order Books', link: '/products?category=purchase-orders', description: 'Procurement documentation' },
        { name: 'Delivery Challan Books', link: '/products?category=delivery-challans', description: 'Goods delivery documentation' },
        { name: 'Quotation Books', link: '/products?category=quotation-books', description: 'Professional quote formats' }
      ]
    },
    {
      id: 'cards',
      name: 'Cards & Stationery',
      icon: FileText,
      subcategories: [
        { name: 'Premium Business Cards', link: '/products?category=business-cards', smart: true, description: 'AI-designed professional cards' },
        { name: 'Visiting Cards', link: '/products?category=visiting-cards', smart: true, description: 'Personal networking cards' },
        { name: 'Letterheads', link: '/products?category=letterheads', smart: true, description: 'Branded correspondence' },
        { name: 'Envelopes', link: '/products?category=envelopes', description: 'Custom printed envelopes' },
        { name: 'Notepads', link: '/products?category=notepads', description: 'Branded writing pads' },
        { name: 'Appointment Cards', link: '/products?category=appointment-cards', description: 'Professional scheduling cards' }
      ]
    },
    {
      id: 'marketing',
      name: 'Marketing Materials',
      icon: Palette,
      subcategories: [
        { name: 'Brochures', link: '/products?category=brochures', smart: true, description: 'Smart marketing brochures' },
        { name: 'Flyers', link: '/products?category=flyers', description: 'Promotional flyers' },
        { name: 'Pamphlets', link: '/products?category=pamphlets', description: 'Information pamphlets' },
        { name: 'Posters', link: '/products?category=posters', description: 'Eye-catching displays' },
        { name: 'Banners', link: '/products?category=banners', description: 'Large format banners' },
        { name: 'Vinyl Banners', link: '/products?category=vinyl-banners', description: 'Durable outdoor banners' }
      ]
    },
    {
      id: 'personal',
      name: 'Personal & Events',
      icon: Heart,
      subcategories: [
        { name: 'Wedding Invitations', link: '/products?category=wedding-cards', description: 'Beautiful wedding invitations' },
        { name: 'Birthday Invitations', link: '/products?category=birthday-invitations', description: 'Fun birthday invitations' },
        { name: 'Greeting Cards', link: '/products?category=greeting-cards', description: 'Custom greeting cards' },
        { name: 'Photo Prints', link: '/products?category=photo-prints', description: 'High-quality photo printing' },
        { name: 'Canvas Prints', link: '/products?category=canvas-prints', description: 'Premium canvas photo prints' },
        { name: 'Photo Books', link: '/products?category=photo-books', description: 'Custom photo books' }
      ]
    },
    {
      id: 'promotional',
      name: 'Promotional Items',
      icon: Gift,
      subcategories: [
        { name: 'Custom T-Shirts', link: '/products?category=custom-t-shirts', description: 'Personalized apparel' },
        { name: 'Branded Mugs', link: '/products?category=custom-mugs', description: 'Custom promotional mugs' },
        { name: 'Custom Stickers', link: '/products?category=custom-stickers', description: 'Brand stickers & labels' },
        { name: 'Keychains', link: '/products?category=keychains', description: 'Custom promotional keychains' },
        { name: 'Badges', link: '/products?category=badges', description: 'Custom badges and pins' },
        { name: 'Promotional Pens', link: '/products?category=promotional-pens', description: 'Branded writing instruments' }
      ]
    },
    {
      id: 'large-format',
      name: 'Large Format',
      icon: Image,
      subcategories: [
        { name: 'Vinyl Banners', link: '/products?category=vinyl-banners', description: 'Durable outdoor banners' },
        { name: 'Flex Banners', link: '/products?category=flex-banners', description: 'Flexible banner displays' },
        { name: 'Standees', link: '/products?category=standees', description: 'Portable displays' },
        { name: 'Hoardings', link: '/products?category=hoardings', description: 'Large advertising displays' },
        { name: 'Shop Signs', link: '/products?category=shop-signs', description: 'Business signage' },
        { name: 'Window Graphics', link: '/products?category=window-graphics', description: 'Window advertising' }
      ]
    }
  ]

  const toggleDropdown = (categoryId) => {
    setOpenDropdown(openDropdown === categoryId ? null : categoryId)
  }

  const closeDropdowns = () => {
    setOpenDropdown(null)
  }

  return (
    <div className="bg-gray-50 border-t border-gray-200 sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center">
          {/* Left Scroll Button */}
          <button
            onClick={() => scroll('left')}
            className="hidden md:flex absolute left-0 z-10 items-center justify-center w-8 h-8 bg-white border border-gray-200 rounded-full shadow-sm hover:shadow-md transition-all duration-200 group"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
          </button>
          
          {/* Categories Container */}
          <div
            ref={scrollRef}
            className="flex items-center overflow-x-auto scrollbar-hide mx-8 md:mx-10"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          >
            <div className="flex space-x-1 py-3 min-w-max">
              {categories.map((category) => {
                const IconComponent = category.icon
                const hasDropdown = category.subcategories && category.subcategories.length > 0

                return (
                  <div key={category.id} className="relative">
                    {hasDropdown ? (
                      <>
                        <button
                          onClick={() => toggleDropdown(category.id)}
                          onMouseEnter={() => setOpenDropdown(category.id)}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${
                            category.id === 'trending'
                              ? openDropdown === category.id
                                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                                : 'bg-gradient-to-r from-orange-100 to-pink-100 text-orange-700 hover:from-orange-200 hover:to-pink-200 shadow-sm'
                              : openDropdown === category.id
                              ? 'bg-blue-500 text-white shadow-lg'
                              : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow-sm'
                          }`}
                        >
                          <IconComponent className="h-4 w-4" />
                          <span className="text-sm font-medium">{category.name}</span>
                          <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${openDropdown === category.id ? 'rotate-180' : ''}`} />
                        </button>

                        {/* Enhanced Dropdown */}
                        {openDropdown === category.id && (
                          <div 
                            className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl z-50"
                            onMouseLeave={() => setOpenDropdown(null)}
                          >
                            <div className="p-4">
                              <div className="flex items-center mb-4">
                                <IconComponent className="h-6 w-6 text-blue-600 mr-3" />
                                <h3 className="text-lg font-bold text-gray-900">
                                  {category.name}
                                </h3>
                              </div>
                              <div className="grid grid-cols-1 gap-1">
                                {category.subcategories.map((subcategory, index) => (
                                  <Link
                                    key={`${category.id}-${index}`}
                                    to={subcategory.link}
                                    onClick={closeDropdowns}
                                    className="group block px-3 py-3 rounded-md text-sm hover:bg-blue-50 transition-colors duration-150"
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center">
                                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 opacity-60 group-hover:opacity-100 transition-opacity"></span>
                                        <div>
                                          <div className="flex items-center gap-2">
                                            <span className="text-gray-700 group-hover:text-blue-600 font-medium">
                                              {subcategory.name}
                                            </span>
                                            {subcategory.smart && (
                                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                <Zap className="w-3 h-3 mr-1" />
                                                Smart
                                              </span>
                                            )}
                                          </div>
                                          {subcategory.description && (
                                            <p className="text-xs text-gray-500 mt-1 group-hover:text-gray-600">
                                              {subcategory.description}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                            
                            {/* View All Link */}
                            <div className="border-t border-gray-100 p-3">
                              <Link
                                to={`/products?category=${category.id}`}
                                onClick={closeDropdowns}
                                className="flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors duration-150 w-full"
                              >
                                View All {category.name}
                                <ChevronDown className="ml-2 h-4 w-4 rotate-[-90deg]" />
                              </Link>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={category.link}
                        onClick={closeDropdowns}
                        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow-sm transition-all duration-200 whitespace-nowrap"
                      >
                        <IconComponent className="h-4 w-4" />
                        <span className="text-sm font-medium">{category.name}</span>
                      </Link>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
          
          {/* Right Scroll Button */}
          <button
            onClick={() => scroll('right')}
            className="hidden md:flex absolute right-0 z-10 items-center justify-center w-8 h-8 bg-white border border-gray-200 rounded-full shadow-sm hover:shadow-md transition-all duration-200 group"
          >
            <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
          </button>
        </div>
      </div>

      {/* Overlay to close dropdowns */}
      {openDropdown && (
        <div
          className="fixed inset-0 z-30"
          onClick={closeDropdowns}
        />
      )}

      {/* Mobile Menu */}
      <div className="md:hidden bg-white border-t border-gray-200">
        <div className="px-4 py-2">
          <select 
            onChange={(e) => {
              if (e.target.value) {
                window.location.href = e.target.value
              }
            }}
            defaultValue=""
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">📱 Select Category</option>
            {categories.map((category) => (
              <optgroup key={category.id} label={category.name}>
                {category.subcategories && category.subcategories.length > 0 ? (
                  <>
                    <option value={`/products?category=${category.id}`}>
                      🔍 View All {category.name}
                    </option>
                    {category.subcategories.map((sub, index) => (
                      <option key={`${category.id}-${index}`} value={sub.link}>
                        {sub.name}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value={category.link}>{category.name}</option>
                )}
              </optgroup>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default CategoriesNav