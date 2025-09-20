# Firebase Setup Guide

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `ai-auto-scaling-app`
4. Enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication

1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Click "Save"

## Step 3: Create Firestore Database

1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location for your database
5. Click "Done"

## Step 4: Get Firebase Configuration

1. In Firebase Console, go to "Project settings" (gear icon)
2. Scroll down to "Your apps" section
3. Click "Web" icon (`</>`) to add a web app
4. Enter app nickname: `ai-auto-scaling-web`
5. Click "Register app"
6. Copy the Firebase configuration object

## Step 5: Update App Configuration

Replace the placeholder values in `src/firebase/config.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

## Step 6: Set Firestore Security Rules

In Firebase Console, go to "Firestore Database" > "Rules" and update:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write contacts
    match /contacts/{document} {
      allow read, write: if request.auth != null;
    }
    
    // Allow users to read/write their own user data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Step 7: Test the Application

1. Run `npm start` in your terminal
2. Open `http://localhost:3000`
3. Try registering a new account
4. Test the login functionality
5. Access the dashboard (protected route)
6. Submit a contact form message

## Troubleshooting

### Common Issues:

1. **Firebase config error**: Make sure all config values are correct
2. **Authentication not working**: Check if Email/Password is enabled
3. **Firestore permission denied**: Update security rules
4. **Charts not loading**: Ensure Chart.js dependencies are installed

### Development Tips:

- Use Firebase Emulator Suite for local development
- Check browser console for error messages
- Use Firebase Console to monitor authentication and database activity
- Test on different browsers and devices

## Production Deployment

1. Update Firestore rules for production
2. Configure Firebase Hosting
3. Set up proper error handling
4. Add environment variables for different environments
