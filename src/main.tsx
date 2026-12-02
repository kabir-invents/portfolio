import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { hideLoader } from './hideLoader.ts'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

hideLoader()
