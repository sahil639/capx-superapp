import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CapxApp from './CapxApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CapxApp />
  </StrictMode>,
)
