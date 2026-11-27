import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { App } from './App';
import './styles/portfolio.css';

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <SmoothScrollProvider>
        <App />
      </SmoothScrollProvider>
    </StrictMode>
  );
}
