// Enhanced Template Database for Different Product Categories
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

export const productTemplates = {
  'business-cards': {
    name: 'Business Cards',
    icon: '💼',
    templates: [
      {
        id: 'bc-modern-blue',
        name: 'Modern Blue',
        category: 'business-cards',
        preview: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=240&fit=crop',
        style: 'modern',
        colors: ['#2563eb', '#ffffff', '#64748b'],
        layout: {
          type: 'horizontal',
          logoPosition: 'top-left',
          textAlign: 'left',
          backgroundColor: '#ffffff',
          accentColor: '#2563eb'
        },
        fields: ['businessName', 'tagline', 'name', 'jobTitle', 'phone', 'email', 'website', 'address'],
        premium: false,
        price: 0
      },
      {
        id: 'bc-elegant-gold',
        name: 'Elegant Gold',
        category: 'business-cards',
        preview: 'https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=400&h=240&fit=crop',
        style: 'elegant',
        colors: ['#d97706', '#ffffff', '#1f2937'],
        layout: {
          type: 'centered',
          logoPosition: 'center-top',
          textAlign: 'center',
          backgroundColor: '#ffffff',
          accentColor: '#d97706'
        },
        fields: ['businessName', 'name', 'jobTitle', 'phone', 'email', 'website'],
        premium: true,
        price: 99
      },
      {
        id: 'bc-creative-gradient',
        name: 'Creative Gradient',
        category: 'business-cards',
        preview: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=240&fit=crop',
        style: 'creative',
        colors: ['#3b82f6', '#8b5cf6', '#ffffff'],
        layout: {
          type: 'asymmetric',
          logoPosition: 'top-right',
          textAlign: 'left',
          backgroundColor: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
          accentColor: '#ffffff'
        },
        fields: ['businessName', 'name', 'jobTitle', 'phone', 'email', 'website', 'address'],
        premium: true
      },
      {
        id: 'bc-minimalist-black',
        name: 'Minimalist Black',
        category: 'business-cards',
        preview: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=240&fit=crop',
        style: 'minimal',
        colors: ['#000000', '#ffffff', '#6b7280'],
        layout: {
          type: 'minimal',
          logoPosition: 'top-center',
          textAlign: 'center',
          backgroundColor: '#000000',
          accentColor: '#ffffff'
        },
        fields: ['businessName', 'name', 'jobTitle', 'phone', 'email'],
        premium: false
      }
    ]
  },
  'billbooks': {
    name: 'Billbooks & Invoices',
    icon: '📄',
    templates: [
      {
        id: 'bb-corporate-blue',
        name: 'Corporate Blue',
        category: 'billbooks',
        preview: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop',
        style: 'corporate',
        colors: ['#1e40af', '#ffffff', '#64748b'],
        layout: {
          type: 'structured',
          headerHeight: '20%',
          footerHeight: '15%',
          logoPosition: 'header-left',
          backgroundColor: '#ffffff',
          headerColor: '#1e40af'
        },
        fields: ['businessName', 'gstNumber', 'address', 'phone', 'email', 'website', 'bankDetails', 'terms'],
        features: ['itemTable', 'taxCalculation', 'totalSummary', 'paymentTerms'],
        premium: false
      },
      {
        id: 'bb-professional-green',
        name: 'Professional Green',
        category: 'billbooks',
        preview: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&h=300&fit=crop',
        style: 'professional',
        colors: ['#059669', '#ffffff', '#374151'],
        layout: {
          type: 'clean',
          headerHeight: '25%',
          footerHeight: '10%',
          logoPosition: 'header-center',
          backgroundColor: '#ffffff',
          headerColor: '#059669'
        },
        fields: ['businessName', 'gstNumber', 'address', 'phone', 'email', 'website', 'terms'],
        features: ['itemTable', 'taxCalculation', 'totalSummary', 'signature'],
        premium: true
      },
      {
        id: 'bb-modern-purple',
        name: 'Modern Purple',
        category: 'billbooks',
        preview: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
        style: 'modern',
        colors: ['#7c3aed', '#ffffff', '#6b7280'],
        layout: {
          type: 'modern',
          headerHeight: '18%',
          footerHeight: '12%',
          logoPosition: 'header-right',
          backgroundColor: '#ffffff',
          headerColor: '#7c3aed'
        },
        fields: ['businessName', 'gstNumber', 'address', 'phone', 'email', 'website', 'bankDetails', 'terms'],
        features: ['itemTable', 'taxCalculation', 'totalSummary', 'qrCode'],
        premium: true
      }
    ]
  },
  'invitations': {
    name: 'Invitation Cards',
    icon: '💌',
    templates: [
      {
        id: 'inv-wedding-elegant',
        name: 'Wedding Elegant',
        category: 'invitations',
        preview: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop',
        style: 'elegant',
        colors: ['#d97706', '#ffffff', '#92400e'],
        layout: {
          type: 'ornate',
          decorations: 'floral',
          textAlign: 'center',
          backgroundColor: '#ffffff',
          accentColor: '#d97706'
        },
        fields: ['brideName', 'groomName', 'eventDate', 'eventTime', 'venue', 'address', 'rsvpDetails'],
        features: ['decorativeBorder', 'scriptFont', 'goldAccents'],
        premium: true
      },
      {
        id: 'inv-birthday-fun',
        name: 'Birthday Fun',
        category: 'invitations',
        preview: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop',
        style: 'playful',
        colors: ['#ec4899', '#fbbf24', '#ffffff'],
        layout: {
          type: 'playful',
          decorations: 'balloons',
          textAlign: 'center',
          backgroundColor: '#ffffff',
          accentColor: '#ec4899'
        },
        fields: ['childName', 'age', 'eventDate', 'eventTime', 'venue', 'parentContact', 'theme'],
        features: ['colorfulBorder', 'playfulFonts', 'ageHighlight'],
        premium: false
      },
      {
        id: 'inv-corporate-modern',
        name: 'Corporate Event',
        category: 'invitations',
        preview: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
        style: 'corporate',
        colors: ['#1f2937', '#ffffff', '#3b82f6'],
        layout: {
          type: 'professional',
          decorations: 'minimal',
          textAlign: 'left',
          backgroundColor: '#ffffff',
          accentColor: '#1f2937'
        },
        fields: ['eventName', 'organizerName', 'eventDate', 'eventTime', 'venue', 'address', 'dresscode', 'contact'],
        features: ['professionalLayout', 'minimalistDesign', 'corporateFonts'],
        premium: true
      }
    ]
  },
  'greeting-cards': {
    name: 'Greeting Cards',
    icon: '🎉',
    templates: [
      {
        id: 'gc-thank-you',
        name: 'Thank You Classic',
        category: 'greeting-cards',
        preview: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
        style: 'classic',
        colors: ['#059669', '#ffffff', '#064e3b'],
        layout: {
          type: 'classic',
          decorations: 'subtle',
          textAlign: 'center',
          backgroundColor: '#ffffff',
          accentColor: '#059669'
        },
        fields: ['recipientName', 'message', 'senderName'],
        features: ['elegantBorder', 'classicFonts', 'centerLayout'],
        premium: false
      },
      {
        id: 'gc-congratulations',
        name: 'Congratulations Gold',
        category: 'greeting-cards',
        preview: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&h=300&fit=crop',
        style: 'celebratory',
        colors: ['#fbbf24', '#ffffff', '#d97706'],
        layout: {
          type: 'celebratory',
          decorations: 'stars',
          textAlign: 'center',
          backgroundColor: '#ffffff',
          accentColor: '#fbbf24'
        },
        fields: ['recipientName', 'achievement', 'message', 'senderName'],
        features: ['goldAccents', 'celebratoryFonts', 'decorativeElements'],
        premium: true
      }
    ]
  },
  't-shirts': {
    name: 'T-Shirts',
    icon: '👕',
    templates: [
      {
        id: 'ts-logo-front',
        name: 'Logo Front Center',
        category: 't-shirts',
        preview: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
        style: 'classic',
        colors: ['#000000', '#ffffff'],
        layout: {
          type: 'front-center',
          printArea: { width: '8in', height: '10in', position: 'center' },
          backgroundColor: '#ffffff',
          printColor: '#000000'
        },
        fields: ['logoUpload', 'text', 'tagline'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Black', 'Navy', 'Red', 'Green', 'Gray'],
        premium: false
      },
      {
        id: 'ts-full-design',
        name: 'Full Front Design',
        category: 't-shirts',
        preview: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=300&fit=crop',
        style: 'full-coverage',
        colors: ['#000000', '#ffffff', '#ef4444'],
        layout: {
          type: 'full-front',
          printArea: { width: '12in', height: '16in', position: 'full' },
          backgroundColor: '#000000',
          printColor: '#ffffff'
        },
        fields: ['mainGraphic', 'title', 'subtitle', 'backgroundPattern'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'White', 'Navy', 'Charcoal'],
        premium: true
      }
    ]
  },
  'mugs': {
    name: 'Custom Mugs',
    icon: '☕',
    templates: [
      {
        id: 'mug-photo',
        name: 'Photo Mug',
        category: 'mugs',
        preview: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
        style: 'photo',
        colors: ['#ffffff', '#000000'],
        layout: {
          type: 'photo-wrap',
          printArea: { width: '8.5in', height: '3.5in', position: 'wrap' },
          backgroundColor: '#ffffff'
        },
        fields: ['photoUpload', 'caption', 'date'],
        sizes: ['11oz', '15oz'],
        colors: ['White', 'Black'],
        premium: false
      },
      {
        id: 'mug-quote',
        name: 'Inspirational Quote',
        category: 'mugs',
        preview: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop',
        style: 'typography',
        colors: ['#1f2937', '#ffffff', '#3b82f6'],
        layout: {
          type: 'typography',
          printArea: { width: '7in', height: '3in', position: 'center' },
          backgroundColor: '#ffffff',
          textColor: '#1f2937'
        },
        fields: ['mainQuote', 'author', 'decorativeElements'],
        sizes: ['11oz', '15oz', '20oz'],
        colors: ['White', 'Black', 'Blue', 'Red'],
        premium: true
      }
    ]
  }
}

// Template utility functions (removed duplicates - using new implementations below)

export const getAllCategories = () => {
  return Object.keys(templateCategories).map(key => ({
    id: key,
    ...templateCategories[key]
  }))
}

// Field configuration for different template types
export const fieldConfigs = {
  businessName: {
    label: 'Business Name',
    type: 'text',
    required: true,
    placeholder: 'Enter your business name'
  },
  tagline: {
    label: 'Tagline',
    type: 'text',
    required: false,
    placeholder: 'Your business tagline'
  },
  name: {
    label: 'Full Name',
    type: 'text',
    required: true,
    placeholder: 'John Doe'
  },
  jobTitle: {
    label: 'Job Title',
    type: 'text',
    required: false,
    placeholder: 'CEO, Manager, etc.'
  },
  phone: {
    label: 'Phone Number',
    type: 'tel',
    required: true,
    placeholder: '+1 (555) 123-4567'
  },
  email: {
    label: 'Email Address',
    type: 'email',
    required: true,
    placeholder: 'john@company.com'
  },
  website: {
    label: 'Website',
    type: 'url',
    required: false,
    placeholder: 'www.company.com'
  },
  address: {
    label: 'Address',
    type: 'textarea',
    required: false,
    placeholder: 'Complete address'
  },
  gstNumber: {
    label: 'GST Number',
    type: 'text',
    required: false,
    placeholder: 'GST123456789'
  },
  terms: {
    label: 'Terms & Conditions',
    type: 'textarea',
    required: false,
    placeholder: 'Enter terms and conditions'
  },
  logoUpload: {
    label: 'Upload Logo',
    type: 'file',
    accept: 'image/*',
    required: false
  },
  photoUpload: {
    label: 'Upload Photo',
    type: 'file',
    accept: 'image/*',
    required: true
  },
  brideName: {
    label: "Bride's Name",
    type: 'text',
    required: true,
    placeholder: 'Bride name'
  },
  groomName: {
    label: "Groom's Name",
    type: 'text',
    required: true,
    placeholder: 'Groom name'
  },
  eventDate: {
    label: 'Event Date',
    type: 'date',
    required: true
  },
  eventTime: {
    label: 'Event Time',
    type: 'time',
    required: true
  },
  venue: {
    label: 'Venue Name',
    type: 'text',
    required: true,
    placeholder: 'Venue name'
  },
  message: {
    label: 'Personal Message',
    type: 'textarea',
    required: false,
    placeholder: 'Enter your personal message'
  },
  mainQuote: {
    label: 'Main Quote',
    type: 'textarea',
    required: true,
    placeholder: 'Enter inspirational quote'
  },
  author: {
    label: 'Quote Author',
    type: 'text',
    required: false,
    placeholder: 'Author name'
  }
}

// Helper functions for template management
export const getAllTemplates = () => {
  const allTemplates = [];
  
  // Get templates from all categories
  Object.keys(productTemplates).forEach(categoryKey => {
    const category = productTemplates[categoryKey];
    if (category.templates) {
      allTemplates.push(...category.templates);
    }
  });
  
  return allTemplates;
};

export const getTemplatesByCategory = (categoryId) => {
  if (!categoryId || categoryId === 'all') {
    return getAllTemplates();
  }
  
  const category = productTemplates[categoryId];
  return category ? category.templates || [] : [];
};

export const getTemplateById = (templateId) => {
  const allTemplates = getAllTemplates();
  return allTemplates.find(template => template.id === templateId);
};

export const getCategoryInfo = (categoryId) => {
  return templateCategories.find(cat => cat.id === categoryId);
};