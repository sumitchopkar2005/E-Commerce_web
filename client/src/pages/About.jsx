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
  Palette,
  Camera,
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
  DollarSign,
  Leaf
} from 'lucide-react'

const About = () => {
  const [activeTab, setActiveTab] = useState('story')
  const [openFaq, setOpenFaq] = useState(null)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'general'
  })

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    alert(`Thank you ${contactForm.name}! We'll get back to you within 24 hours.`)
    setContactForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      category: 'general'
    })
  }

  const handleInputChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    })
  }

  // 15 FAQ Data with comprehensive coverage
  const faqData = [
    {
      icon: <Package className="w-5 h-5 text-blue-600" />,
      category: "Products & Services",
      question: "What types of printing services do you offer?",
      answer: "We offer a comprehensive range of printing services including business cards, brochures, flyers, banners, posters, stickers, letterheads, envelopes, catalogs, booklets, greeting cards, invitations, door hangers, postcards, and custom promotional materials. All products are available in various sizes, materials, and premium finishing options."
    },
    {
      icon: <Clock className="w-5 h-5 text-green-600" />,
      category: "Turnaround & Speed",
      question: "How fast can you complete my printing order?",
      answer: "Our standard turnaround time is 2-3 business days for most products. We also offer same-day and next-day rush services for urgent orders (additional fees apply). Large format items like banners typically take 3-5 business days. Business cards can be ready in 24 hours with our express service."
    },
    {
      icon: <CreditCard className="w-5 h-5 text-purple-600" />,
      category: "Pricing & Payments",
      question: "What are your pricing structures and accepted payment methods?",
      answer: "Our pricing is based on quantity, size, material, and finishing options. We offer significant bulk discounts starting at 500+ pieces. We accept all major credit cards, PayPal, Apple Pay, Google Pay, bank transfers, and offer net-30 terms for approved business accounts. Get instant quotes on our website."
    },
    {
      icon: <Palette className="w-5 h-5 text-orange-600" />,
      category: "Design Services",
      question: "Do you provide professional design services?",
      answer: "Yes! Our award-winning design team offers complete design services from concept to completion. We provide free basic design consultations, professional logo design, branding packages, and full creative services. We also offer design templates and an intuitive online design tool for DIY projects."
    },
    {
      icon: <FileText className="w-5 h-5 text-red-600" />,
      category: "File Requirements",
      question: "What file formats do you accept and what are the requirements?",
      answer: "We accept PDF (preferred), AI, PSD, EPS, JPG, PNG, and TIFF files. For best results, provide high-resolution files (300 DPI minimum) in CMYK color mode with 0.125\" bleed. We offer free file reviews, color correction, and can help optimize your files for printing."
    },
    {
      icon: <Settings className="w-5 h-5 text-indigo-600" />,
      category: "Materials & Finishes",
      question: "What paper stocks and finishing options are available?",
      answer: "We offer premium materials including various paper stocks (matte, gloss, linen, recycled, textured), cardstocks from 14pt to 32pt, synthetic materials, and specialty papers. Finishing options include UV coating, aqueous coating, lamination, embossing, debossing, foil stamping, die-cutting, and professional binding services."
    },
    {
      icon: <Truck className="w-5 h-5 text-blue-600" />,
      category: "Shipping & Delivery",
      question: "Do you ship internationally and what are the shipping options?",
      answer: "Yes, we ship worldwide! Domestic options include standard ground (3-5 days), expedited (2-3 days), and overnight delivery. International shipping available to 180+ countries with tracking. Free shipping on orders over $75 within the US. All orders include tracking and insurance."
    },
    {
      icon: <Shield className="w-5 h-5 text-green-600" />,
      category: "Quality & Satisfaction",
      question: "What if I'm not satisfied with the quality of my order?",
      answer: "We offer a 100% satisfaction guarantee. If you're not completely satisfied with the quality, contact us within 7 days of delivery. We'll reprint your order at no charge or provide a full refund. All products undergo rigorous quality control before shipping."
    },
    {
      icon: <AlertCircle className="w-5 h-5 text-yellow-600" />,
      category: "Order Issues & Support",
      question: "What happens if there's an error in my order or files?",
      answer: "If there's an error on our end, we'll immediately reprint and expedite shipping at no cost. If the error is in your submitted files, our prepress team will contact you before printing to confirm corrections. We provide free digital proofs for orders over $100 and offer physical proofs for critical projects."
    },
    {
      icon: <Building className="w-5 h-5 text-purple-600" />,
      category: "Business Accounts",
      question: "Do you offer business accounts and volume pricing?",
      answer: "Absolutely! We offer business accounts with special pricing, net payment terms, dedicated account managers, and priority processing. Volume discounts start at 250+ pieces with additional savings for larger quantities. Corporate accounts get access to our B2B portal and custom pricing structures."
    },
    {
      icon: <Leaf className="w-5 h-5 text-green-600" />,
      category: "Environmental Impact",
      question: "Are your printing practices environmentally responsible?",
      answer: "Yes! We're committed to sustainable printing. We use eco-friendly soy-based inks, recycled papers, FSC-certified materials, and follow green printing practices. Our facility is powered by renewable energy, and we offer carbon-neutral shipping options. We're actively working to minimize our environmental footprint."
    },
    {
      icon: <Headphones className="w-5 h-5 text-blue-600" />,
      category: "Customer Support",
      question: "How can I track my order and get customer support?",
      answer: "Track your order anytime on our website using your order number. Our customer support team is available 24/7 via phone (1-800-PRINTCRAFT), email, and live chat. We provide real-time email notifications at each stage of production and shipping, plus SMS tracking updates."
    },
    {
      icon: <Camera className="w-5 h-5 text-indigo-600" />,
      category: "Proofing Process",
      question: "Can I see a proof before my order goes to print?",
      answer: "Yes! We provide free digital proofs for all orders, allowing you to review colors, layout, and text before printing. For critical projects, we offer physical proofs for a small fee. Our online proofing system lets you approve, reject, or request changes easily. No job prints without your approval."
    },
    {
      icon: <DollarSign className="w-5 h-5 text-green-600" />,
      category: "Special Services",
      question: "Do you offer premium finishes like foil stamping and embossing?",
      answer: "Yes! We specialize in premium finishing services including gold/silver foil stamping, raised embossing, debossing, spot UV coating, silk screen printing, and custom die-cutting. These luxury finishes add an elegant, professional touch that makes your prints stand out. Contact us for pricing and samples."
    },
    {
      icon: <MessageCircle className="w-5 h-5 text-orange-600" />,
      category: "Getting Started",
      question: "I'm new to professional printing. How do I begin my first order?",
      answer: "Welcome! Start by browsing our product catalog or contact our expert team for a free consultation. We'll guide you through file requirements, material recommendations, and design options. Our specialists help you choose the best products for your goals and budget. We make professional printing simple and stress-free!"
    }
  ]

  const contactCategories = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'quote', label: 'Request Quote' },
    { value: 'design', label: 'Design Services' },
    { value: 'support', label: 'Technical Support' },
    { value: 'complaint', label: 'Issue/Complaint' },
    { value: 'partnership', label: 'Business Partnership' },
    { value: 'wholesale', label: 'Wholesale Inquiry' },
    { value: 'media', label: 'Press/Media' }
  ]

  const companyStats = [
    { number: "50,000+", label: "Happy Customers", icon: <Users className="w-8 h-8" /> },
    { number: "500K+", label: "Products Printed", icon: <Printer className="w-8 h-8" /> },
    { number: "15+", label: "Years Experience", icon: <Award className="w-8 h-8" /> },
    { number: "99.8%", label: "Satisfaction Rate", icon: <Star className="w-8 h-8" /> }
  ]

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=300&h=300&fit=crop&crop=face",
      bio: "15+ years in printing industry. Passionate about quality, innovation, and customer success.",
      specialties: ["Business Strategy", "Customer Relations", "Industry Innovation"]
    },
    {
      name: "Michael Chen",
      role: "Head of Design",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      bio: "Award-winning designer specializing in brand identity and visual communication solutions.",
      specialties: ["Graphic Design", "Brand Identity", "Creative Direction"]
    },
    {
      name: "Emily Rodriguez",
      role: "Operations Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      bio: "Operations expert ensuring seamless production workflows and on-time delivery.",
      specialties: ["Production Management", "Quality Control", "Process Optimization"]
    },
    {
      name: "David Park",
      role: "Technical Director",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      bio: "Technology specialist maintaining cutting-edge printing equipment and processes.",
      specialties: ["Print Technology", "Equipment Management", "Technical Innovation"]
    }
  ]

  const companyValues = [
    {
      icon: <Shield className="w-12 h-12 text-blue-600" />,
      title: "Quality First",
      description: "We never compromise on quality. Every product undergoes rigorous quality control to ensure it exceeds your expectations and industry standards."
    },
    {
      icon: <Heart className="w-12 h-12 text-red-600" />,
      title: "Customer Success",
      description: "Your success drives everything we do. We're committed to helping you achieve your goals through exceptional products and personalized service."
    },
    {
      icon: <Lightbulb className="w-12 h-12 text-yellow-600" />,
      title: "Innovation",
      description: "We continuously invest in new technologies and processes to provide cutting-edge printing solutions that keep you ahead of the competition."
    },
    {
      icon: <Leaf className="w-12 h-12 text-green-600" />,
      title: "Sustainability",
      description: "Environmental responsibility is core to our mission. We use sustainable materials and eco-friendly processes to protect our planet."
    }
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
          
          {/* Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {[
              { id: 'story', label: 'Our Story', icon: <Target className="w-4 h-4" /> },
              { id: 'team', label: 'Our Team', icon: <Users className="w-4 h-4" /> },
              { id: 'values', label: 'Our Values', icon: <Heart className="w-4 h-4" /> },
              { id: 'faq', label: 'FAQ (15)', icon: <MessageCircle className="w-4 h-4" /> },
              { id: 'contact', label: 'Contact Us', icon: <Send className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  activeTab === tab.id 
                    ? 'bg-white text-blue-900 shadow-lg transform scale-105' 
                    : 'bg-blue-700 hover:bg-blue-600 hover:scale-105'
                }`}
              >
                {tab.icon}
                <span className="ml-2">{tab.label}</span>
              </button>
            ))}
          </div>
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

      {/* Tab Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          
          {/* Our Story Tab */}
          {activeTab === 'story' && (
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

              {/* Company Timeline */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-3xl font-semibold text-center mb-12">Major Milestones</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    { year: "2009", event: "PrintCraft founded with revolutionary vision", highlight: true },
                    { year: "2012", event: "Launched online platform, nationwide expansion" },
                    { year: "2015", event: "Introduced eco-friendly printing solutions" },
                    { year: "2018", event: "Reached 25,000+ satisfied customers milestone" },
                    { year: "2021", event: "International expansion with global shipping" },
                    { year: "2024", event: "Celebrating 15 years with 50K+ customers" }
                  ].map((milestone, index) => (
                    <div key={index} className="text-center p-6 rounded-lg bg-gray-50 hover:bg-blue-50 transition-colors">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                        milestone.highlight ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600'
                      }`}>
                        <span className="font-bold text-lg">{milestone.year}</span>
                      </div>
                      <p className="text-gray-700 font-medium leading-relaxed">{milestone.event}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Our Team Tab */}
          {activeTab === 'team' && (
            <div className="max-w-7xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Meet Our Expert Team</h2>
              <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
                Our success is built on the expertise, passion, and dedication of our talented team. 
                Meet the industry professionals who make PrintCraft exceptional.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {teamMembers.map((member, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-200">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-28 h-28 rounded-full mx-auto mb-6 object-cover shadow-md"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/112x112/4F46E5/FFFFFF?text=" + member.name.charAt(0)
                      }}
                    />
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{member.name}</h3>
                    <p className="text-blue-600 font-semibold mb-4">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{member.bio}</p>
                    <div className="border-t pt-4">
                      <p className="text-xs text-gray-500 font-medium mb-2">SPECIALTIES</p>
                      <div className="flex flex-wrap gap-1 justify-center">
                        {member.specialties.map((specialty, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Our Values Tab */}
          {activeTab === 'values' && (
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Our Core Values</h2>
              <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
                These fundamental values guide everything we do and shape our unwavering commitment to excellence.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {companyValues.map((value, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-200">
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
          )}

          {/* FAQ Tab */}
          {activeTab === 'faq' && (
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
              
              <div className="text-center mt-12">
                <p className="text-gray-600 mb-4">Still have questions?</p>
                <button 
                  onClick={() => setActiveTab('contact')}
                  className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contact Our Experts
                </button>
              </div>
            </div>
          )}

          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">Get in Touch</h2>
              <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
                Have a question not covered in our FAQ? Need a custom quote? Our expert team is here to help! 
                Send us a message and we'll respond within 2 hours during business hours.
              </p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Advanced Contact Form */}
                <div className="bg-white rounded-xl shadow-lg p-8">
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical transition-colors"
                        placeholder="Please provide detailed information about your project, questions, or requirements..."
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center text-lg"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </button>
                    
                    <p className="text-sm text-gray-500 text-center">
                      * We typically respond within 2 hours during business hours
                    </p>
                  </form>
                </div>

                {/* Contact Information */}
                <div className="space-y-8">
                  {/* Primary Contact Info */}
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-xl p-8">
                    <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <Phone className="w-6 h-6 mt-1 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-lg">Phone Support</div>
                          <div className="opacity-90">1-800-PRINTCRAFT</div>
                          <div className="opacity-90">(1-800-774-6827)</div>
                          <div className="text-sm opacity-75 mt-1">Available 24/7</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <Mail className="w-6 h-6 mt-1 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-lg">Email Support</div>
                          <div className="opacity-90">hello@printcraft.com</div>
                          <div className="opacity-90">support@printcraft.com</div>
                          <div className="text-sm opacity-75 mt-1">Response within 2 hours</div>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <MapPin className="w-6 h-6 mt-1 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-lg">Headquarters</div>
                          <div className="opacity-90">123 Print Street</div>
                          <div className="opacity-90">New York, NY 10001</div>
                          <div className="text-sm opacity-75 mt-1">Visitors welcome by appointment</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="bg-white rounded-xl shadow-lg p-8">
                    <h4 className="text-xl font-bold mb-6 flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-blue-600" />
                      Business Hours
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Monday - Friday</span>
                        <span className="text-gray-600">8:00 AM - 8:00 PM EST</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Saturday</span>
                        <span className="text-gray-600">9:00 AM - 6:00 PM EST</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Sunday</span>
                        <span className="text-gray-600">10:00 AM - 4:00 PM EST</span>
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center text-green-700">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        <span className="font-semibold">24/7 Online Support & Order Tracking</span>
                      </div>
                    </div>
                  </div>

                  {/* Response Promise */}
                  <div className="bg-white rounded-xl shadow-lg p-8">
                    <h4 className="text-xl font-bold mb-6 flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-green-600" />
                      Our Response Promise
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                        <div>
                          <span className="font-medium">Email Inquiries:</span>
                          <span className="text-gray-600 ml-2">Response within 2 hours</span>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                        <div>
                          <span className="font-medium">Phone Calls:</span>
                          <span className="text-gray-600 ml-2">Immediate assistance</span>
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
          )}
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
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8">
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span className="text-lg font-medium">1-800-PRINTCRAFT</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span className="text-lg font-medium">hello@printcraft.com</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/products" 
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              <Printer className="w-5 h-5 mr-2" />
              Browse Products
            </a>
            <button
              onClick={() => setActiveTab('contact')}
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center"
            >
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