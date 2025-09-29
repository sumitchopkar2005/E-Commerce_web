import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'

// Firebase configuration - check if all environment variables are set
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

// Check if Firebase config is available and valid
const isFirebaseConfigured = Object.values(firebaseConfig).every(value => 
  value && 
  value !== 'your_firebase_api_key_here' && 
  !value.includes('your_') &&
  value !== 'undefined' &&
  typeof value === 'string' &&
  value.trim().length > 0
)

let app = null
let auth = null
let googleProvider = null

// Log Firebase configuration status
console.log('Firebase Configuration Status:', isFirebaseConfigured)
if (!isFirebaseConfigured) {
  console.warn('Firebase is not configured. Authentication features will be disabled.')
  console.log('Please check your .env.local file and update the Firebase configuration.')
}

if (isFirebaseConfigured) {
  try {
    // Initialize Firebase
    app = initializeApp(firebaseConfig)
    // Initialize Firebase Auth and get a reference to the service
    auth = getAuth(app)
    // Google Auth Provider
    googleProvider = new GoogleAuthProvider()
    googleProvider.setCustomParameters({
      prompt: 'select_account'
    })
  } catch (error) {
    console.warn('Firebase initialization failed:', error)
  }
}

// Auth functions with fallback for when Firebase is not configured
export const signInWithGoogle = async () => {
  if (!isFirebaseConfigured || !auth || !googleProvider) {
    console.warn('Firebase not configured, using mock authentication')
    // Mock Google sign-in for development
    const mockUser = {
      uid: 'mock-' + Date.now(),
      email: 'user@example.com',
      displayName: 'Demo User',
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      emailVerified: true
    }
    return {
      user: mockUser,
      success: true
    }
  }

  try {
    const result = await signInWithPopup(auth, googleProvider)
    return {
      user: result.user,
      success: true
    }
  } catch (error) {
    console.error('Google sign-in error:', error)
    return {
      user: null,
      success: false,
      error: error.message
    }
  }
}

export const logOut = async () => {
  if (!auth) {
    console.warn('Firebase not configured, using mock logout')
    return { success: true }
  }

  try {
    await signOut(auth)
    return { success: true }
  } catch (error) {
    console.error('Sign-out error:', error)
    return { 
      success: false, 
      error: error.message 
    }
  }
}

// Auth state observer
export const onAuthStateChange = (callback) => {
  if (!auth) {
    console.warn('Firebase not configured, auth state changes will not be monitored')
    return () => {} // Return empty cleanup function
  }
  return onAuthStateChanged(auth, callback)
}

// Regular email/password authentication functions
export const signInWithEmail = async (email, password) => {
  // Mock implementation for development
  if (!email || !password) {
    throw new Error('Email and password are required')
  }
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const mockUser = {
    uid: 'mock-email-' + Date.now(),
    email: email,
    displayName: email.split('@')[0],
    photoURL: null,
    emailVerified: true
  }
  
  return {
    user: mockUser,
    success: true
  }
}

export const signUpWithEmail = async (email, password, displayName) => {
  // Mock implementation for development
  if (!email || !password) {
    throw new Error('Email and password are required')
  }
  
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters')
  }
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  const mockUser = {
    uid: 'mock-signup-' + Date.now(),
    email: email,
    displayName: displayName || email.split('@')[0],
    photoURL: null,
    emailVerified: false
  }
  
  return {
    user: mockUser,
    success: true
  }
}

export { auth }
export default app