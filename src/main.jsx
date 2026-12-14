import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/style.css'
import './styles/home.css'
import './styles/case-study.css'
import './styles/react-additions.css'
import './styles/portal-theme.css'

// Layout.jsx scrolls each page to the top (or to its #hash) itself. Left on "auto",
// the browser restores the old scroll position on refresh, which can drop the
// home page into the middle of the mouth-portal animation: an all-black screen.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// basename ="/kahlensreactportfolio/" on GitHub Pages (from vite.config.js),
// so routes like /projects/case-study/recipeplan work under the repo's sub-folder.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
