import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './global.css'
import { BrowserRouter } from 'react-router'
import { Providers } from './providers/index.tsx'

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  <BrowserRouter>
    <Providers>
      <App />
    </Providers>
  </BrowserRouter>
  // </StrictMode>,
)
