import { useState } from 'react'
import { Upload, X, Eye, Download, Palette, Type, Image, FileText, Star, Zap } from 'lucide-react'
import toast from 'react-hot-toast'

const AdvancedProductCustomizer = ({ product, customizations, onCustomizationChange, onClose }) => {
  const [activeTab, setActiveTab] = useState('design')
  const [uploadedLogo, setUploadedLogo] = useState(null)
  const [logoPosition, setLogoPosition] = useState('top-center')
  const [businessInfo, setBusinessInfo] = useState({
    businessName: '',
    tagline: '',
    address: '',
    phone: '',
    email: '',
    website: ''
  })
  const [designPreferences, setDesignPreferences] = useState({
    primaryColor: '#2563eb',
    secondaryColor: '#64748b',
    fontFamily: 'Inter',
    fontSize: 'medium',
    layout: 'modern'
  })

  const handleLogoUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Logo file size should be less than 5MB')
        return
      }
      
      const reader = new FileReader()
      reader.onload = (e) => {
        const logoData = {
          file: file,
          preview: e.target.result,
          name: file.name
        }
        setUploadedLogo(logoData)
        onCustomizationChange({ logo: logoData, logoPosition })
        toast.success('Logo uploaded successfully!')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleBusinessInfoChange = (field, value) => {
    const updatedInfo = { ...businessInfo, [field]: value }
    setBusinessInfo(updatedInfo)
    onCustomizationChange({ businessInfo: updatedInfo })
  }

  const handleDesignChange = (field, value) => {
    const updatedDesign = { ...designPreferences, [field]: value }
    setDesignPreferences(updatedDesign)
    onCustomizationChange({ designPreferences: updatedDesign })
  }

  const getCategorySpecificFields = () => {
    const category = product.category.toLowerCase()
    
    if (category.includes('business-cards') || category.includes('business')) {
      return (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Business Card Details</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                placeholder="CEO, Manager, etc."
                onChange={(e) => onCustomizationChange({ jobTitle: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                placeholder="Sales, Marketing, etc."
                onChange={(e) => onCustomizationChange({ department: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Card Finish</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ cardFinish: e.target.value })}
              >
                <option value="matte">Matte Finish</option>
                <option value="glossy">Glossy Finish</option>
                <option value="spot-uv">Spot UV</option>
                <option value="foil">Foil Stamping</option>
                <option value="embossed">Embossed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Card Thickness</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ cardThickness: e.target.value })}
              >
                <option value="14pt">14pt Standard</option>
                <option value="16pt">16pt Premium</option>
                <option value="18pt">18pt Luxury</option>
                <option value="32pt">32pt Ultra Thick</option>
              </select>
            </div>
          </div>
        </div>
      )
    }

    if (category.includes('billbook') || category.includes('invoice') || category.includes('books')) {
      return (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Billbook Configuration</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Number of Pages</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ pages: parseInt(e.target.value) })}
              >
                <option value="25">25 Pages</option>
                <option value="50">50 Pages</option>
                <option value="100">100 Pages</option>
                <option value="200">200 Pages</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Page Size</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ pageSize: e.target.value })}
              >
                <option value="a4">A4 (210 × 297 mm)</option>
                <option value="a5">A5 (148 × 210 mm)</option>
                <option value="letter">Letter (8.5 × 11 inch)</option>
                <option value="custom">Custom Size</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Binding Type</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ binding: e.target.value })}
              >
                <option value="spiral">Spiral Binding</option>
                <option value="perfect">Perfect Binding</option>
                <option value="saddle">Saddle Stitch</option>
                <option value="wire-o">Wire-O Binding</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paper Quality</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ paperQuality: e.target.value })}
              >
                <option value="70gsm">70 GSM Standard</option>
                <option value="80gsm">80 GSM Premium</option>
                <option value="100gsm">100 GSM Luxury</option>
                <option value="120gsm">120 GSM Ultra Premium</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                placeholder="Enter GST Number"
                onChange={(e) => onCustomizationChange({ gstNumber: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Terms & Conditions</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                rows="3"
                placeholder="Enter your terms and conditions..."
                onChange={(e) => onCustomizationChange({ terms: e.target.value })}
              />
            </div>
          </div>
        </div>
      )
    }

    if (category.includes('brochure') || category.includes('flyer') || category.includes('marketing')) {
      return (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Marketing Material Settings</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fold Type</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ foldType: e.target.value })}
              >
                <option value="no-fold">No Fold</option>
                <option value="half-fold">Half Fold</option>
                <option value="tri-fold">Tri-fold</option>
                <option value="z-fold">Z-fold</option>
                <option value="gate-fold">Gate Fold</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Paper Weight</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ paperWeight: e.target.value })}
              >
                <option value="130gsm">130 GSM</option>
                <option value="170gsm">170 GSM</option>
                <option value="250gsm">250 GSM</option>
                <option value="300gsm">300 GSM</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Marketing Message</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                rows="3"
                placeholder="Enter your marketing message or call to action..."
                onChange={(e) => onCustomizationChange({ marketingMessage: e.target.value })}
              />
            </div>
          </div>
        </div>
      )
    }

    if (category.includes('letterhead') || category.includes('stationery')) {
      return (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Letterhead Configuration</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Header Style</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ headerStyle: e.target.value })}
              >
                <option value="minimal">Minimal</option>
                <option value="corporate">Corporate</option>
                <option value="creative">Creative</option>
                <option value="classic">Classic</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Watermark</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                onChange={(e) => onCustomizationChange({ watermark: e.target.value })}
              >
                <option value="none">No Watermark</option>
                <option value="logo">Logo Watermark</option>
                <option value="text">Text Watermark</option>
                <option value="pattern">Pattern Watermark</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Footer Information</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                rows="2"
                placeholder="Enter footer text, disclaimers, or additional info..."
                onChange={(e) => onCustomizationChange({ footerInfo: e.target.value })}
              />
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-900">General Product Settings</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Quality Level</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              onChange={(e) => onCustomizationChange({ quality: e.target.value })}
            >
              <option value="standard">Standard</option>
              <option value="premium">Premium</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rush Order</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              onChange={(e) => onCustomizationChange({ rushOrder: e.target.value === 'true' })}
            >
              <option value="false">Standard Delivery</option>
              <option value="true">Rush Order (+$15)</option>
            </select>
          </div>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'design', name: 'Design', icon: Palette },
    { id: 'business', name: 'Business Info', icon: FileText },
    { id: 'logo', name: 'Logo Upload', icon: Upload },
    { id: 'category', name: 'Product Details', icon: Star },
    { id: 'preview', name: 'Preview', icon: Eye }
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-50 border-r">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">Advanced Customizer</h2>
            <p className="text-sm text-gray-600">{product.name}</p>
          </div>
          <nav className="p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {tab.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <div className="p-6 border-b flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">
              {tabs.find(tab => tab.id === activeTab)?.name}
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'design' && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Design Preferences</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={designPreferences.primaryColor}
                          onChange={(e) => handleDesignChange('primaryColor', e.target.value)}
                          className="w-12 h-12 rounded border border-gray-300"
                        />
                        <input
                          type="text"
                          value={designPreferences.primaryColor}
                          onChange={(e) => handleDesignChange('primaryColor', e.target.value)}
                          className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={designPreferences.secondaryColor}
                          onChange={(e) => handleDesignChange('secondaryColor', e.target.value)}
                          className="w-12 h-12 rounded border border-gray-300"
                        />
                        <input
                          type="text"
                          value={designPreferences.secondaryColor}
                          onChange={(e) => handleDesignChange('secondaryColor', e.target.value)}
                          className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
                      <select
                        value={designPreferences.fontFamily}
                        onChange={(e) => handleDesignChange('fontFamily', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      >
                        <option value="Inter">Inter (Modern)</option>
                        <option value="Roboto">Roboto (Clean)</option>
                        <option value="Playfair Display">Playfair Display (Elegant)</option>
                        <option value="Montserrat">Montserrat (Professional)</option>
                        <option value="Lato">Lato (Friendly)</option>
                        <option value="Open Sans">Open Sans (Readable)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Layout Style</label>
                      <select
                        value={designPreferences.layout}
                        onChange={(e) => handleDesignChange('layout', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                      >
                        <option value="modern">Modern</option>
                        <option value="classic">Classic</option>
                        <option value="minimal">Minimal</option>
                        <option value="creative">Creative</option>
                        <option value="corporate">Corporate</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'business' && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Business Information</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Business Name *</label>
                      <input
                        type="text"
                        value={businessInfo.businessName}
                        onChange={(e) => handleBusinessInfoChange('businessName', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your business name"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
                      <input
                        type="text"
                        value={businessInfo.tagline}
                        onChange={(e) => handleBusinessInfoChange('tagline', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        placeholder="Your business tagline or slogan"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <textarea
                        value={businessInfo.address}
                        onChange={(e) => handleBusinessInfoChange('address', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        rows="3"
                        placeholder="Full business address"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={businessInfo.phone}
                        onChange={(e) => handleBusinessInfoChange('phone', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={businessInfo.email}
                        onChange={(e) => handleBusinessInfoChange('email', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        placeholder="contact@yourbusiness.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                      <input
                        type="url"
                        value={businessInfo.website}
                        onChange={(e) => handleBusinessInfoChange('website', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        placeholder="www.yourbusiness.com"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'logo' && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Logo Upload & Positioning</h4>
                  
                  {/* Logo Upload */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-6">
                    {uploadedLogo ? (
                      <div className="space-y-4">
                        <img
                          src={uploadedLogo.preview}
                          alt="Uploaded logo"
                          className="max-h-32 mx-auto rounded-lg shadow-md"
                        />
                        <p className="text-sm text-gray-600">{uploadedLogo.name}</p>
                        <button
                          onClick={() => {
                            setUploadedLogo(null)
                            onCustomizationChange({ logo: null })
                          }}
                          className="text-red-600 hover:text-red-700 text-sm"
                        >
                          Remove Logo
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                        <div>
                          <p className="text-lg font-medium text-gray-900">Upload your logo</p>
                          <p className="text-sm text-gray-600">PNG, JPG, SVG up to 5MB</p>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoUpload}
                          className="hidden"
                          id="logo-upload"
                        />
                        <label
                          htmlFor="logo-upload"
                          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
                        >
                          <Upload className="w-5 h-5 mr-2" />
                          Choose File
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Logo Position */}
                  {uploadedLogo && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Logo Position</label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { value: 'top-left', label: 'Top Left' },
                          { value: 'top-center', label: 'Top Center' },
                          { value: 'top-right', label: 'Top Right' },
                          { value: 'center-left', label: 'Center Left' },
                          { value: 'center', label: 'Center' },
                          { value: 'center-right', label: 'Center Right' },
                          { value: 'bottom-left', label: 'Bottom Left' },
                          { value: 'bottom-center', label: 'Bottom Center' },
                          { value: 'bottom-right', label: 'Bottom Right' }
                        ].map((position) => (
                          <button
                            key={position.value}
                            onClick={() => {
                              setLogoPosition(position.value)
                              onCustomizationChange({ logoPosition: position.value })
                            }}
                            className={`p-3 text-sm rounded-lg border transition-colors ${
                              logoPosition === position.value
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {position.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'category' && (
              <div className="space-y-6">
                {getCategorySpecificFields()}
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Design Preview</h4>
                  <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
                    {/* Preview mockup based on product type and customizations */}
                    <div
                      className="w-full h-64 rounded-lg flex items-center justify-center text-center"
                      style={{
                        backgroundColor: designPreferences.primaryColor,
                        fontFamily: designPreferences.fontFamily
                      }}
                    >
                      {uploadedLogo && (
                        <img
                          src={uploadedLogo.preview}
                          alt="Logo preview"
                          className="max-h-16 mb-4"
                        />
                      )}
                      <div className="text-white">
                        <h3 className="text-lg font-bold">{businessInfo.businessName || 'Your Business'}</h3>
                        {businessInfo.tagline && (
                          <p className="text-sm opacity-90">{businessInfo.tagline}</p>
                        )}
                      </div>
                    </div>
                    <div className="mt-4 text-center text-sm text-gray-600">
                      <p>This is a preview of your customized {product.name}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="border-t p-6 flex justify-between">
            <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <div className="space-x-3">
              <button
                onClick={() => {
                  // Save as draft functionality
                  toast.success('Design saved as draft!')
                }}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                Save as Draft
              </button>
              <button
                onClick={() => {
                  // Apply customizations and close
                  toast.success('Customizations applied successfully!')
                  onClose()
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Apply Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdvancedProductCustomizer