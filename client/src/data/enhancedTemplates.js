// Enhanced Template System for Product Categories

export const templateCategories = [
  { id: 'all', name: 'All Templates', icon: '📋' },
  { id: 'business-cards', name: 'Business Cards', icon: '💼' },
  { id: 'flyers', name: 'Flyers', icon: '📄' },
  { id: 't-shirts', name: 'T-Shirts', icon: '👕' },
  { id: 'mugs', name: 'Mugs', icon: '☕' },
  { id: 'posters', name: 'Posters', icon: '🖼️' },
  { id: 'banners', name: 'Banners', icon: '🎌' },
  { id: 'brochures', name: 'Brochures', icon: '📰' },
  { id: 'letterheads', name: 'Letterheads', icon: '📝' }
];

// Enhanced templates database with category-specific designs
export const enhancedTemplates = {
  'business-cards': [
    {
      id: 'bc-modern-blue',
      name: 'Modern Blue Professional',
      category: 'business-cards',
      type: 'business-card',
      style: 'modern',
      backgroundColor: '#ffffff',
      primaryColor: '#2563eb',
      secondaryColor: '#64748b',
      accentColor: '#1e40af',
      preview: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=240&fit=crop',
      description: 'Clean, modern design perfect for professionals',
      premium: false,
      elements: [
        { type: 'text', content: 'Your Company', style: { fontSize: 20, fontWeight: 'bold', color: '#2563eb' } },
        { type: 'text', content: 'Your Name', style: { fontSize: 16, fontWeight: 'normal', color: '#000000' } },
        { type: 'text', content: 'Job Title', style: { fontSize: 14, fontWeight: 'normal', color: '#64748b' } },
        { type: 'text', content: 'contact@company.com', style: { fontSize: 12, color: '#64748b' } },
        { type: 'text', content: '(555) 123-4567', style: { fontSize: 12, color: '#64748b' } },
        { type: 'logo-placeholder', size: { width: 60, height: 60 } }
      ]
    },
    {
      id: 'bc-elegant-gold',
      name: 'Elegant Gold',
      category: 'business-cards',
      type: 'business-card',
      style: 'elegant',
      backgroundColor: '#ffffff',
      primaryColor: '#d97706',
      secondaryColor: '#92400e',
      accentColor: '#f59e0b',
      preview: 'https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=400&h=240&fit=crop',
      description: 'Luxurious gold accent design for premium brands',
      premium: true,
      elements: [
        { type: 'text', content: 'BUSINESS NAME', style: { fontSize: 18, fontWeight: 'bold', color: '#d97706' } },
        { type: 'text', content: 'Your Name', style: { fontSize: 16, color: '#000000' } },
        { type: 'text', content: 'Position', style: { fontSize: 14, color: '#92400e' } },
        { type: 'logo-placeholder', size: { width: 50, height: 50 } }
      ]
    },
    {
      id: 'bc-creative-gradient',
      name: 'Creative Gradient',
      category: 'business-cards',
      type: 'business-card',
      style: 'creative',
      backgroundColor: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      primaryColor: '#ffffff',
      secondaryColor: '#e0e7ff',
      accentColor: '#6366f1',
      preview: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=240&fit=crop',
      description: 'Eye-catching gradient design for creative professionals',
      premium: false,
      elements: [
        { type: 'text', content: 'Creative Studio', style: { fontSize: 20, fontWeight: 'bold', color: '#ffffff' } },
        { type: 'text', content: 'Designer Name', style: { fontSize: 16, color: '#e0e7ff' } },
        { type: 'text', content: 'hello@creative.com', style: { fontSize: 12, color: '#e0e7ff' } }
      ]
    }
  ],
  
  'flyers': [
    {
      id: 'flyer-event-modern',
      name: 'Modern Event Flyer',
      category: 'flyers',
      type: 'flyer',
      style: 'modern',
      backgroundColor: '#ffffff',
      primaryColor: '#1f2937',
      secondaryColor: '#6b7280',
      accentColor: '#3b82f6',
      preview: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop',
      description: 'Perfect for events, concerts, and parties',
      premium: false,
      elements: [
        { type: 'text', content: 'EVENT TITLE', style: { fontSize: 32, fontWeight: 'bold', color: '#1f2937' } },
        { type: 'text', content: 'Event Description', style: { fontSize: 18, color: '#6b7280' } },
        { type: 'text', content: 'Date & Time', style: { fontSize: 16, color: '#3b82f6' } },
        { type: 'text', content: 'Location', style: { fontSize: 14, color: '#6b7280' } },
        { type: 'image-placeholder', size: { width: 320, height: 200 } }
      ]
    },
    {
      id: 'flyer-business-promo',
      name: 'Business Promotion',
      category: 'flyers',
      type: 'flyer',
      style: 'professional',
      backgroundColor: '#f8fafc',
      primaryColor: '#0f172a',
      secondaryColor: '#475569',
      accentColor: '#059669',
      preview: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=600&fit=crop',
      description: 'Professional flyer for business promotions',
      premium: true,
      elements: [
        { type: 'text', content: 'SPECIAL OFFER', style: { fontSize: 28, fontWeight: 'bold', color: '#059669' } },
        { type: 'text', content: 'Business Name', style: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' } },
        { type: 'text', content: 'Offer Details', style: { fontSize: 16, color: '#475569' } },
        { type: 'logo-placeholder', size: { width: 80, height: 80 } }
      ]
    }
  ],

  't-shirts': [
    {
      id: 'tshirt-minimalist',
      name: 'Minimalist Design',
      category: 't-shirts',
      type: 't-shirt',
      style: 'minimalist',
      backgroundColor: 'transparent',
      primaryColor: '#000000',
      secondaryColor: '#6b7280',
      accentColor: '#3b82f6',
      preview: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=350&fit=crop',
      description: 'Clean, simple design perfect for everyday wear',
      premium: false,
      elements: [
        { type: 'text', content: 'Your Text Here', style: { fontSize: 24, fontWeight: 'bold', color: '#000000' } },
        { type: 'logo-placeholder', size: { width: 100, height: 100 } }
      ]
    },
    {
      id: 'tshirt-vintage',
      name: 'Vintage Style',
      category: 't-shirts',
      type: 't-shirt',
      style: 'vintage',
      backgroundColor: 'transparent',
      primaryColor: '#92400e',
      secondaryColor: '#d97706',
      accentColor: '#f59e0b',
      preview: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300&h=350&fit=crop',
      description: 'Retro-inspired design with vintage colors',
      premium: true,
      elements: [
        { type: 'text', content: 'VINTAGE BRAND', style: { fontSize: 20, fontWeight: 'bold', color: '#92400e' } },
        { type: 'text', content: 'Est. 2024', style: { fontSize: 14, color: '#d97706' } },
        { type: 'shape', content: 'circle', style: { fill: '#f59e0b', size: 80 } }
      ]
    }
  ],

  'mugs': [
    {
      id: 'mug-coffee-quote',
      name: 'Coffee Quote',
      category: 'mugs',
      type: 'mug',
      style: 'casual',
      backgroundColor: '#ffffff',
      primaryColor: '#374151',
      secondaryColor: '#6b7280',
      accentColor: '#d97706',
      preview: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=300&h=200&fit=crop',
      description: 'Perfect for coffee lovers',
      premium: false,
      elements: [
        { type: 'text', content: 'Coffee Quote', style: { fontSize: 18, fontWeight: 'bold', color: '#374151' } },
        { type: 'text', content: 'Your Name', style: { fontSize: 14, color: '#6b7280' } },
        { type: 'logo-placeholder', size: { width: 60, height: 60 } }
      ]
    },
    {
      id: 'mug-corporate',
      name: 'Corporate Branding',
      category: 'mugs',
      type: 'mug',
      style: 'professional',
      backgroundColor: '#ffffff',
      primaryColor: '#1f2937',
      secondaryColor: '#374151',
      accentColor: '#3b82f6',
      preview: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
      description: 'Professional design for corporate gifts',
      premium: true,
      elements: [
        { type: 'text', content: 'Company Name', style: { fontSize: 16, fontWeight: 'bold', color: '#1f2937' } },
        { type: 'logo-placeholder', size: { width: 80, height: 80 } }
      ]
    }
  ],

  'posters': [
    {
      id: 'poster-motivational',
      name: 'Motivational Poster',
      category: 'posters',
      type: 'poster',
      style: 'inspirational',
      backgroundColor: '#1f2937',
      primaryColor: '#ffffff',
      secondaryColor: '#d1d5db',
      accentColor: '#3b82f6',
      preview: 'https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?w=400&h=600&fit=crop',
      description: 'Inspiring poster for offices and homes',
      premium: false,
      elements: [
        { type: 'text', content: 'MOTIVATIONAL QUOTE', style: { fontSize: 36, fontWeight: 'bold', color: '#ffffff' } },
        { type: 'text', content: 'Author Name', style: { fontSize: 18, color: '#d1d5db' } },
        { type: 'image-placeholder', size: { width: 300, height: 200 } }
      ]
    }
  ]
};

// Helper functions
export const getAllTemplates = () => {
  const allTemplates = [];
  Object.keys(enhancedTemplates).forEach(category => {
    allTemplates.push(...enhancedTemplates[category]);
  });
  return allTemplates;
};

export const getTemplatesByCategory = (categoryId) => {
  if (!categoryId || categoryId === 'all') {
    return getAllTemplates();
  }
  return enhancedTemplates[categoryId] || [];
};

export const getTemplateById = (templateId) => {
  const allTemplates = getAllTemplates();
  return allTemplates.find(template => template.id === templateId);
};

export const getCategoryInfo = (categoryId) => {
  return templateCategories.find(cat => cat.id === categoryId);
};

// Default export for backward compatibility
export default {
  templateCategories,
  enhancedTemplates,
  getAllTemplates,
  getTemplatesByCategory,
  getTemplateById,
  getCategoryInfo
};