import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PrepMaster from './PrepMaster.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrepMaster />
  </StrictMode>,
)
