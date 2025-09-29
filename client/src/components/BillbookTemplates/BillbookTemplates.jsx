import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './BillbookTemplates.css';

const BillbookTemplates = () => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Billbook template data
  const billbookTemplates = [
    {
      id: 'bill-template-1',
      name: 'Classic Invoice',
      description: 'Professional classic invoice template with clean layout',
      price: 29.99,
      category: 'billbook',
      image: '/images/billbook-template-1.svg',
      features: ['Company Logo Space', 'Customer Details', 'Item Table', 'Terms & Conditions'],
      colors: ['#1e40af', '#ffffff', '#f3f4f6'],
      layout: 'classic'
    },
    {
      id: 'bill-template-2', 
      name: 'Modern Business',
      description: 'Contemporary business invoice with gradient header',
      price: 34.99,
      category: 'billbook',
      image: '/images/billbook-template-2.svg',
      features: ['Gradient Header', 'Logo Placement', 'Detailed Item List', 'Payment Terms'],
      colors: ['#059669', '#10b981', '#ffffff'],
      layout: 'modern'
    },
    {
      id: 'bill-template-3',
      name: 'Minimalist Pro',
      description: 'Clean minimalist design for professional services',
      price: 27.99,
      category: 'billbook',
      image: '/images/billbook-template-3.svg',
      features: ['Minimal Design', 'Focus on Content', 'Easy Reading', 'Professional Look'],
      colors: ['#374151', '#ffffff', '#e5e7eb'],
      layout: 'minimal'
    },
    {
      id: 'bill-template-4',
      name: 'Corporate Elite',
      description: 'Premium corporate invoice template with elegant styling',
      price: 39.99,
      category: 'billbook',
      image: '/images/billbook-template-4.svg',
      features: ['Premium Design', 'Corporate Branding', 'Detailed Footer', 'Signature Area'],
      colors: ['#7c3aed', '#a855f7', '#ffffff'],
      layout: 'corporate'
    },
    {
      id: 'bill-template-5',
      name: 'Creative Studio',
      description: 'Creative and colorful template for creative businesses',
      price: 32.99,
      category: 'billbook',
      image: '/images/billbook-template-5.svg',
      features: ['Creative Layout', 'Color Blocks', 'Flexible Design', 'Brand Expression'],
      colors: ['#f59e0b', '#ef4444', '#3b82f6'],
      layout: 'creative'
    }
  ];

  const handleCustomizeTemplate = (template) => {
    setSelectedTemplate(template);
    // Navigate to the billbook editor with the selected template
    navigate(`/billbook-editor/${template.id}`, { 
      state: { template } 
    });
  };

  const handlePreviewTemplate = (template) => {
    setSelectedTemplate(template);
    // You can implement a preview modal here
    console.log('Preview template:', template);
  };

  return (
    <div className="billbook-templates">
      <div className="container">
        {/* Header Section */}
        <div className="templates-header">
          <h1>Professional Billbook Templates</h1>
          <p>Choose from our collection of professionally designed billbook templates. 
             Customize them with your company details, colors, and branding.</p>
        </div>

        {/* Features Banner */}
        <div className="features-banner">
          <div className="feature-item">
            <div className="feature-icon">📝</div>
            <h3>Easy Customization</h3>
            <p>Customize company details, colors, and layout</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🎨</div>
            <h3>Professional Design</h3>
            <p>Modern and professional templates for your business</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📄</div>
            <h3>Print Ready</h3>
            <p>High-quality templates ready for printing</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💼</div>
            <h3>Business Ready</h3>
            <p>Perfect for invoices, receipts, and billing</p>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="templates-grid">
          {billbookTemplates.map((template) => (
            <div key={template.id} className="template-card">
              <div className="template-image">
                <img 
                  src={template.image} 
                  alt={template.name}
                  onError={(e) => {
                    e.target.src = '/images/placeholder-billbook.png';
                  }}
                />
                <div className="template-overlay">
                  <button 
                    className="btn-preview"
                    onClick={() => handlePreviewTemplate(template)}
                  >
                    Preview
                  </button>
                </div>
              </div>
              
              <div className="template-info">
                <h3>{template.name}</h3>
                <p className="template-description">{template.description}</p>
                
                <div className="template-features">
                  {template.features.map((feature, index) => (
                    <span key={index} className="feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="template-colors">
                  <span>Colors:</span>
                  <div className="color-palette">
                    {template.colors.map((color, index) => (
                      <div 
                        key={index}
                        className="color-dot"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                  </div>
                </div>

                <div className="template-footer">
                  <div className="template-price">
                    <span className="price">${template.price}</span>
                  </div>
                  <button 
                    className="btn-customize"
                    onClick={() => handleCustomizeTemplate(template)}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Loading...' : 'Customize & Buy'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="additional-info">
          <div className="info-section">
            <h3>What's Included?</h3>
            <ul>
              <li>✅ High-resolution template files</li>
              <li>✅ Editable company information</li>
              <li>✅ Customizable colors and fonts</li>
              <li>✅ Print-ready format</li>
              <li>✅ Multiple page layouts</li>
              <li>✅ Customer support</li>
            </ul>
          </div>
          
          <div className="info-section">
            <h3>Perfect For</h3>
            <ul>
              <li>🏢 Small businesses</li>
              <li>💼 Freelancers</li>
              <li>🏪 Retail stores</li>
              <li>🔧 Service providers</li>
              <li>👨‍💼 Consultants</li>
              <li>🎨 Creative agencies</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillbookTemplates;