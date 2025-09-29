import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Palette, 
  Brain, 
  Wand2, 
  Sparkles, 
  Target, 
  BarChart3, 
  Cpu,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import SmartBadge from './SmartBadge';

const SmartFeaturesShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const smartFeatures = [
    {
      icon: Brain,
      title: "AI-Powered Design Intelligence",
      description: "Our advanced AI analyzes your business information and automatically creates perfect designs tailored to your industry and brand.",
      features: [
        "Automatic logo placement and sizing",
        "Smart color scheme generation",
        "Industry-specific layouts",
        "Brand consistency across products"
      ],
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: Wand2,
      title: "Smart Auto-Customization",
      description: "Just add your details once - our system automatically adapts designs for billbooks, business cards, letterheads, and more.",
      features: [
        "One-click information propagation",
        "Automatic format adjustment",
        "Smart field mapping",
        "Dynamic content generation"
      ],
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: Target,
      title: "Intelligent Product Recommendations",
      description: "Get personalized product suggestions based on your business type, previous orders, and current design preferences.",
      features: [
        "Business-type specific suggestions",
        "Usage pattern analysis",
        "Complementary product recommendations",
        "Seasonal and trend-based suggestions"
      ],
      color: "from-green-500 to-blue-500"
    },
    {
      icon: BarChart3,
      title: "Smart Analytics & Insights",
      description: "Track your design performance and get insights on what works best for your business and industry.",
      features: [
        "Design performance metrics",
        "A/B testing capabilities",
        "Industry benchmarking",
        "ROI tracking and reporting"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % smartFeatures.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <SmartBadge 
              text="AI Technology" 
              icon={Cpu} 
              variant="primary" 
              size="md"
              className="mr-4" 
            />
            <SmartBadge 
              text="Smart Features" 
              icon={Sparkles} 
              variant="secondary" 
              size="md" 
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Experience the Future of 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Smart Printing
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our intelligent platform combines artificial intelligence with professional design 
            expertise to create stunning, personalized printing solutions automatically.
          </p>
        </div>

        {/* Interactive Features Display */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Feature Navigation */}
          <div className="space-y-6">
            {smartFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const isActive = index === activeFeature;
              
              return (
                <div
                  key={index}
                  className={`
                    p-6 rounded-2xl cursor-pointer transition-all duration-500
                    ${isActive 
                      ? 'bg-white shadow-2xl scale-105 border-2 border-blue-200' 
                      : 'bg-white/50 hover:bg-white hover:shadow-lg'
                    }
                  `}
                  onClick={() => setActiveFeature(index)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`
                      p-3 rounded-xl bg-gradient-to-r ${feature.color}
                      ${isActive ? 'scale-110 shadow-lg' : ''}
                      transition-all duration-300
                    `}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`
                        text-xl font-bold mb-2 transition-colors duration-300
                        ${isActive ? 'text-gray-900' : 'text-gray-700'}
                      `}>
                        {feature.title}
                      </h3>
                      <p className={`
                        transition-colors duration-300 mb-4
                        ${isActive ? 'text-gray-600' : 'text-gray-500'}
                      `}>
                        {feature.description}
                      </p>
                      
                      {/* Feature List - Only show for active feature */}
                      {isActive && (
                        <ul className="space-y-2 animate-fadeIn">
                          {feature.features.map((item, idx) => (
                            <li key={idx} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {isActive && (
                      <ArrowRight className="w-5 h-5 text-blue-600 animate-bounce" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Visual Demo Area */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-8 text-white relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-y-12"></div>
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <SmartBadge 
                    text="Live Demo" 
                    icon={Sparkles} 
                    variant="accent" 
                    size="sm" 
                  />
                </div>
                
                <h3 className="text-2xl font-bold mb-4">
                  {smartFeatures[activeFeature].title}
                </h3>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
                  <div className="flex items-center mb-4">
                    <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  
                  {/* Dynamic Demo Content */}
                  <div className="space-y-3">
                    {smartFeatures[activeFeature].features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-blue-300 rounded-full mr-3 animate-pulse"></div>
                        <span className="opacity-90">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm">
                    <Cpu className="w-4 h-4 mr-2 animate-spin" />
                    AI Processing Active
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-80 animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-80 animate-float-delay"></div>
          </div>
        </div>
        
        {/* Progress Indicators */}
        <div className="flex justify-center mt-12 space-x-2">
          {smartFeatures.map((_, index) => (
            <button
              key={index}
              className={`
                w-3 h-3 rounded-full transition-all duration-300
                ${index === activeFeature 
                  ? 'bg-blue-600 w-8' 
                  : 'bg-gray-300 hover:bg-gray-400'
                }
              `}
              onClick={() => setActiveFeature(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SmartFeaturesShowcase;