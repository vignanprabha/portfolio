// src/main.tsx
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { HelmetProvider } from 'react-helmet-async';
import { initLenis } from '@lib/lenis';

const Root = () => {
  useEffect(() => { initLenis(); }, []);
  return (
    <HelmetProvider>
      <App />
    </HelmetProvider>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
