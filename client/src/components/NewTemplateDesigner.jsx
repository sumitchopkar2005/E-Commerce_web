import React, { useState, useEffect } from 'react'
import { X, Save, Undo, Redo, ZoomIn, ZoomOut, Upload, Download, Eye, Palette, Type, Image, Move, RotateCw, Trash2, Plus, Settings, ShoppingCart } from 'lucide-react'
import toast from 'react-hot-toast'
import { useCartStore } from '../store/useStore'

const TemplateDesigner = ({ template, product, onSave, onClose }) => {
  const addToCart = useCartStore(state => state.addToCart)
  
  // Debug logging
  console.log('TemplateDesigner props:', { template, product })
  
  // Designer state
  const [activeTab, setActiveTab] = useState('content')
  const [zoom, setZoom] = useState(100)
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [previewMode, setPreviewMode] = useState(false)
  
  // Handle missing template gracefully
  if (!template) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg p-6 max-w-md mx-auto text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Template Not Found</h3>
          <p className="text-gray-600 mb-4">Please select a template first to customize.</p>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    )
  }
  
  // Template content state
  const [templateData, setTemplateData] = useState({
    name: template?.name || '',
    content: template?.defaultFields || {},
    styling: template?.styling || template?.layout || {
      primaryColor: template?.colors?.[0] || '#3B82F6',
      secondaryColor: template?.colors?.[2] || '#1F2937',
      backgroundColor: template?.layout?.backgroundColor || '#FFFFFF',
      fontSize: 16,
      fontFamily: 'Inter'
    },
    logo: null,
    images: []
  })

  // Product-specific fields based on template category
  const getProductFields = () => {
    const category = template?.category?.toLowerCase() || 'general'
    
    switch (category) {
      case 'business-cards':
        return [
          { key: 'companyName', label: 'Company Name', type: 'text', required: true },
          { key: 'personName', label: 'Full Name', type: 'text', required: true },
          { key: 'designation', label: 'Designation', type: 'text', required: true },
          { key: 'phone', label: 'Phone Number', type: 'tel', required: true },
          { key: 'email', label: 'Email Address', type: 'email', required: true },
          { key: 'website', label: 'Website', type: 'url', required: false },
          { key: 'address', label: 'Address', type: 'textarea', required: false }
        ]
      
      case 'billbooks':
        return [
          { key: 'businessName', label: 'Business Name', type: 'text', required: true },
          { key: 'ownerName', label: 'Owner Name', type: 'text', required: true },
          { key: 'businessAddress', label: 'Business Address', type: 'textarea', required: true },
          { key: 'phone', label: 'Contact Number', type: 'tel', required: true },
          { key: 'email', label: 'Email', type: 'email', required: false },
          { key: 'gstNumber', label: 'GST Number', type: 'text', required: false },
          { key: 'tagline', label: 'Business Tagline', type: 'text', required: false }
        ]
      
      case 'invitations':
        return [
          { key: 'eventTitle', label: 'Event Title', type: 'text', required: true },
          { key: 'hostNames', label: 'Host Names', type: 'text', required: true },
          { key: 'eventDate', label: 'Event Date', type: 'date', required: true },
          { key: 'eventTime', label: 'Event Time', type: 'time', required: true },
          { key: 'venue', label: 'Venue', type: 'textarea', required: true },
          { key: 'rsvpDetails', label: 'RSVP Details', type: 'text', required: false },
          { key: 'specialMessage', label: 'Special Message', type: 'textarea', required: false }
        ]
      
      case 'greeting-cards':
        return [
          { key: 'mainMessage', label: 'Main Message', type: 'text', required: true },
          { key: 'fromName', label: 'From', type: 'text', required: true },
          { key: 'toName', label: 'To', type: 'text', required: true },
          { key: 'personalNote', label: 'Personal Note', type: 'textarea', required: false },
          { key: 'occasion', label: 'Occasion', type: 'text', required: false }
        ]
      
      case 't-shirts':
        return [
          { key: 'mainText', label: 'Main Text', type: 'text', required: true },
          { key: 'subText', label: 'Sub Text', type: 'text', required: false },
          { key: 'size', label: 'T-Shirt Size', type: 'select', options: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], required: true },
          { key: 'color', label: 'T-Shirt Color', type: 'select', options: ['White', 'Black', 'Navy', 'Red', 'Green', 'Gray'], required: true },
          { key: 'printPosition', label: 'Print Position', type: 'select', options: ['Front', 'Back', 'Both'], required: true }
        ]
      
      case 'mugs':
        return [
          { key: 'mainText', label: 'Main Text', type: 'text', required: true },
          { key: 'subText', label: 'Sub Text', type: 'text', required: false },
          { key: 'mugType', label: 'Mug Type', type: 'select', options: ['Standard', 'Large', 'Travel Mug'], required: true },
          { key: 'mugColor', label: 'Mug Color', type: 'select', options: ['White', 'Black', 'Blue', 'Red'], required: true },
          { key: 'dedication', label: 'Dedication', type: 'text', required: false }
        ]
      
      default:
        return [
          { key: 'title', label: 'Title', type: 'text', required: true },
          { key: 'description', label: 'Description', type: 'textarea', required: false }
        ]
    }
  }

  const productFields = getProductFields()

  // Initialize content with default values
  useEffect(() => {
    const defaultContent = {}
    productFields.forEach(field => {
      defaultContent[field.key] = templateData.content[field.key] || ''
    })
    
    setTemplateData(prev => ({
      ...prev,
      content: { ...prev.content, ...defaultContent }
    }))
  }, [template])

  // Save to history for undo/redo
  const saveToHistory = (newData) => {
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push({ ...templateData })
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
    setTemplateData(newData)
  }

  // Handle content changes
  const handleContentChange = (key, value) => {
    const newData = {
      ...templateData,
      content: { ...templateData.content, [key]: value }
    }
    saveToHistory(newData)
  }

  // Handle styling changes
  const handleStyleChange = (key, value) => {
    const newData = {
      ...templateData,
      styling: { ...templateData.styling, [key]: value }
    }
    saveToHistory(newData)
  }

  // Handle logo upload
  const handleLogoUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.size <= 10 * 1024 * 1024) { // 10MB limit
      const reader = new FileReader()
      reader.onload = (e) => {
        const newData = {
          ...templateData,
          logo: {
            file: file,
            url: e.target.result,
            name: file.name,
            size: file.size
          }
        }
        saveToHistory(newData)
        toast.success('Logo uploaded successfully!')
      }
      reader.readAsDataURL(file)
    } else {
      toast.error('Logo file size must be less than 10MB')
    }
  }

  // Undo/Redo functions
  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1)
      setTemplateData(history[historyIndex - 1])
    }
  }

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1)
      setTemplateData(history[historyIndex + 1])
    }
  }

  // Generate preview based on template and content
  const generatePreview = () => {
    const { content, styling, logo } = templateData
    
    return (
      <div 
        className="w-full h-full relative overflow-hidden rounded-lg shadow-lg"
        style={{ 
          backgroundColor: styling.backgroundColor,
          fontFamily: styling.fontFamily,
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'top left'
        }}
      >
        {/* Template-specific preview rendering */}
        {template?.category?.toLowerCase() === 'business-cards' && (
          <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-white to-gray-50">
            {logo && (
              <div className="flex justify-center mb-4">
                <img src={logo.url} alt="Logo" className="h-16 w-auto object-contain" />
              </div>
            )}
            <div className="text-center space-y-2">
              <h2 style={{ color: styling.primaryColor, fontSize: styling.fontSize + 4 }} className="font-bold">
                {content.companyName || 'Company Name'}
              </h2>
              <h3 style={{ color: styling.secondaryColor, fontSize: styling.fontSize + 2 }} className="font-semibold">
                {content.personName || 'Full Name'}
              </h3>
              <p style={{ color: styling.secondaryColor, fontSize: styling.fontSize - 2 }} className="opacity-80">
                {content.designation || 'Designation'}
              </p>
            </div>
            <div className="space-y-1 text-sm" style={{ color: styling.secondaryColor }}>
              <p>{content.phone || 'Phone Number'}</p>
              <p>{content.email || 'Email Address'}</p>
              {content.website && <p>{content.website}</p>}
              {content.address && <p className="text-xs opacity-70">{content.address}</p>}
            </div>
          </div>
        )}

        {template?.category?.toLowerCase() === 'billbooks' && (
          <div className="w-full h-full p-8 bg-white">
            <div className="border-b-2 pb-4 mb-6" style={{ borderColor: styling.primaryColor }}>
              {logo && (
                <img src={logo.url} alt="Logo" className="h-20 w-auto object-contain mb-4" />
              )}
              <h1 style={{ color: styling.primaryColor, fontSize: styling.fontSize + 8 }} className="font-bold mb-2">
                {content.businessName || 'Business Name'}
              </h1>
              <p style={{ color: styling.secondaryColor }} className="text-lg">
                {content.ownerName || 'Owner Name'}
              </p>
              {content.tagline && (
                <p style={{ color: styling.primaryColor }} className="italic text-sm mt-2">
                  {content.tagline}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 style={{ color: styling.primaryColor }} className="font-semibold mb-2">Contact Information</h3>
                <p className="text-sm mb-1">{content.phone || 'Phone Number'}</p>
                {content.email && <p className="text-sm mb-1">{content.email}</p>}
                {content.gstNumber && <p className="text-sm">GST: {content.gstNumber}</p>}
              </div>
              <div>
                <h3 style={{ color: styling.primaryColor }} className="font-semibold mb-2">Address</h3>
                <p className="text-sm">{content.businessAddress || 'Business Address'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Add more template-specific previews for other categories */}
        {!['business-cards', 'billbooks'].includes(template?.category?.toLowerCase()) && (
          <div className="w-full h-full p-6 flex flex-col justify-center items-center text-center">
            {logo && (
              <img src={logo.url} alt="Logo" className="h-24 w-auto object-contain mb-6" />
            )}
            <div className="space-y-4">
              {Object.entries(content).map(([key, value]) => {
                const field = productFields.find(f => f.key === key)
                if (!value || !field) return null
                
                return (
                  <div key={key}>
                    <h3 style={{ color: styling.primaryColor }} className="font-semibold text-lg mb-2">
                      {field.label}
                    </h3>
                    <p style={{ color: styling.secondaryColor, fontSize: styling.fontSize }}>
                      {value}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  // Handle save and add to cart
  const handleSaveAndOrder = () => {
    // Validate required fields
    const missingFields = productFields
      .filter(field => field.required && !templateData.content[field.key])
      .map(field => field.label)

    if (missingFields.length > 0) {
      toast.error(`Please fill in required fields: ${missingFields.join(', ')}`)
      return
    }

    // Calculate pricing (base product + template cost)
    const basePrice = product.price || 0
    const templatePrice = template.price || 49  // Default template price if not specified
    const totalPrice = basePrice + templatePrice

    // Create customized product for cart
    const customizedProduct = {
      ...product,
      id: `${product.id}_customized_${Date.now()}`,
      name: `${product.name} - ${template.name}`,
      price: totalPrice,
      customization: {
        templateId: template.id,
        templateName: template.name,
        content: templateData.content,
        styling: templateData.styling,
        logo: templateData.logo
      },
      isCustomized: true
    }

    // Add to cart
    addToCart(customizedProduct)
    
    // Save the customization
    onSave(templateData)
    
    toast.success(`${product.name} with ${template.name} template added to cart!`)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-7xl h-[90vh] flex overflow-hidden">
        {/* Left Panel - Content & Styling */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Customize Template</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-gray-600">Template: {template.name}</p>
            <p className="text-xs text-gray-500">Product: {product.name}</p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('content')}
              className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'content' 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Content
            </button>
            <button
              onClick={() => setActiveTab('design')}
              className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'design' 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Design
            </button>
            <button
              onClick={() => setActiveTab('logo')}
              className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'logo' 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Logo
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeTab === 'content' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">Content Fields</h3>
                {productFields.map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        value={templateData.content[field.key] || ''}
                        onChange={(e) => handleContentChange(field.key, e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows={3}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    ) : field.type === 'select' ? (
                      <select
                        value={templateData.content[field.key] || ''}
                        onChange={(e) => handleContentChange(field.key, e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select {field.label}</option>
                        {field.options?.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        value={templateData.content[field.key] || ''}
                        onChange={(e) => handleContentChange(field.key, e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'design' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">Design Settings</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                  <input
                    type="color"
                    value={templateData.styling.primaryColor}
                    onChange={(e) => handleStyleChange('primaryColor', e.target.value)}
                    className="w-full h-12 rounded-lg border border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
                  <input
                    type="color"
                    value={templateData.styling.secondaryColor}
                    onChange={(e) => handleStyleChange('secondaryColor', e.target.value)}
                    className="w-full h-12 rounded-lg border border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
                  <input
                    type="color"
                    value={templateData.styling.backgroundColor}
                    onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                    className="w-full h-12 rounded-lg border border-gray-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
                  <input
                    type="range"
                    min="12"
                    max="24"
                    value={templateData.styling.fontSize}
                    onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>Small</span>
                    <span>Medium</span>
                    <span>Large</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
                  <select
                    value={templateData.styling.fontFamily}
                    onChange={(e) => handleStyleChange('fontFamily', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Inter">Inter</option>
                    <option value="Roboto">Roboto</option>
                    <option value="Playfair Display">Playfair Display</option>
                    <option value="Montserrat">Montserrat</option>
                    <option value="Open Sans">Open Sans</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'logo' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">Logo Upload</h3>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  {templateData.logo ? (
                    <div className="space-y-4">
                      <img 
                        src={templateData.logo.url} 
                        alt="Uploaded logo" 
                        className="max-h-24 mx-auto object-contain"
                      />
                      <p className="text-sm text-gray-600">{templateData.logo.name}</p>
                      <button
                        onClick={() => handleStyleChange('logo', null)}
                        className="text-red-600 text-sm hover:text-red-700"
                      >
                        Remove Logo
                      </button>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">Upload your logo</p>
                      <p className="text-xs text-gray-500 mb-4">PNG, JPG up to 10MB</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                        id="logo-upload"
                      />
                      <label
                        htmlFor="logo-upload"
                        className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
                      >
                        Choose File
                      </label>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleUndo}
                disabled={historyIndex <= 0}
                className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Undo className="w-4 h-4" />
              </button>
              <button
                onClick={handleRedo}
                disabled={historyIndex >= history.length - 1}
                className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Redo className="w-4 h-4" />
              </button>
              <div className="w-px h-6 bg-gray-300 mx-2"></div>
              <button
                onClick={() => setZoom(Math.max(50, zoom - 10))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-sm text-gray-600 min-w-[60px] text-center">{zoom}%</span>
              <button
                onClick={() => setZoom(Math.min(200, zoom + 10))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className={`p-2 rounded-lg ${previewMode ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Preview Area */}
          <div className="flex-1 bg-gray-100 p-8 overflow-auto">
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg" style={{ aspectRatio: '1.6/1' }}>
              {generatePreview()}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-4 border-t border-gray-200 flex justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Base Price: ₹{product.price} + Template: ₹{template.price || 49}
              </span>
              <span className="text-lg font-bold text-green-600">
                Total: ₹{(product.price || 0) + (template.price || 49)}
              </span>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => onSave(templateData)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Save Draft
              </button>
              <button
                onClick={handleSaveAndOrder}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart & Order</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TemplateDesigner