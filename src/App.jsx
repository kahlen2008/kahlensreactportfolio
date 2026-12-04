import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import RepoDetail from './pages/RepoDetail.jsx'
import Awards from './pages/Awards.jsx'
import Life from './pages/Life.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

// Every page is nested inside <Layout>, which renders the shared
// navbar + footer and shows the current page through <Outlet />.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        {/* My GitHub repos (live from the API) and my hand-written case studies.
            "case-study" is a fixed segment, so React Router matches it before :name. */}
        <Route path="projects/:name" element={<RepoDetail />} />
        <Route path="projects/case-study/:id" element={<ProjectDetail />} />
        <Route path="awards" element={<Awards />} />
        <Route path="life" element={<Life />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
