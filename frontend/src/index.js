import React from 'react';
import ReactDOM from 'react-dom/client';

// Import global CSS (including Tailwind)
import './index.css';


import App from './App';

// Google OAuth Provider wrap
import { GoogleOAuthProvider } from '@react-oauth/google';

// Use your actual Google Client ID here.
// Make sure to set REACT_APP_GOOGLE_CLIENT_ID in your frontend's .env file.
const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={clientId}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);
