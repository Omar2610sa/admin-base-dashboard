import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from "react-router-dom";

import '@/i18n/i18n';
import DirectionProvider from '@/components/i18n/DirectionProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
        <DirectionProvider />
        <App />
      </BrowserRouter>
  </StrictMode>,
)

