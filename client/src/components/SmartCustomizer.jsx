import React from 'react';
import { ArrowRight, FileText, Settings, User, Building, Image } from 'lucide-react';

// Smart Product Customization Component
const SmartCustomizer = ({ product, onCustomizationChange }) => {
  const [customizations, setCustomizations] = React.useState({});

  // Define product-specific customization options
  const getCustomizationOptions = (productType, category) => {
    switch (category?.toLowerCase()) {
      case 'business forms':
      case 'billbooks':
        return {
          type: 'billbook',
          fields: [
            {
              id: 'pages',
              label: 'Number of Pages',
              type: 'select',
              options: [
                { value: 25, label: '25 Pages', price: 0 },
                { value: 50, label: '50 Pages', price: 15 },
                { value: 100, label: '100 Pages', price: 25 },
                { value: 200, label: '200 Pages', price: 45 }
              ],
              required: true,
              icon: FileText
            },
            {
              id: 'size',
              label: 'Page Size',
              type: 'select',
              options: [
                { value: 'a4', label: 'A4 (210x297mm)', price: 0 },
                { value: 'a5', label: 'A5 (148x210mm)', price: -5 },
                { value: 'custom', label: 'Custom Size', price: 10 }
              ],
              required: true,
              icon: Settings
            },
            {
              id: 'businessInfo',
              label: 'Business Information',
              type: 'group',
              icon: Building,
              fields: [
                { id: 'companyName', label: 'Company Name', type: 'text', required: true },
                { id: 'address', label: 'Address', type: 'textarea', required: true },
                { id: 'phone', label: 'Phone Number', type: 'text', required: true },
                { id: 'email', label: 'Email', type: 'email', required: true },
                { id: 'website', label: 'Website', type: 'text', required: false },
                { id: 'gst', label: 'GST Number', type: 'text', required: false }
              ]
            },
            {
              id: 'logo',
              label: 'Company Logo',
              type: 'file',
              accept: 'image/*',
              required: false,
              icon: Image
            },
            {
              id: 'template',
              label: 'Design Template',
              type: 'template',
              options: [
                { id: 'modern', name: 'Modern Business', preview: '/templates/modern-billbook.jpg' },
                { id: 'classic', name: 'Classic Professional', preview: '/templates/classic-billbook.jpg' },
                { id: 'minimal', name: 'Minimal Clean', preview: '/templates/minimal-billbook.jpg' },
                { id: 'colorful', name: 'Colorful Creative', preview: '/templates/colorful-billbook.jpg' }
              ],
              icon: FileText
            }
          ]
        };

      case 'business cards':
        return {
          type: 'business_card',
          fields: [
            {
              id: 'quantity',
              label: 'Quantity',
              type: 'select',
              options: [
                { value: 100, label: '100 Cards', price: 0 },
                { value: 250, label: '250 Cards', price: 15 },
                { value: 500, label: '500 Cards', price: 25 },
                { value: 1000, label: '1000 Cards', price: 40 }
              ],
              required: true,
              icon: FileText
            },
            {
              id: 'size',
              label: 'Card Size',
              type: 'select',
              options: [
                { value: 'standard', label: 'Standard (3.5" x 2")', price: 0 },
                { value: 'mini', label: 'Mini (3.3" x 2.1")', price: -3 },
                { value: 'square', label: 'Square (2.5" x 2.5")', price: 5 }
              ],
              required: true,
              icon: Settings
            },
            {
              id: 'personalInfo',
              label: 'Personal Information',
              type: 'group',
              icon: User,
              fields: [
                { id: 'name', label: 'Full Name', type: 'text', required: true },
                { id: 'title', label: 'Job Title', type: 'text', required: true },
                { id: 'company', label: 'Company Name', type: 'text', required: true },
                { id: 'phone', label: 'Phone Number', type: 'text', required: true },
                { id: 'email', label: 'Email', type: 'email', required: true },
                { id: 'website', label: 'Website', type: 'text', required: false },
                { id: 'address', label: 'Address', type: 'textarea', required: false }
              ]
            },
            {
              id: 'logo',
              label: 'Company Logo',
              type: 'file',
              accept: 'image/*',
              required: false,
              icon: Image
            }
          ]
        };

      case 'marketing materials':
        return {
          type: 'marketing',
          fields: [
            {
              id: 'materialType',
              label: 'Material Type',
              type: 'select',
              options: [
                { value: 'flyer', label: 'Flyer', price: 0 },
                { value: 'brochure', label: 'Brochure', price: 10 },
                { value: 'poster', label: 'Poster', price: 20 },
                { value: 'banner', label: 'Banner', price: 35 }
              ],
              required: true,
              icon: FileText
            },
            {
              id: 'size',
              label: 'Size',
              type: 'select',
              options: [
                { value: 'a4', label: 'A4 (210x297mm)', price: 0 },
                { value: 'a3', label: 'A3 (297x420mm)', price: 15 },
                { value: 'a2', label: 'A2 (420x594mm)', price: 30 },
                { value: 'custom', label: 'Custom Size', price: 20 }
              ],
              required: true,
              icon: Settings
            },
            {
              id: 'businessInfo',
              label: 'Business Information',
              type: 'group',
              icon: Building,
              fields: [
                { id: 'companyName', label: 'Company Name', type: 'text', required: true },
                { id: 'tagline', label: 'Tagline/Slogan', type: 'text', required: false },
                { id: 'description', label: 'Business Description', type: 'textarea', required: true },
                { id: 'phone', label: 'Contact Phone', type: 'text', required: true },
                { id: 'email', label: 'Contact Email', type: 'email', required: true },
                { id: 'website', label: 'Website', type: 'text', required: false },
                { id: 'address', label: 'Address', type: 'textarea', required: false }
              ]
            }
          ]
        };

      default:
        return {
          type: 'general',
          fields: [
            {
              id: 'quantity',
              label: 'Quantity',
              type: 'select',
              options: [
                { value: 1, label: '1 Item', price: 0 },
                { value: 5, label: '5 Items', price: 20 },
                { value: 10, label: '10 Items', price: 35 },
                { value: 25, label: '25 Items', price: 75 }
              ],
              required: true,
              icon: Settings
            }
          ]
        };
    }
  };

  const customizationConfig = getCustomizationOptions(product.name, product.category);

  const handleFieldChange = (fieldId, value, groupId = null) => {
    const newCustomizations = { ...customizations };
    
    if (groupId) {
      if (!newCustomizations[groupId]) {
        newCustomizations[groupId] = {};
      }
      newCustomizations[groupId][fieldId] = value;
    } else {
      newCustomizations[fieldId] = value;
    }
    
    setCustomizations(newCustomizations);
    onCustomizationChange && onCustomizationChange(newCustomizations);
  };

  const calculateAdditionalPrice = () => {
    let additionalPrice = 0;
    
    customizationConfig.fields.forEach(field => {
      const value = customizations[field.id];
      if (field.type === 'select' && value && field.options) {
        const option = field.options.find(opt => opt.value === value);
        if (option && option.price) {
          additionalPrice += option.price;
        }
      }
    });
    
    return additionalPrice;
  };

  const renderField = (field, groupId = null) => {
    const IconComponent = field.icon;
    const fieldValue = groupId ? 
      (customizations[groupId] && customizations[groupId][field.id]) : 
      customizations[field.id];

    switch (field.type) {
      case 'select':
        return (
          <div key={field.id} className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
              {IconComponent && <IconComponent className="w-4 h-4 text-blue-600" />}
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <select
              value={fieldValue || ''}
              onChange={(e) => handleFieldChange(field.id, e.target.value, groupId)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required={field.required}
            >
              <option value="">Select {field.label}</option>
              {field.options.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label} {option.price > 0 && `(+$${option.price})`} {option.price < 0 && `($${option.price})`}
                </option>
              ))}
            </select>
          </div>
        );

      case 'text':
      case 'email':
        return (
          <div key={field.id} className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <input
              type={field.type}
              value={fieldValue || ''}
              onChange={(e) => handleFieldChange(field.id, e.target.value, groupId)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required={field.required}
              placeholder={`Enter ${field.label.toLowerCase()}`}
            />
          </div>
        );

      case 'textarea':
        return (
          <div key={field.id} className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <textarea
              value={fieldValue || ''}
              onChange={(e) => handleFieldChange(field.id, e.target.value, groupId)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required={field.required}
              placeholder={`Enter ${field.label.toLowerCase()}`}
            />
          </div>
        );

      case 'file':
        return (
          <div key={field.id} className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
              {IconComponent && <IconComponent className="w-4 h-4 text-blue-600" />}
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-blue-400 transition-colors">
              <div className="space-y-1 text-center">
                <Image className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                    <span>Upload a file</span>
                    <input
                      type="file"
                      accept={field.accept}
                      onChange={(e) => handleFieldChange(field.id, e.target.files[0], groupId)}
                      className="sr-only"
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
              </div>
            </div>
          </div>
        );

      case 'template':
        return (
          <div key={field.id} className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
              {IconComponent && <IconComponent className="w-4 h-4 text-blue-600" />}
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <div className="grid grid-cols-2 gap-4">
              {field.options.map(template => (
                <div
                  key={template.id}
                  onClick={() => handleFieldChange(field.id, template.id, groupId)}
                  className={`cursor-pointer border-2 rounded-lg p-3 transition-all ${
                    fieldValue === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-w-4 aspect-h-3 bg-gray-100 rounded mb-2">
                    <div className="flex items-center justify-center text-gray-400">
                      <FileText className="w-8 h-8" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-center">{template.name}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'group':
        return (
          <div key={field.id} className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
              {IconComponent && <IconComponent className="w-5 h-5 text-blue-600" />}
              {field.label}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {field.fields.map(subField => renderField({ ...subField }, field.id))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const isFormValid = () => {
    return customizationConfig.fields.every(field => {
      if (field.required) {
        if (field.type === 'group') {
          return field.fields.every(subField => {
            if (subField.required) {
              return customizations[field.id] && customizations[field.id][subField.id];
            }
            return true;
          });
        } else {
          return customizations[field.id];
        }
      }
      return true;
    });
  };

  const handleAutoGenerate = () => {
    if (isFormValid()) {
      // Here you would call the auto-generation API
      console.log('Auto-generating design with:', customizations);
      alert('Design auto-generation will be implemented here!');
    } else {
      alert('Please fill in all required fields before generating the design.');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Smart Customization</h2>
      </div>

      <div className="space-y-6">
        {customizationConfig.fields.map(field => renderField(field))}
      </div>

      {calculateAdditionalPrice() > 0 && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            Additional customization cost: <span className="font-bold">${calculateAdditionalPrice()}</span>
          </p>
        </div>
      )}

      <div className="mt-8 flex gap-4">
        <button
          onClick={handleAutoGenerate}
          disabled={!isFormValid()}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            isFormValid()
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <ArrowRight className="w-5 h-5" />
          Auto-Generate Design
        </button>
      </div>

      {customizationConfig.type === 'billbook' && (
        <div className="mt-4 p-4 bg-green-50 rounded-lg">
          <p className="text-sm text-green-800">
            ✨ Your billbook will be automatically generated with your business information, 
            logo, and chosen template. The design will include invoice layouts, 
            terms & conditions, and your branding throughout.
          </p>
        </div>
      )}
    </div>
  );
};

export default SmartCustomizer;