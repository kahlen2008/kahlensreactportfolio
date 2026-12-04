import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/style.css'
import './styles/home.css'
import './styles/case-study.css'
import './styles/react-additions.css'

// basename = "/kahlensreactportfolio/" on GitHub Pages (from vite.config.js),
// so routes like /projects/case-study/recipeplan work under the repo's sub-folder.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
