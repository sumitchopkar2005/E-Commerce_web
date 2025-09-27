// Comprehensive product database for PrintCraft
export const categories = [
  { id: 'all', name: 'All Products', icon: '🛍️' },
  { id: 'business-cards', name: 'Business Cards', icon: '💼' },
  { id: 'brochures', name: 'Brochures & Flyers', icon: '📄' },
  { id: 'banners', name: 'Banners & Posters', icon: '🎯' },
  { id: 'stickers', name: 'Stickers & Labels', icon: '🏷️' },
  { id: 'letterhead', name: 'Letterhead & Stationary', icon: '📝' },
  { id: 'apparel', name: 'T-Shirts & Apparel', icon: '👕' },
  { id: 'mugs', name: 'Mugs & Drinkware', icon: '☕' },
  { id: 'promotional', name: 'Promotional Items', icon: '🎁' },
  { id: 'packaging', name: 'Packaging & Boxes', icon: '📦' },
  { id: 'signs', name: 'Signs & Displays', icon: '🪧' },
  { id: 'invitations', name: 'Invitations & Cards', icon: '💌' },
  { id: 'calendars', name: 'Calendars & Planners', icon: '📅' },
  { id: 'books', name: 'Books & Magazines', icon: '📚' }
]

// Generate unique product IDs
let productIdCounter = 1
const generateId = () => productIdCounter++

// Helper function to generate random ratings and reviews
const getRandomRating = () => (Math.random() * 1.5 + 3.5).toFixed(1)
const getRandomReviews = () => Math.floor(Math.random() * 500) + 10
const getRandomPrice = (min, max) => (Math.random() * (max - min) + min).toFixed(2)

// Product templates for each category
export const allProducts = [
  // Business Cards (30 products)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: generateId(),
    name: [
      'Premium Business Cards', 'Luxury Business Cards', 'Matte Business Cards', 'Glossy Business Cards',
      'Textured Business Cards', 'Foil Business Cards', 'Embossed Business Cards', 'Die-Cut Business Cards',
      'Transparent Business Cards', 'Metallic Business Cards', 'Recycled Business Cards', 'Minimalist Business Cards',
      'Creative Business Cards', 'Square Business Cards', 'Round Business Cards', 'Folded Business Cards',
      'Spot UV Business Cards', 'Letterpress Business Cards', 'Plastic Business Cards', 'Kraft Business Cards',
      'Linen Business Cards', 'Pearl Business Cards', 'Suede Business Cards', 'Velvet Business Cards',
      'Magnetic Business Cards', 'NFC Business Cards', 'QR Code Business Cards', 'Double-Sided Business Cards',
      'Triple Layer Business Cards', 'Edge Painted Business Cards'
    ][i],
    price: getRandomPrice(15, 89),
    originalPrice: getRandomPrice(90, 120),
    image: `https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'business-cards',
    description: `Professional business cards with premium finish and high-quality printing. Perfect for networking and brand representation.`,
    inStock: Math.random() > 0.1,
    stockCount: Math.floor(Math.random() * 100) + 10
  })),

  // Brochures & Flyers (25 products)
  ...Array.from({ length: 25 }, (_, i) => ({
    id: generateId(),
    name: [
      'Tri-Fold Brochure', 'Bi-Fold Brochure', 'Z-Fold Brochure', 'Marketing Flyers', 'Product Brochures',
      'Company Brochures', 'Event Flyers', 'Promotional Flyers', 'Real Estate Brochures', 'Restaurant Menus',
      'Service Brochures', 'Travel Brochures', 'Educational Brochures', 'Healthcare Brochures', 'Tech Brochures',
      'Fashion Brochures', 'Food Menus', 'Wine Lists', 'Conference Programs', 'Wedding Programs',
      'Funeral Programs', 'Concert Programs', 'Theater Programs', 'Sports Programs', 'Exhibition Catalogs'
    ][i],
    price: getRandomPrice(25, 199),
    originalPrice: getRandomPrice(200, 299),
    image: `https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'brochures',
    description: `High-quality brochures and flyers for effective marketing and communication. Professional design and premium paper stock.`,
    inStock: Math.random() > 0.05,
    stockCount: Math.floor(Math.random() * 50) + 5
  })),

  // Banners & Posters (25 products)
  ...Array.from({ length: 25 }, (_, i) => ({
    id: generateId(),
    name: [
      'Vinyl Banners', 'Mesh Banners', 'Fabric Banners', 'Pop-up Banners', 'Roll-up Banners',
      'Event Posters', 'Movie Posters', 'Concert Posters', 'Sports Posters', 'Art Posters',
      'Promotional Banners', 'Trade Show Banners', 'Street Banners', 'Indoor Banners', 'Outdoor Banners',
      'Birthday Banners', 'Wedding Banners', 'Grand Opening Banners', 'Sale Banners', 'Holiday Banners',
      'Custom Posters', 'Photo Posters', 'Educational Posters', 'Safety Posters', 'Motivational Posters'
    ][i],
    price: getRandomPrice(35, 299),
    originalPrice: getRandomPrice(300, 450),
    image: `https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'banners',
    description: `Large format printing for banners and posters. Weather-resistant materials for indoor and outdoor use.`,
    inStock: Math.random() > 0.08,
    stockCount: Math.floor(Math.random() * 30) + 3
  })),

  // Stickers & Labels (30 products)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: generateId(),
    name: [
      'Custom Stickers', 'Logo Stickers', 'Product Labels', 'Shipping Labels', 'Address Labels',
      'Vinyl Stickers', 'Paper Stickers', 'Waterproof Stickers', 'Clear Stickers', 'Holographic Stickers',
      'Die-Cut Stickers', 'Kiss-Cut Stickers', 'Round Stickers', 'Square Stickers', 'Oval Stickers',
      'Bumper Stickers', 'Window Decals', 'Wall Decals', 'Floor Decals', 'Car Decals',
      'Laptop Stickers', 'Phone Stickers', 'Brand Labels', 'Warning Labels', 'Instruction Labels',
      'Barcode Labels', 'QR Code Stickers', 'Event Stickers', 'Promotional Stickers', 'Reward Stickers'
    ][i],
    price: getRandomPrice(8, 79),
    originalPrice: getRandomPrice(80, 120),
    image: `https://images.unsplash.com/photo-1572635196243-4dd75fbdbd7f?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'stickers',
    description: `High-quality stickers and labels for various applications. Durable materials with strong adhesive.`,
    inStock: Math.random() > 0.03,
    stockCount: Math.floor(Math.random() * 200) + 20
  })),

  // Letterhead & Stationary (20 products)
  ...Array.from({ length: 20 }, (_, i) => ({
    id: generateId(),
    name: [
      'Corporate Letterhead', 'Personal Letterhead', 'Professional Letterhead', 'Luxury Letterhead', 'Envelopes',
      'Thank You Cards', 'Note Cards', 'Greeting Cards', 'Postcards', 'Presentation Folders',
      'Document Folders', 'Pocket Folders', 'Legal Documents', 'Contracts', 'Certificates',
      'Diplomas', 'Awards', 'Invoices', 'Receipts', 'Appointment Cards'
    ][i],
    price: getRandomPrice(20, 149),
    originalPrice: getRandomPrice(150, 220),
    image: `https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'letterhead',
    description: `Professional letterhead and stationary for business correspondence. Premium paper with elegant design.`,
    inStock: Math.random() > 0.05,
    stockCount: Math.floor(Math.random() * 100) + 10
  })),

  // T-Shirts & Apparel (25 products)
  ...Array.from({ length: 25 }, (_, i) => ({
    id: generateId(),
    name: [
      'Custom T-Shirts', 'Polo Shirts', 'Hoodies', 'Tank Tops', 'Long Sleeve Shirts',
      'V-Neck T-Shirts', 'Crew Neck T-Shirts', 'Raglan T-Shirts', 'Baseball Shirts', 'Performance Shirts',
      'Organic Cotton T-Shirts', 'Vintage T-Shirts', 'Tie-Dye T-Shirts', 'Tie-Dye Hoodies', 'Sweatshirts',
      'Zip Hoodies', 'Pullover Hoodies', 'Athletic Wear', 'Team Jerseys', 'Work Uniforms',
      'Event T-Shirts', 'Corporate Apparel', 'Promotional T-Shirts', 'Band T-Shirts', 'Custom Jerseys'
    ][i],
    price: getRandomPrice(15, 89),
    originalPrice: getRandomPrice(90, 150),
    image: `https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'apparel',
    description: `Custom printed apparel with high-quality materials and durable printing. Perfect for teams, events, and promotions.`,
    inStock: Math.random() > 0.1,
    stockCount: Math.floor(Math.random() * 150) + 15
  })),

  // Mugs & Drinkware (20 products)
  ...Array.from({ length: 20 }, (_, i) => ({
    id: generateId(),
    name: [
      'Custom Coffee Mugs', 'Travel Mugs', 'Ceramic Mugs', 'Glass Mugs', 'Stainless Steel Mugs',
      'Magic Mugs', 'Photo Mugs', 'Color Changing Mugs', 'Insulated Tumblers', 'Water Bottles',
      'Sports Bottles', 'Wine Glasses', 'Beer Mugs', 'Shot Glasses', 'Coasters',
      'Thermal Mugs', 'Camping Mugs', 'Office Mugs', 'Gift Mugs', 'Promotional Drinkware'
    ][i],
    price: getRandomPrice(12, 69),
    originalPrice: getRandomPrice(70, 110),
    image: `https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'mugs',
    description: `Custom printed mugs and drinkware for personal and promotional use. Dishwasher safe with vibrant colors.`,
    inStock: Math.random() > 0.08,
    stockCount: Math.floor(Math.random() * 100) + 10
  })),

  // Promotional Items (25 products)
  ...Array.from({ length: 25 }, (_, i) => ({
    id: generateId(),
    name: [
      'Keychains', 'Pens', 'USB Drives', 'Mouse Pads', 'Calendars',
      'Magnets', 'Buttons', 'Badges', 'Lanyards', 'Wristbands',
      'Tote Bags', 'Canvas Bags', 'Drawstring Bags', 'Backpacks', 'Laptop Bags',
      'Phone Cases', 'PopSockets', 'Stress Balls', 'Fidget Spinners', 'Notebooks',
      'Journals', 'Planners', 'Sticky Notes', 'Bookmarks', 'Coasters'
    ][i],
    price: getRandomPrice(5, 49),
    originalPrice: getRandomPrice(50, 89),
    image: `https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'promotional',
    description: `Promotional items and corporate gifts with custom branding. Perfect for marketing campaigns and events.`,
    inStock: Math.random() > 0.05,
    stockCount: Math.floor(Math.random() * 200) + 25
  })),

  // Packaging & Boxes (15 products)
  ...Array.from({ length: 15 }, (_, i) => ({
    id: generateId(),
    name: [
      'Custom Boxes', 'Shipping Boxes', 'Product Packaging', 'Gift Boxes', 'Food Packaging',
      'Retail Boxes', 'Mailer Boxes', 'Display Boxes', 'Corrugated Boxes', 'Kraft Boxes',
      'White Boxes', 'Colored Boxes', 'Window Boxes', 'Sleeve Boxes', 'Folding Cartons'
    ][i],
    price: getRandomPrice(18, 149),
    originalPrice: getRandomPrice(150, 250),
    image: `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'packaging',
    description: `Custom packaging solutions for products and shipping. Durable materials with professional printing.`,
    inStock: Math.random() > 0.1,
    stockCount: Math.floor(Math.random() * 80) + 8
  })),

  // Signs & Displays (20 products)
  ...Array.from({ length: 20 }, (_, i) => ({
    id: generateId(),
    name: [
      'Yard Signs', 'A-Frame Signs', 'Sandwich Boards', 'Sidewalk Signs', 'Directional Signs',
      'Safety Signs', 'Parking Signs', 'For Sale Signs', 'Open House Signs', 'Real Estate Signs',
      'Event Signs', 'Trade Show Displays', 'Banner Stands', 'Table Tents', 'Counter Displays',
      'Window Clings', 'Door Hangers', 'Hanging Signs', 'Post Signs', 'Construction Signs'
    ][i],
    price: getRandomPrice(25, 199),
    originalPrice: getRandomPrice(200, 350),
    image: `https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'signs',
    description: `Professional signs and displays for business and events. Weather-resistant with vibrant colors.`,
    inStock: Math.random() > 0.08,
    stockCount: Math.floor(Math.random() * 60) + 6
  })),

  // Invitations & Cards (20 products)
  ...Array.from({ length: 20 }, (_, i) => ({
    id: generateId(),
    name: [
      'Wedding Invitations', 'Birthday Invitations', 'Baby Shower Invitations', 'Graduation Invitations', 'Anniversary Cards',
      'Holiday Cards', 'Christmas Cards', 'New Year Cards', 'Valentine Cards', 'Easter Cards',
      'Save the Date Cards', 'RSVP Cards', 'Thank You Cards', 'Sympathy Cards', 'Get Well Cards',
      'Congratulations Cards', 'Retirement Cards', 'Housewarming Cards', 'Business Event Invitations', 'Party Invitations'
    ][i],
    price: getRandomPrice(15, 99),
    originalPrice: getRandomPrice(100, 180),
    image: `https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'invitations',
    description: `Beautiful invitations and greeting cards for special occasions. Premium cardstock with elegant designs.`,
    inStock: Math.random() > 0.05,
    stockCount: Math.floor(Math.random() * 120) + 12
  })),

  // Calendars & Planners (15 products)
  ...Array.from({ length: 15 }, (_, i) => ({
    id: generateId(),
    name: [
      'Wall Calendars', 'Desk Calendars', 'Photo Calendars', 'Custom Calendars', 'Business Planners',
      'Daily Planners', 'Weekly Planners', 'Monthly Planners', 'Academic Planners', 'Wedding Planners',
      'Pocket Calendars', 'Magnetic Calendars', 'Tear-off Calendars', 'Appointment Books', 'Organizers'
    ][i],
    price: getRandomPrice(12, 79),
    originalPrice: getRandomPrice(80, 130),
    image: `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'calendars',
    description: `Custom calendars and planners for organization and promotion. High-quality printing with durable binding.`,
    inStock: Math.random() > 0.1,
    stockCount: Math.floor(Math.random() * 90) + 9
  })),

  // Books & Magazines (15 products)
  ...Array.from({ length: 15 }, (_, i) => ({
    id: generateId(),
    name: [
      'Custom Books', 'Photo Books', 'Coffee Table Books', 'Cookbooks', 'Company Magazines',
      'Newsletters', 'Annual Reports', 'Catalogs', 'Product Guides', 'Training Manuals',
      'Employee Handbooks', 'Policy Manuals', 'Technical Manuals', 'User Guides', 'Instruction Booklets'
    ][i],
    price: getRandomPrice(35, 299),
    originalPrice: getRandomPrice(300, 450),
    image: `https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&crop=focalpoint&fp-x=${Math.random()}&fp-y=${Math.random()}`,
    rating: getRandomRating(),
    reviews: getRandomReviews(),
    category: 'books',
    description: `Professional book and magazine printing services. High-quality paper with perfect binding options.`,
    inStock: Math.random() > 0.15,
    stockCount: Math.floor(Math.random() * 50) + 5
  }))
]

// Export functions to get products
export const getAllProducts = () => allProducts
export const getProductsByCategory = (categoryId) => {
  if (categoryId === 'all') return allProducts
  return allProducts.filter(product => product.category === categoryId)
}
export const getProductById = (id) => allProducts.find(product => product.id === parseInt(id))
export const searchProducts = (query) => {
  return allProducts.filter(product => 
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.description.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase())
  )
}
export const getTotalProductCount = () => allProducts.length

console.log(`Generated ${allProducts.length} products across ${categories.length - 1} categories`)