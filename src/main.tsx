import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/archivo/wdth.css'
import './styles/global.css'
import App from './App'

// Lets the site run from a subfolder, such as GitHub Pages' /mv-builders/.
const base = import.meta.env.BASE_URL

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={base.startsWith('/') ? base : '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
