import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'
import Liens from './routes/Liens'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Liens />
  </StrictMode>,
)
