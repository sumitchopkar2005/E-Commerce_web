import { Link } from 'react-router-dom'
import { ArrowRight, Star, ShoppingBag, Truck, Shield, Phone, Award, Users, CheckCircle, Zap, Camera, Palette } from 'lucide-react'

const Home = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Business Cards",
      price: 29.99,
      originalPrice: 39.99,
      image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=400&h=300&fit=crop",
      rating: 4.8,
      reviews: 124,
      category: "Business Cards"
    },
    {
      id: 2,
      name: "Marketing Brochure",
      price: 49.99,
      originalPrice: 69.99,
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
      rating: 4.9,
      reviews: 89,
      category: "Brochures"
    },
    {
      id: 3,
      name: "Custom Banner",
      price: 79.99,
      originalPrice: 99.99,
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=300&fit=crop",
      rating: 4.7,
      reviews: 156,
      category: "Banners"
    },
    {
      id: 4,
      name: "Logo Stickers Pack",
      price: 19.99,
      originalPrice: 24.99,
      image: "https://images.unsplash.com/photo-1572635196243-4dd75fbdbd7f?w=400&h=300&fit=crop",
      rating: 4.6,
      reviews: 203,
      category: "Stickers"
    }
  ]

  const categories = [
    {
      name: "Business Cards",
      image: "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=400&h=250&fit=crop",
      count: "150+ designs"
    },
    {
      name: "Brochures",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=250&fit=crop",
      count: "80+ templates"
    },
    {
      name: "Banners",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=250&fit=crop",
      count: "60+ sizes"
    },
    {
      name: "Stickers",
      image: "https://images.unsplash.com/photo-1572635196243-4dd75fbdbd7f?w=400&h=250&fit=crop",
      count: "200+ styles"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white py-20 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-300 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-pink-300 rounded-full opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-300 rounded-full opacity-20 animate-pulse delay-2000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
                <Award className="w-4 h-4 mr-2 text-yellow-300" />
                <span className="text-sm font-medium">15+ Years of Excellence</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Bring Your Ideas to
                <span className="block text-yellow-300 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  Print
                </span>
              </h1>
              <p className="text-xl text-gray-100 max-w-lg leading-relaxed">
                Professional printing services for all your business and personal needs. 
                High quality, fast delivery, and competitive prices guaranteed.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center bg-white/10 rounded-full px-3 py-1">
                  <Users className="w-4 h-4 mr-2" />
                  <span>50K+ Happy Customers</span>
                </div>
                <div className="flex items-center bg-white/10 rounded-full px-3 py-1">
                  <Star className="w-4 h-4 mr-2 text-yellow-300" />
                  <span>4.9/5 Rating</span>
                </div>
                <div className="flex items-center bg-white/10 rounded-full px-3 py-1">
                  <Zap className="w-4 h-4 mr-2 text-green-300" />
                  <span>24hr Delivery</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/products"
                  className="group inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-100 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105"
                >
                  Learn More
                </Link>
              </div>
            </div>
            
            {/* Hero Images Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative group">
                    <img
                      src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop&q=80"
                      alt="Professional Printing Services"
                      className="w-full h-48 object-cover rounded-xl shadow-2xl transform rotate-3 group-hover:rotate-1 transition-all duration-500 hover:scale-105"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=Printing+Services"
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                  </div>
                  <div className="relative group">
                    <img
                      src="https://images.unsplash.com/photo-1664382953518-4884c4986169?w=300&h=150&fit=crop&q=80"
                      alt="Modern Printing Equipment"
                      className="w-full h-36 object-cover rounded-xl shadow-xl transform -rotate-2 group-hover:rotate-0 transition-all duration-500 hover:scale-105"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x150/7C3AED/FFFFFF?text=Equipment"
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="relative group">
                    <img
                      src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=150&fit=crop&q=80"
                      alt="Quality Print Products"
                      className="w-full h-36 object-cover rounded-xl shadow-xl transform -rotate-1 group-hover:rotate-1 transition-all duration-500 hover:scale-105"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x150/059669/FFFFFF?text=Quality+Products"
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                  </div>
                  <div className="relative group">
                    <img
                      src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=300&h=200&fit=crop&q=80"
                      alt="Business Cards and Materials"
                      className="w-full h-48 object-cover rounded-xl shadow-2xl transform rotate-2 group-hover:rotate-0 transition-all duration-500 hover:scale-105"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x200/DC2626/FFFFFF?text=Business+Cards"
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-yellow-300 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold animate-bounce">
                Best Quality!
              </div>
              <div className="absolute -bottom-4 -left-4 bg-green-400 text-green-900 px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                Fast Delivery
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">50K+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">500K+</div>
              <div className="text-gray-600">Products Printed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">4.9★</div>
              <div className="text-gray-600">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose PrintCraft?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to delivering exceptional printing services with unmatched quality and service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group text-center">
              <div className="relative mb-6">
                <div className="bg-blue-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-200">
                  <Truck className="h-10 w-10 text-blue-600" />
                </div>
                <div className="absolute -top-2 -right-2 bg-green-400 w-6 h-6 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Lightning Fast Delivery</h3>
              <p className="text-gray-600 leading-relaxed">
                Express printing with same-day and next-day delivery options. 
                Track your order in real-time from print to delivery.
              </p>
            </div>

            <div className="group text-center">
              <div className="relative mb-6">
                <div className="bg-green-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 group-hover:bg-green-200">
                  <Shield className="h-10 w-10 text-green-600" />
                </div>
                <div className="absolute -top-2 -right-2 bg-yellow-400 w-6 h-6 rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">Premium Quality Guarantee</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional-grade materials and cutting-edge printing technology. 
                100% satisfaction guaranteed or your money back.
              </p>
            </div>

            <div className="group text-center">
              <div className="relative mb-6">
                <div className="bg-purple-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 group-hover:bg-purple-200">
                  <Phone className="h-10 w-10 text-purple-600" />
                </div>
                <div className="absolute -top-2 -right-2 bg-blue-400 w-6 h-6 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900">24/7 Expert Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Dedicated customer service team available around the clock. 
                Get instant help with design, ordering, and technical questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our comprehensive range of professional printing services
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/products?category=${category.name.toLowerCase().replace(' ', '-')}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/400x250/4F46E5/FFFFFF?text=${encodeURIComponent(category.name)}`
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-300 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm opacity-90 mb-3">{category.count}</p>
                    <div className="flex items-center text-sm font-medium">
                      <span>Explore Now</span>
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our most popular printing services loved by thousands of customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:scale-105">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/400x300/4F46E5/FFFFFF?text=${encodeURIComponent(product.name)}`
                    }}
                  />
                  <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
                    Sale
                  </div>
                  <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs">
                    {product.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-gray-200'}`} 
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">({product.reviews})</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">${product.price}</span>
                      <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                    </div>
                    <Link
                      to={`/products/${product.id}`}
                      className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors group-hover:scale-110 transform"
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Simple 3-step process to get your professional prints delivered
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="relative mb-8">
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                  <Palette className="h-10 w-10 text-blue-600" />
                </div>
                <div className="absolute -top-2 -right-2 bg-yellow-400 w-8 h-8 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-900">1</span>
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Design & Upload</h3>
              <p className="text-blue-100 leading-relaxed">
                Upload your designs or use our professional design tools. 
                Our experts can help create the perfect layout for your needs.
              </p>
            </div>

            <div className="text-center">
              <div className="relative mb-8">
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                  <Camera className="h-10 w-10 text-blue-600" />
                </div>
                <div className="absolute -top-2 -right-2 bg-yellow-400 w-8 h-8 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-900">2</span>
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Preview & Print</h3>
              <p className="text-blue-100 leading-relaxed">
                Review your design with our advanced preview system. 
                We'll print using premium materials and latest technology.
              </p>
            </div>

            <div className="text-center">
              <div className="relative mb-8">
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                  <Truck className="h-10 w-10 text-blue-600" />
                </div>
                <div className="absolute -top-2 -right-2 bg-yellow-400 w-8 h-8 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-900">3</span>
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Fast Delivery</h3>
              <p className="text-blue-100 leading-relaxed">
                Receive your high-quality prints quickly and securely. 
                Track your order every step of the way to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Bring Your Ideas to Life?</h2>
          <p className="text-xl mb-8 text-blue-100 leading-relaxed">
            Join thousands of satisfied customers who trust PrintCraft for their printing needs. 
            Start your project today and experience the difference quality makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home