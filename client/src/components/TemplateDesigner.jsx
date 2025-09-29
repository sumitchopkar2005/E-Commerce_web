import React, { useState, useRef } from 'react'
import { X, Save, Download, Eye, Upload, Type, Palette, Move, RotateCw, Trash2, Copy, Undo, Redo, ZoomIn, ZoomOut } from 'lucide-react'
import { getTemplateById, fieldConfigs } from '../data/templates'
import toast from 'react-hot-toast'

const TemplateDesigner = ({ templateId, product, customizations = {}, onSave, onClose }) => {
  const [selectedTemplate] = useState(getTemplateById(templateId))
  const [formData, setFormData] = useState(customizations.templateData || {})
  const [activeTab, setActiveTab] = useState('content')
  const [previewMode, setPreviewMode] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(100)
  const [undoStack, setUndoStack] = useState([])
  const [redoStack, setRedoStack] = useState([])
  const fileInputRef = useRef(null)

  if (!selectedTemplate) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg">
          <p>Template not found</p>
          <button onClick={onClose} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Close</button>
        </div>
      </div>
    )
  }

  const handleFieldChange = (fieldName, value) => {
    const newData = { ...formData, [fieldName]: value }
    setUndoStack([...undoStack, formData])
    setRedoStack([])
    setFormData(newData)
  }

  const handleFileUpload = (fieldName, event) => {
    const file = event.target.files[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size should be less than 10MB')
        return
      }
      
      const reader = new FileReader()
      reader.onload = (e) => {
        handleFieldChange(fieldName, {
          file: file,
          preview: e.target.result,
          name: file.name
        })
        toast.success('File uploaded successfully!')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUndo = () => {
    if (undoStack.length > 0) {
      const previousState = undoStack[undoStack.length - 1]
      setRedoStack([formData, ...redoStack])
      setUndoStack(undoStack.slice(0, -1))
      setFormData(previousState)
    }
  }

  const handleRedo = () => {
    if (redoStack.length > 0) {
      const nextState = redoStack[0]
      setUndoStack([...undoStack, formData])
      setRedoStack(redoStack.slice(1))
      setFormData(nextState)
    }
  }

  const generatePreview = () => {
    const template = selectedTemplate
    const style = {
      width: '100%',
      maxWidth: '400px',
      height: template.category === 'business-cards' ? '240px' : 
             template.category === 'mugs' ? '300px' : '400px',
      background: template.layout.backgroundColor || '#ffffff',
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      padding: '20px',
      position: 'relative',
      fontFamily: formData.fontFamily || 'Inter, sans-serif',
      color: template.layout.accentColor || '#000000',
      overflow: 'hidden'
    }

    return (
      <div style={style} className="mx-auto">
        {/* Logo */}
        {formData.logoUpload && (
          <div 
            className="absolute"
            style={{
              top: template.layout.logoPosition?.includes('top') ? '10px' : '50%',
              left: template.layout.logoPosition?.includes('left') ? '10px' : 
                    template.layout.logoPosition?.includes('center') ? '50%' : 'auto',
              right: template.layout.logoPosition?.includes('right') ? '10px' : 'auto',
              transform: template.layout.logoPosition?.includes('center') ? 'translateX(-50%)' : 'none'
            }}
          >
            <img 
              src={formData.logoUpload.preview} 
              alt="Logo" 
              className="max-h-12 w-auto"
            />
          </div>
        )}

        {/* Content based on template type */}
        {template.category === 'business-cards' && (
          <div className={`h-full flex flex-col justify-center ${template.layout.textAlign === 'center' ? 'text-center' : 'text-left'}`}>
            {formData.businessName && (
              <h2 className="text-lg font-bold mb-1" style={{ color: template.colors[0] }}>
                {formData.businessName}
              </h2>
            )}
            {formData.name && (
              <h3 className="text-md font-semibold mb-1">{formData.name}</h3>
            )}
            {formData.jobTitle && (
              <p className="text-sm text-gray-600 mb-2">{formData.jobTitle}</p>
            )}
            {formData.tagline && (
              <p className="text-sm italic mb-2">{formData.tagline}</p>
            )}
            <div className="text-xs space-y-1">
              {formData.phone && <p>📞 {formData.phone}</p>}
              {formData.email && <p>✉️ {formData.email}</p>}
              {formData.website && <p>🌐 {formData.website}</p>}
            </div>
          </div>
        )}

        {template.category === 'billbooks' && (
          <div className="h-full">
            <div className="border-b pb-2 mb-4" style={{ borderColor: template.colors[0] }}>
              <h2 className="text-xl font-bold" style={{ color: template.colors[0] }}>
                {formData.businessName || 'INVOICE'}
              </h2>
              {formData.tagline && <p className="text-sm">{formData.tagline}</p>}
            </div>
            <div className="text-xs space-y-1">
              {formData.address && <p>{formData.address}</p>}
              {formData.phone && <p>Phone: {formData.phone}</p>}
              {formData.email && <p>Email: {formData.email}</p>}
              {formData.gstNumber && <p>GST: {formData.gstNumber}</p>}
            </div>
            <div className="mt-4 pt-2 border-t text-xs">
              <p>Invoice #: INV-001</p>
              <p>Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        )}

        {template.category === 'invitations' && (
          <div className="h-full flex flex-col justify-center text-center">
            {formData.eventName && (
              <h2 className="text-xl font-bold mb-2" style={{ color: template.colors[0] }}>
                {formData.eventName}
              </h2>
            )}
            {(formData.brideName && formData.groomName) && (
              <h3 className="text-lg mb-2">
                {formData.brideName} & {formData.groomName}
              </h3>
            )}
            {formData.childName && (
              <h3 className="text-lg mb-2">
                {formData.childName}'s {formData.age && `${formData.age}th`} Birthday
              </h3>
            )}
            {formData.eventDate && (
              <p className="text-md mb-1">{new Date(formData.eventDate).toLocaleDateString()}</p>
            )}
            {formData.eventTime && (
              <p className="text-md mb-2">{formData.eventTime}</p>
            )}
            {formData.venue && (
              <p className="text-sm mb-1">{formData.venue}</p>
            )}
            {formData.message && (
              <p className="text-sm italic">{formData.message}</p>
            )}
          </div>
        )}

        {template.category === 'greeting-cards' && (
          <div className="h-full flex flex-col justify-center text-center">
            <h2 className="text-xl font-bold mb-4" style={{ color: template.colors[0] }}>
              {template.name.includes('Thank You') ? 'Thank You' : 'Congratulations'}
            </h2>
            {formData.recipientName && (
              <p className="text-lg mb-2">Dear {formData.recipientName},</p>
            )}
            {formData.message && (
              <p className="text-md mb-4">{formData.message}</p>
            )}
            {formData.achievement && (
              <p className="text-md mb-4">Congratulations on your {formData.achievement}!</p>
            )}
            {formData.senderName && (
              <p className="text-sm">- {formData.senderName}</p>
            )}
          </div>
        )}

        {template.category === 't-shirts' && (
          <div className="h-full flex flex-col justify-center items-center">
            {formData.logoUpload && (
              <img 
                src={formData.logoUpload.preview} 
                alt="Design" 
                className="max-h-32 w-auto mb-4"
              />
            )}
            {formData.text && (
              <h2 className="text-xl font-bold mb-2">{formData.text}</h2>
            )}
            {formData.tagline && (
              <p className="text-md">{formData.tagline}</p>
            )}
          </div>
        )}

        {template.category === 'mugs' && (
          <div className="h-full flex flex-col justify-center">
            {formData.photoUpload && (
              <div className="flex-1 mb-4">
                <img 
                  src={formData.photoUpload.preview} 
                  alt="Mug design" 
                  className="w-full h-full object-cover rounded"
                />
              </div>
            )}
            {formData.mainQuote && (
              <div className="text-center">
                <blockquote className="text-lg font-semibold mb-2">
                  "{formData.mainQuote}"
                </blockquote>
                {formData.author && (
                  <cite className="text-sm text-gray-600">- {formData.author}</cite>
                )}
              </div>
            )}
            {formData.caption && (
              <p className="text-center text-sm mt-2">{formData.caption}</p>
            )}
          </div>
        )}
      </div>
    )
  }

  const renderFormField = (fieldName) => {
    const config = fieldConfigs[fieldName]
    if (!config) return null

    return (
      <div key={fieldName} className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {config.label} {config.required && <span className="text-red-500">*</span>}
        </label>
        
        {config.type === 'textarea' ? (
          <textarea
            value={formData[fieldName] || ''}
            onChange={(e) => handleFieldChange(fieldName, e.target.value)}
            placeholder={config.placeholder}
            required={config.required}
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        ) : config.type === 'file' ? (
          <div>
            <input
              type="file"
              accept={config.accept}
              onChange={(e) => handleFileUpload(fieldName, e)}
              className="hidden"
              ref={fileInputRef}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:bg-gray-50 transition-colors"
            >
              {formData[fieldName] ? (
                <div>
                  <img 
                    src={formData[fieldName].preview} 
                    alt="Preview" 
                    className="max-h-20 mx-auto mb-2"
                  />
                  <p className="text-sm text-gray-600">{formData[fieldName].name}</p>
                  <p className="text-xs text-blue-600">Click to change</p>
                </div>
              ) : (
                <div>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">{config.label}</p>
                </div>
              )}
            </button>
          </div>
        ) : (
          <input
            type={config.type}
            value={formData[fieldName] || ''}
            onChange={(e) => handleFieldChange(fieldName, e.target.value)}
            placeholder={config.placeholder}
            required={config.required}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        )}
      </div>
    )
  }

  const tabs = [
    { id: 'content', name: 'Content', icon: Type },
    { id: 'design', name: 'Design', icon: Palette },
    { id: 'preview', name: 'Preview', icon: Eye }
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-7xl w-full max-h-[95vh] overflow-hidden flex">
        {/* Sidebar - Form */}
        <div className="w-96 bg-gray-50 border-r flex flex-col">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Template Designer</h2>
            <p className="text-sm text-gray-600">{selectedTemplate.name}</p>
          </div>

          {/* Tabs */}
          <div className="flex border-b">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center py-3 px-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 bg-white'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {tab.name}
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'content' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">Fill in your details</h3>
                {selectedTemplate.fields.map(renderFormField)}
              </div>
            )}

            {activeTab === 'design' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">Design Settings</h3>
                
                {/* Font Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
                  <select
                    value={formData.fontFamily || 'Inter'}
                    onChange={(e) => handleFieldChange('fontFamily', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Inter">Inter (Modern)</option>
                    <option value="Roboto">Roboto (Clean)</option>
                    <option value="Playfair Display">Playfair Display (Elegant)</option>
                    <option value="Montserrat">Montserrat (Professional)</option>
                    <option value="Open Sans">Open Sans (Readable)</option>
                  </select>
                </div>

                {/* Color Customization */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={formData.primaryColor || selectedTemplate.colors[0]}
                      onChange={(e) => handleFieldChange('primaryColor', e.target.value)}
                      className="w-12 h-10 border border-gray-300 rounded"
                    />
                    <input
                      type="text"
                      value={formData.primaryColor || selectedTemplate.colors[0]}
                      onChange={(e) => handleFieldChange('primaryColor', e.target.value)}
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                </div>

                {/* Template-specific options */}
                {selectedTemplate.category === 'business-cards' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Text Alignment</label>
                    <select
                      value={formData.textAlign || selectedTemplate.layout.textAlign}
                      onChange={(e) => handleFieldChange('textAlign', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    >
                      <option value="left">Left Aligned</option>
                      <option value="center">Center Aligned</option>
                      <option value="right">Right Aligned</option>
                    </select>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 mb-4">Preview & Export</h3>
                
                {/* Zoom Controls */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Zoom: {zoomLevel}%</span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))}
                      className="p-2 border border-gray-300 rounded hover:bg-gray-50"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}
                      className="p-2 border border-gray-300 rounded hover:bg-gray-50"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Export Options */}
                <div className="space-y-2">
                  <button className="w-full flex items-center justify-center py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </button>
                  <button className="w-full flex items-center justify-center py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Download className="w-4 h-4 mr-2" />
                    Download PNG
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content - Preview */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleUndo}
                disabled={undoStack.length === 0}
                className="p-2 border border-gray-300 rounded hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Undo className="w-4 h-4" />
              </button>
              <button
                onClick={handleRedo}
                disabled={redoStack.length === 0}
                className="p-2 border border-gray-300 rounded hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Redo className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setPreviewMode(!previewMode)}
                className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                  previewMode ? 'bg-blue-100 text-blue-700' : 'bg-white border border-gray-300'
                }`}
              >
                <Eye className="w-4 h-4 mr-2" />
                {previewMode ? 'Edit Mode' : 'Preview Mode'}
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white rounded-lg border border-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Preview Area */}
          <div className="flex-1 bg-gray-100 p-8 overflow-auto">
            <div 
              className="mx-auto transition-transform duration-300"
              style={{ transform: `scale(${zoomLevel / 100})` }}
            >
              {generatePreview()}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="border-t p-6 bg-white flex justify-between">
            <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <div className="space-x-3">
              <button
                onClick={() => {
                  const designData = {
                    templateId,
                    templateData: formData,
                    previewImage: 'data:image/png;base64,...', // Would be generated from canvas
                    timestamp: new Date().toISOString()
                  }
                  toast.success('Design saved as draft!')
                }}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                Save Draft
              </button>
              <button
                onClick={() => {
                  onSave({
                    templateId,
                    templateName: selectedTemplate.name,
                    templateData: formData,
                    preview: generatePreview,
                    timestamp: new Date().toISOString()
                  })
                  toast.success('Design completed successfully!')
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
              >
                <Save className="w-5 h-5 mr-2" />
                Complete Design
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TemplateDesigner