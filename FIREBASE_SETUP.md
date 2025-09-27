# Firebase Setup Instructions for PrintCraft

## Important: Set up your Firebase Project

To complete the Google Authentication integration, you need to:

1. **Create a Firebase Project**:
   - Go to https://console.firebase.google.com/
   - Click "Create a project"
   - Name it "printcraft" or similar
   - Follow the setup wizard

2. **Enable Google Authentication**:
   - Go to Authentication > Sign-in method
   - Enable "Google" provider
   - Add your domain (localhost:5173 for development)

3. **Get your Firebase Config**:
   - Go to Project Settings > General
   - Scroll down to "Your apps"
   - Click "Add app" > Web
   - Copy the firebaseConfig object

4. **Update Environment Variables**:
   Replace the placeholder values in `.env.local` with your actual Firebase config:
   ```
   VITE_FIREBASE_API_KEY=your_actual_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

5. **Test the Authentication**:
   - Restart the development server after updating .env.local
   - Go to http://localhost:5173/auth
   - Click "Continue with Google"
   - Sign in with your Google account

## Features Implemented

✅ **Product Catalog**: 280+ printing products across 14 categories
✅ **Firebase Integration**: Google OAuth authentication setup
✅ **Authentication Store**: Zustand store with Firebase integration
✅ **UI Components**: Updated Navbar and Auth pages
✅ **Profile Management**: Google account integration

## Next Steps After Firebase Setup

1. Test Google Sign-In functionality
2. Verify user data persistence
3. Test logout functionality
4. Add additional authentication features as needed

## Current Status

- **Frontend**: Complete with 280+ products
- **Authentication**: Google OAuth ready (needs Firebase config)
- **State Management**: Zustand with Firebase integration
- **UI/UX**: Responsive design with Tailwind CSS

The application is ready for production once Firebase configuration is complete!