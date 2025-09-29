import { useState } from 'react'
import { 
  CheckCircle, 
  Award, 
  Users, 
  Truck, 
  Clock, 
  Shield, 
  Star, 
  Mail, 
  Phone, 
  MapPin,
  Heart,
  Globe,
  Printer,
  Target,
  TrendingUp,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  FileText,
  Package,
  CreditCard,
  Settings,
  Headphones,
  AlertCircle,
  Building,
  Zap,
  Palette,
  Edit3
} from 'lucide-react'

const About = () => {
  const [openFaq, setOpenFaq] = useState(null)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: ''
  })

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const handleInputChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    })
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    console.log('Contact form submitted:', contactForm)
    alert('Thank you for your message! We will respond within 2 hours.')
    setContactForm({ name: '', email: '', phone: '', subject: '', message: '', category: '' })
  }

  const companyStats = [
    { icon: <Users className="w-12 h-12" />, number: "50,000+", label: "Happy Customers" },
    { icon: <Printer className="w-12 h-12" />, number: "2M+", label: "Products Printed" },
    { icon: <Globe className="w-12 h-12" />, number: "15", label: "Years Experience" },
    { icon: <Award className="w-12 h-12" />, number: "99.8%", label: "Satisfaction Rate" }
  ]

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b9c0?w=400&h=400&fit=crop&face=facepoint&facepad=4",
      bio: "Visionary leader with 20+ years in printing industry. Founded PrintCraft to democratize professional printing.",
      specialties: ["Leadership", "Strategy", "Innovation"]
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&face=facepoint&facepad=4",
      bio: "Tech innovator responsible for our cutting-edge printing technology and AI-powered design systems.",
      specialties: ["AI/ML", "Systems Architecture", "Innovation"]
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Design",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&face=facepoint&facepad=4",
      bio: "Creative director ensuring every print meets the highest aesthetic and quality standards.",
      specialties: ["Graphic Design", "Typography", "Brand Identity"]
    },
    {
      name: "David Thompson",
      role: "Customer Success Manager",
      image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=400&h=400&fit=crop&face=facepoint&facepad=4",
      bio: "Dedicated to ensuring exceptional customer experience and satisfaction at every touchpoint.",
      specialties: ["Customer Relations", "Process Optimization", "Quality Assurance"]
    }
  ]

  const companyValues = [
    {
      icon: <Star className="w-12 h-12 text-yellow-600" />,
      title: "Excellence",
      description: "We pursue perfection in every print, every design, and every customer interaction. Our commitment to excellence drives continuous innovation and improvement."
    },
    {
      icon: <Heart className="w-12 h-12 text-red-600" />,
      title: "Customer First",
      description: "Your success is our success. We build lasting relationships by understanding your needs and exceeding expectations with personalized service."
    },
    {
      icon: <Lightbulb className="w-12 h-12 text-blue-600" />,
      title: "Innovation",
      description: "We embrace cutting-edge technology and creative solutions to make printing easier, faster, and more accessible for everyone."
    },
    {
      icon: <Shield className="w-12 h-12 text-green-600" />,
      title: "Integrity",
      description: "Transparency, honesty, and ethical business practices form the foundation of every relationship we build and maintain."
    }
  ]

  const faqData = [
    {
      category: "Orders & Printing",
      icon: <Package className="w-6 h-6 text-blue-600" />,
      question: "How long does it take to print and ship my order?",
      answer: "Most orders are printed within 1-3 business days and shipped the same day. Standard shipping takes 3-5 business days, while expedited options are available for faster delivery."
    },
    {
      category: "Design & Files",
      icon: <FileText className="w-6 h-6 text-green-600" />,
      question: "What file formats do you accept for custom designs?",
      answer: "We accept PDF, AI, EPS, PNG, JPG, and PSD files. For best results, provide high-resolution files (300 DPI) with fonts embedded or outlined."
    },
    {
      category: "Pricing & Payment",
      icon: <CreditCard className="w-6 h-6 text-purple-600" />,
      question: "Do you offer bulk discounts for large orders?",
      answer: "Yes! We offer tiered pricing with increasing discounts for larger quantities. Contact our sales team for custom quotes on orders over 1,000 pieces."
    },
    {
      category: "Quality & Materials",
      icon: <Award className="w-6 h-6 text-orange-600" />,
      question: "What paper stocks and materials do you offer?",
      answer: "We offer premium paper stocks including matte, glossy, uncoated, recycled options, and specialty materials like metallic, textured, and eco-friendly alternatives."
    },
    {
      category: "Support & Returns",
      icon: <Headphones className="w-6 h-6 text-pink-600" />,
      question: "What is your return and reprint policy?",
      answer: "We guarantee 100% satisfaction. If you're not happy with your order, we'll reprint it free of charge or provide a full refund within 30 days of delivery."
    }
  ]

  const contactCategories = [
    { value: "", label: "Select inquiry type" },
    { value: "general", label: "General Information" },
    { value: "quote", label: "Custom Quote Request" },
    { value: "support", label: "Technical Support" },
    { value: "quality", label: "Quality Issue" },
    { value: "shipping", label: "Shipping & Delivery" },
    { value: "billing", label: "Billing & Payment" },
    { value: "partnership", label: "Business Partnership" }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About PrintCraft</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            For over 15 years, we've been the trusted partner for businesses and individuals 
            seeking premium printing solutions. Our commitment to quality, innovation, and 
            customer satisfaction has made us an industry leader.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {companyStats.map((stat, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-200">
                <div className="flex justify-center items-center mb-4 text-blue-600 group-hover:text-blue-700">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Features Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose PrintCraft?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience next-generation printing with our revolutionary Smart Auto-Design system
              and intelligent product customization tools.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Smart Auto-Design */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                <Zap className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Smart Auto-Design</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Revolutionary AI-powered design system that automatically creates professional designs 
                from your business information and logo. Perfect billbooks, business cards, and marketing 
                materials generated instantly.
              </p>
            </div>

            {/* Product-Specific Customization */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <Settings className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Smart Customization</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Intelligent product-specific customization options. Billbooks with page selection and 
                business info integration, business cards with personal details, marketing materials 
                with content management.
              </p>
            </div>

            {/* Professional Design Editor */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors">
                <Edit3 className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Design Editor</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Professional design editor with drag-and-drop interface, unlimited colors 
                and fonts, layer management, image uploads, and real-time preview for complete 
                creative control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Our Journey</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <h3 className="text-3xl font-semibold mb-6 text-gray-900">From Vision to Industry Leader</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  PrintCraft began in 2009 with a revolutionary vision: to make professional-quality 
                  printing accessible to everyone, from small startups to Fortune 500 companies. 
                  What started as a small local print shop has evolved into a leading online printing 
                  platform serving customers across the globe.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Our founder, Sarah Johnson, recognized the gap in the market for high-quality, 
                  affordable printing combined with exceptional customer service and fast turnaround times. 
                  Today, we're proud to have helped over 50,000 customers bring their creative visions to life.
                </p>
                <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                  <span className="text-lg font-semibold text-gray-900">15 Years of Continuous Growth & Innovation</span>
                </div>
              </div>
              <div className="text-center">
                <img 
                  src="https://images.unsplash.com/photo-1664382953518-4884c4986169?w=600&h=500&fit=crop&q=80" 
                  alt="PrintCraft modern facility" 
                  className="rounded-xl shadow-2xl w-full"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/600x500/4F46E5/FFFFFF?text=PrintCraft+Facility"
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Meet Our Team</h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
              Our passionate team of experts is dedicated to delivering exceptional printing 
              solutions and outstanding customer experiences every single day.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/400x400/6B7280/FFFFFF?text=" + member.name.split(' ').map(n => n[0]).join('')
                      }}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{member.name}</h3>
                    <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{member.bio}</p>
                    <div>
                      <p className="text-xs text-gray-500 font-medium mb-2">SPECIALTIES</p>
                      <div className="flex flex-wrap gap-1">
                        {member.specialties.map((specialty, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Our Core Values</h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
              These fundamental values guide everything we do and shape our unwavering commitment to excellence.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {companyValues.map((value, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-200 border border-gray-100">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-4 text-gray-900">{value.title}</h3>
                      <p className="text-gray-600 leading-relaxed text-lg">{value.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
              Find comprehensive answers to the most common questions about our printing services, 
              processes, and policies. Can't find what you're looking for? Contact us!
            </p>
            
            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
                  <button
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onClick={() => toggleFaq(index)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {faq.icon}
                      </div>
                      <div className="flex-grow">
                        <span className="text-xs text-blue-600 font-bold uppercase tracking-wide mb-1 block">
                          {faq.category}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900 leading-tight">{faq.question}</h3>
                      </div>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {openFaq === index ? 
                        <ChevronUp className="w-6 h-6 text-gray-400" /> : 
                        <ChevronDown className="w-6 h-6 text-gray-400" />
                      }
                    </div>
                  </button>
                  {openFaq === index && (
                    <div className="px-8 pb-6 pt-2 bg-gray-50 border-t border-gray-100">
                      <p className="text-gray-700 leading-relaxed pl-12 text-base">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Get in Touch</h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
              Have a question not covered in our FAQ? Need a custom quote? Our expert team is here to help! 
              Send us a message and we'll respond within 2 hours during business hours.
            </p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                <h3 className="text-2xl font-bold mb-8 flex items-center">
                  <Send className="w-6 h-6 mr-3 text-blue-600" />
                  Send us a Message
                </h3>
                
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={contactForm.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={contactForm.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={contactForm.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                        Inquiry Type *
                      </label>
                      <select
                        id="category"
                        name="category"
                        required
                        value={contactForm.category}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      >
                        {contactCategories.map((cat) => (
                          <option key={cat.value} value={cat.value}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={contactForm.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="Brief description of your inquiry"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows="6"
                      value={contactForm.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-vertical"
                      placeholder="Please provide details about your inquiry..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div className="bg-blue-50 rounded-xl p-8">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Phone className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Phone</p>
                        <p className="text-gray-600">1-800-PRINTCRAFT</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Mail className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Email</p>
                        <p className="text-gray-600">hello@printcraft.com</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <MapPin className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Address</p>
                        <p className="text-gray-600">123 Print Street, Design City, DC 12345</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Clock className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Business Hours</p>
                        <p className="text-gray-600">Mon-Fri: 8AM-8PM EST<br />Sat-Sun: 10AM-6PM EST</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-xl p-8">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Response Times</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <span className="font-medium">General Inquiries:</span>
                        <span className="text-gray-600 ml-2">Within 2 hours</span>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <span className="font-medium">Quotes:</span>
                        <span className="text-gray-600 ml-2">Within 30 minutes</span>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                      <div>
                        <span className="font-medium">Technical Issues:</span>
                        <span className="text-gray-600 ml-2">Priority support</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join over 50,000 satisfied customers who trust PrintCraft for all their printing needs. 
            Experience the difference quality and service make.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/products" 
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              <Printer className="w-5 h-5 mr-2" />
              Browse Products
            </a>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Get Custom Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About