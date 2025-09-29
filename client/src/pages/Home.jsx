import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShoppingBag, Gift, CheckCircle, Users, Zap, Shield, Heart } from 'lucide-react';
import HorizontalProductSlider from '../components/HorizontalProductSlider_NEW';
import SmartFeaturesShowcase from '../components/SmartFeaturesShowcase';

const Home = () => {
  // Sample product data for sliders
  const businessProducts = [
    {
      id: 1,
      name: 'Premium Business Cards',
      price: 29.99,
      originalPrice: 39.99,
      image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 1250,
      category: 'Business Cards',
      isPopular: true,
      type: 'product'
    },
    {
      id: 2,
      name: 'Smart Billbooks',
      price: 45.99,
      originalPrice: 59.99,
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 432,
      category: 'Business Forms',
      isNew: true,
      type: 'product'
    },
    {
      id: 3,
      name: 'Professional Letterheads',
      price: 24.99,
      originalPrice: 34.99,
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 856,
      category: 'Stationery',
      discount: 30,
      type: 'product'
    },
    {
      id: 4,
      name: 'Corporate Envelopes',
      price: 19.99,
      image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 234,
      category: 'Stationery',
      type: 'product'
    },
    {
      id: 5,
      name: 'Invoice Books',
      price: 35.99,
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 167,
      category: 'Business Forms',
      type: 'product'
    }
  ];

  const marketingProducts = [
    {
      id: 6,
      name: 'Marketing Brochures',
      price: 39.99,
      originalPrice: 49.99,
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 654,
      category: 'Marketing Materials',
      isPopular: true,
      type: 'product'
    },
    {
      id: 7,
      name: 'Promotional Flyers',
      price: 15.99,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 423,
      category: 'Marketing Materials',
      type: 'product'
    },
    {
      id: 8,
      name: 'Event Posters',
      price: 25.99,
      image: 'https://images.unsplash.com/photo-1594736797933-d0bc4d4ba7d8?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 789,
      category: 'Large Format',
      type: 'product'
    },
    {
      id: 9,
      name: 'Vinyl Banners',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 345,
      category: 'Large Format',
      type: 'product'
    },
    {
      id: 10,
      name: 'Product Catalogs',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 234,
      category: 'Marketing Materials',
      type: 'product'
    }
  ];

  const customProducts = [
    {
      id: 11,
      name: 'Custom T-Shirts',
      price: 24.99,
      originalPrice: 34.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 1432,
      category: 'Apparel',
      isPopular: true,
      type: 'product'
    },
    {
      id: 12,
      name: 'Branded Mugs',
      price: 18.99,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 876,
      category: 'Promotional Items',
      type: 'product'
    },
    {
      id: 13,
      name: 'Custom Stickers',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1572635196243-4dd75fbdbd7f?w=400&h=300&fit=crop',
      rating: 4.4,
      reviews: 567,
      category: 'Stickers & Labels',
      type: 'product'
    },
    {
      id: 14,
      name: 'Photo Prints',
      price: 9.99,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 234,
      category: 'Personal Printing',
      type: 'product'
    },
    {
      id: 15,
      name: 'Canvas Prints',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 145,
      category: 'Personal Printing',
      type: 'product'
    }
  ];

  const eventProducts = [
    {
      id: 16,
      name: 'Wedding Invitations',
      price: 49.99,
      originalPrice: 69.99,
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop',
      rating: 4.9,
      reviews: 567,
      category: 'Invitations',
      isPopular: true,
      type: 'product'
    },
    {
      id: 17,
      name: 'Birthday Invitations',
      price: 29.99,
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop',
      rating: 4.6,
      reviews: 234,
      category: 'Invitations',
      type: 'product'
    },
    {
      id: 18,
      name: 'Graduation Announcements',
      price: 34.99,
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 123,
      category: 'Invitations',
      type: 'product'
    },
    {
      id: 19,
      name: 'Event Programs',
      price: 22.99,
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 89,
      category: 'Event Materials',
      type: 'product'
    },
    {
      id: 20,
      name: 'Thank You Cards',
      price: 19.99,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 345,
      category: 'Greeting Cards',
      type: 'product'
    }
  ];
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Create. Print. 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
                  Succeed.
                </span>
              </h1>
              <p className="text-xl mb-8 opacity-90">
                Professional printing solutions with intelligent design tools. 
                Create billbooks, business cards, and more with your logo and info - 
                automatically converted to perfect designs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
                >
                  Start Designing
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center gap-2"
                >
                  Learn More
                  <Gift className="w-5 h-5" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white p-6 rounded-2xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=400&fit=crop"
                  alt="Custom Design Preview"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="mt-4 flex justify-between items-center">
                  <div>
                    <h3 className="text-gray-800 font-semibold">Custom Billbook Design</h3>
                    <p className="text-gray-500">Auto-generated from your info</p>
                  </div>
                  <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    Ready to Print
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose PrintHub?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced printing solutions with intelligent customization for every business need
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Smart Auto-Design</h3>
              <p className="text-gray-600">
                Just add your logo and business info - our AI creates perfect designs 
                for billbooks, forms, and more automatically.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Premium Quality</h3>
              <p className="text-gray-600">
                Professional-grade printing with premium materials. 
                Every product meets the highest quality standards.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Product Customization</h3>
              <p className="text-gray-600">
                Specify pages for billbooks, sizes, quantities, and materials. 
                Each product type has unique customization options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Business Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              <Zap className="inline-block w-8 h-8 text-blue-600 mr-3" />
              Trending Business Essentials
            </h2>
            <p className="text-gray-600">Professional printing solutions for your business needs</p>
          </div>
          <Link 
            to="/category/business" 
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <HorizontalProductSlider products={businessProducts} />
      </section>

      {/* Marketing Materials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              <Star className="inline-block w-8 h-8 text-green-600 mr-3" />
              Marketing Materials
            </h2>
            <p className="text-gray-600">Eye-catching designs to promote your brand effectively</p>
          </div>
          <Link 
            to="/category/marketing" 
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <HorizontalProductSlider products={marketingProducts} />
      </section>

      {/* Custom & Personalized */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              <Heart className="inline-block w-8 h-8 text-red-600 mr-3" />
              Custom & Personalized
            </h2>
            <p className="text-gray-600">Unique products tailored just for you</p>
          </div>
          <Link 
            to="/category/custom" 
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <HorizontalProductSlider products={customProducts} />
      </section>

      {/* Event & Occasions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              <Gift className="inline-block w-8 h-8 text-purple-600 mr-3" />
              Events & Special Occasions
            </h2>
            <p className="text-gray-600">Perfect printing solutions for memorable moments</p>
          </div>
          <Link 
            to="/category/events" 
            className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Link>
        </div>
        <HorizontalProductSlider products={eventProducts} />
      </section>

      {/* Smart Features Showcase */}
      <SmartFeaturesShowcase />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Create Amazing Designs?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Start designing your custom billbooks, business cards, and more with our intelligent auto-design system
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Start Shopping
            </Link>
            <Link
              to="/auth"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
