// Application entry point: sets up routing and global settings, then renders <App />.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { SettingsProvider } from './context/SettingsContext.jsx';
import './index.css';

// Mount the React app into the <div id="root"> found in index.html.
createRoot(document.getElementById('root')).render(
  // StrictMode adds extra development-time checks (e.g. it runs effects twice to expose bugs).
  <StrictMode>
    {/* BrowserRouter enables client-side routing using the browser History API. */}
    <BrowserRouter>
      {/* SettingsProvider shares the unit and theme with every component below it. */}
      <SettingsProvider>
        <App />
      </SettingsProvider>
    </BrowserRouter>
  </StrictMode>,
);
