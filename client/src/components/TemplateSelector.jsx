import React, { useState } from 'react'
import { X, Search, Filter, Crown, Palette, Eye, ChevronRight } from 'lucide-react'
import { getAllCategories, getTemplatesByCategory } from '../data/templates'
import toast from 'react-hot-toast'

const TemplateSelector = ({ product, onSelectTemplate, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [showPremiumOnly, setShowPremiumOnly] = useState(false)
  const [previewTemplate, setPreviewTemplate] = useState(null)

  const categories = getAllCategories()
  
  // Determine product category for auto-selection
  const getProductCategory = () => {
    const productCat = product.category.toLowerCase()
    if (productCat.includes('business') || productCat.includes('cards')) return 'business-cards'
    if (productCat.includes('billbook') || productCat.includes('invoice')) return 'billbooks'
    if (productCat.includes('invitation')) return 'invitations'
    if (productCat.includes('greeting')) return 'greeting-cards'
    if (productCat.includes('shirt') || productCat.includes('apparel')) return 't-shirts'
    if (productCat.includes('mug') || productCat.includes('drinkware')) return 'mugs'
    return categories[0]?.id || null
  }

  useState(() => {
    setSelectedCategory(getProductCategory())
  }, [])

  const filteredTemplates = selectedCategory ? 
    getTemplatesByCategory(selectedCategory).filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesPremium = showPremiumOnly ? template.premium : true
      return matchesSearch && matchesPremium
    }) : []

  const handleTemplateSelect = (template) => {
    // Pass complete template data with ID for designer
    onSelectTemplate(template.id, template)
    toast.success(`Template "${template.name}" selected!`)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-7xl w-full max-h-[90vh] overflow-hidden flex">
        {/* Sidebar - Categories */}
        <div className="w-80 bg-gray-50 border-r flex flex-col">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Select Template</h2>
            <p className="text-sm text-gray-600">Choose a template for {product.name}</p>
          </div>

          {/* Search and Filters */}
          <div className="p-4 border-b space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={showPremiumOnly}
                onChange={(e) => setShowPremiumOnly(e.target.checked)}
                className="mr-2"
              />
              <Crown className="w-4 h-4 text-yellow-500 mr-1" />
              <span className="text-sm text-gray-700">Premium only</span>
            </label>
          </div>

          {/* Categories */}
          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="text-lg mr-3">{category.icon}</span>
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content - Templates */}
        <div className="flex-1 flex flex-col">
          <div className="p-6 border-b flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {categories.find(c => c.id === selectedCategory)?.name || 'Templates'}
              </h3>
              <p className="text-sm text-gray-600">
                {filteredTemplates.length} template(s) available
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Templates Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            {selectedCategory ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow group"
                  >
                    {/* Template Preview */}
                    <div className="relative">
                      <img
                        src={template.preview}
                        alt={template.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-x-2">
                          <button
                            onClick={() => setPreviewTemplate(template)}
                            className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      {template.premium && (
                        <div className="absolute top-3 right-3">
                          <div className="bg-yellow-500 text-white px-2 py-1 rounded-full flex items-center">
                            <Crown className="w-3 h-3 mr-1" />
                            <span className="text-xs font-medium">Premium</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Template Info */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{template.name}</h4>
                        <span className="text-xs text-gray-500 capitalize">{template.style}</span>
                      </div>
                      
                      {/* Color Palette */}
                      <div className="flex items-center mb-3">
                        <span className="text-xs text-gray-600 mr-2">Colors:</span>
                        <div className="flex space-x-1">
                          {template.colors.map((color, index) => (
                            <div
                              key={index}
                              className="w-4 h-4 rounded-full border border-gray-300"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mb-4">
                        <span className="text-xs text-gray-600">Features: </span>
                        <span className="text-xs text-gray-900">
                          {template.features?.slice(0, 2).join(', ') || 'Standard layout'}
                        </span>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => handleTemplateSelect(template)}
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        Use This Template
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Palette className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Category</h3>
                <p className="text-gray-600">Choose a category from the sidebar to view available templates</p>
              </div>
            )}

            {selectedCategory && filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <Filter className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Templates Found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Template Preview Modal */}
      {previewTemplate && (
        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-10">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="text-lg font-semibold">{previewTemplate.name} Preview</h3>
              <button
                onClick={() => setPreviewTemplate(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <img
                src={previewTemplate.preview}
                alt={previewTemplate.name}
                className="w-full h-96 object-contain bg-gray-50 rounded-lg"
              />
              <div className="mt-4 flex justify-between">
                <button
                  onClick={() => setPreviewTemplate(null)}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Close Preview
                </button>
                <button
                  onClick={() => {
                    handleTemplateSelect(previewTemplate)
                    setPreviewTemplate(null)
                  }}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Use This Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TemplateSelector