import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Simple Test Components
const SimpleHome = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        🎉 PrintCraft E-Commerce
      </h1>
      <p className="text-gray-600 mb-6">
        Welcome to our advanced template-based design platform!
      </p>
      <div className="space-y-3">
        <div className="bg-blue-50 p-3 rounded">
          <span className="text-blue-700 font-medium">✓ React App Working</span>
        </div>
        <div className="bg-green-50 p-3 rounded">
          <span className="text-green-700 font-medium">✓ Routing Working</span>
        </div>
        <div className="bg-purple-50 p-3 rounded">
          <span className="text-purple-700 font-medium">✓ Tailwind Working</span>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-6">
        Server running on localhost:5173
      </p>
    </div>
  </div>
)

const SimpleProducts = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="bg-white p-8 rounded-lg shadow-lg text-center">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Products Page</h1>
      <p className="text-gray-600">Products component is working!</p>
    </div>
  </div>
)

const SimpleApp = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<SimpleHome />} />
          <Route path="/products" element={<SimpleProducts />} />
        </Routes>
      </div>
    </Router>
  )
}

export default SimpleApp