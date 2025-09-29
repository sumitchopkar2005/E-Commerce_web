import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from 'react-hot-toast'
import { useAuthInit } from './hooks/useAuthInit'
import ErrorBoundary from './components/ErrorBoundary'
import Navbar from './components/Navbar'
import CategoriesNav from './components/CategoriesNav'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Auth from './pages/Auth'
import Profile from './pages/Profile'
import About from './pages/About'
import AdminDashboard from './pages/AdminDashboard'
import Favorites from './pages/Favorites'
import TestPage from './pages/TestPage'
import ProductCustomizationEditor from './components/ProductCustomizationEditor'
import EditorShowcase from './pages/EditorShowcase'
import FloatingEditorButton from './components/FloatingEditorButton'
import BillbookTemplates from './components/BillbookTemplates/BillbookTemplates'
import BillbookEditor from './components/BillbookEditor/BillbookEditor'
import { FavoritesProvider } from './contexts/FavoritesContext'
import Footer from './components/Footer'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
    },
  },
})

// App Content component that uses the auth hook
function AppContent() {
  // Initialize Firebase authentication
  useAuthInit()

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <CategoriesNav />
      <main className="flex-grow pt-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/editor" element={<ProductCustomizationEditor />} />
          <Route path="/editor-showcase" element={<EditorShowcase />} />
          <Route path="/billbook-templates" element={<BillbookTemplates />} />
          <Route path="/billbook-editor/:templateId" element={<BillbookEditor />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/test" element={<TestPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingEditorButton />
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

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <FavoritesProvider>
            <AppContent />
          </FavoritesProvider>
          <ReactQueryDevtools initialIsOpen={false} />
        </Router>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}

export default App