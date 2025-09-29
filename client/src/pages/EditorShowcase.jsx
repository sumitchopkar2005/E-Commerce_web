import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Palette, 
  Type, 
  Image, 
  Layers, 
  Download, 
  Undo, 
  ZoomIn,
  MousePointer,
  Square,
  Circle,
  ArrowRight
} from 'lucide-react';

const EditorShowcase = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="h-12 w-12 text-purple-600 mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Modern Design Editor
            </h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Professional-grade design tools with an intuitive interface. Create stunning designs for business cards, 
            t-shirts, mugs, invitations and more with our modern editor.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/products"
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center text-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Designing
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link
              to="/editor"
              className="bg-white text-gray-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 border-2 border-gray-200 transition-all duration-200 flex items-center text-lg"
            >
              Try Demo Editor
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-purple-100 p-3 rounded-lg w-fit mb-4">
              <Palette className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Professional Tools</h3>
            <p className="text-gray-600">Advanced design tools including layers, alignment, color palettes, and modern fonts.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 p-3 rounded-lg w-fit mb-4">
              <Type className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Rich Text Editing</h3>
            <p className="text-gray-600">Double-click text editing, modern fonts, styling options, and real-time preview.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-green-100 p-3 rounded-lg w-fit mb-4">
              <Image className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Image Upload</h3>
            <p className="text-gray-600">Drag & drop images, automatic scaling, and smart positioning with visual feedback.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-orange-100 p-3 rounded-lg w-fit mb-4">
              <Layers className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Layer Management</h3>
            <p className="text-gray-600">Organize objects with layers, bring to front/back, lock objects, and more.</p>
          </div>
        </div>

        {/* Advanced Features */}
        <div className="bg-white rounded-xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Advanced Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Undo className="h-8 w-8 text-indigo-600 mr-4" />
              <div>
                <h4 className="font-semibold">Undo/Redo</h4>
                <p className="text-sm text-gray-600">50-step history</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <ZoomIn className="h-8 w-8 text-indigo-600 mr-4" />
              <div>
                <h4 className="font-semibold">Zoom Controls</h4>
                <p className="text-sm text-gray-600">10% to 300% zoom</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <MousePointer className="h-8 w-8 text-indigo-600 mr-4" />
              <div>
                <h4 className="font-semibold">Smart Selection</h4>
                <p className="text-sm text-gray-600">Precise object control</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Square className="h-8 w-8 text-indigo-600 mr-4" />
              <div>
                <h4 className="font-semibold">Shape Tools</h4>
                <p className="text-sm text-gray-600">Rectangles & circles</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Download className="h-8 w-8 text-indigo-600 mr-4" />
              <div>
                <h4 className="font-semibold">Export Options</h4>
                <p className="text-sm text-gray-600">High-quality PNG/JPG</p>
              </div>
            </div>

            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Sparkles className="h-8 w-8 text-indigo-600 mr-4" />
              <div>
                <h4 className="font-semibold">Templates</h4>
                <p className="text-sm text-gray-600">Professional designs</p>
              </div>
            </div>
          </div>
        </div>

        {/* Template Categories */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Design Templates</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'Business Cards', emoji: '💼', count: '15+' },
              { name: 'T-Shirts', emoji: '👕', count: '12+' },
              { name: 'Mugs', emoji: '☕', count: '8+' },
              { name: 'Invitations', emoji: '💌', count: '10+' },
              { name: 'Greeting Cards', emoji: '🎉', count: '14+' },
              { name: 'Bill Books', emoji: '📄', count: '6+' }
            ].map((category) => (
              <div key={category.name} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="text-4xl mb-3">{category.emoji}</div>
                <h3 className="font-semibold text-gray-800 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.count} templates</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Something Amazing?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users creating professional designs with our modern editor.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/products"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Browse Products
            </Link>
            <Link
              to="/products/1"
              className="bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-800 transition-colors flex items-center"
            >
              Try Editor Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorShowcase;