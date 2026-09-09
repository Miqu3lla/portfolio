import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './main.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
      {/* HashRouter, not BrowserRouter: GitHub Pages serves this repo with no
          404->index.html SPA fallback configured, so a real path like
          /portfolio would 404 on a direct load or refresh. */}
      <HashRouter>
        <App />
      </HashRouter>
  </StrictMode>,
)
