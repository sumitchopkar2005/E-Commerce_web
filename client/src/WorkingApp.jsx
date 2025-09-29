import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'

// Create a mock auth hook that doesn't use Firebase
const useMockAuth = () => {
  // Mock implementation that doesn't break the app
  return null
}

// Simplified components without Firebase dependencies
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
    },
  },
})

// Simplified Navbar without auth features
const SimpleNavbar = () => (
  <nav className="bg-white shadow-sm border-b">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between h-16">
        <div className="font-bold text-xl text-gray-800">PrintCraft</div>
        <div className="hidden md:flex space-x-8">
          <a href="/" className="text-gray-600 hover:text-gray-900">Home</a>
          <a href="/products" className="text-gray-600 hover:text-gray-900">Products</a>
        </div>
      </div>
    </div>
  </nav>
)

// Simple Footer
const SimpleFooter = () => (
  <footer className="bg-gray-800 text-white py-8 mt-auto">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <p>&copy; 2025 PrintCraft. All rights reserved.</p>
    </div>
  </footer>
)

// App Content component without Firebase auth
function AppContent() {
  // Mock auth initialization
  useMockAuth()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <SimpleNavbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
        </Routes>
      </main>
      <SimpleFooter />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  )
}

function WorkingApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppContent />
      </Router>
    </QueryClientProvider>
  )
}

export default WorkingApp