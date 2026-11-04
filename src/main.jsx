import React from 'react';
import { createRoot } from 'react-dom/client';
import { AppThemeProvider } from './context/ThemeContext';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppThemeProvider>
      <App />
    </AppThemeProvider>
  </React.StrictMode>
);
