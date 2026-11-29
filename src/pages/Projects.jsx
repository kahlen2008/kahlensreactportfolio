import { useCallback, useState } from 'react'
import { projects, filterTechnologies } from '../data.js'
import { asset } from '../asset.js'
import ProjectCard from '../components/ProjectCard.jsx'
import ImageViewer from '../components/ImageViewer.jsx'
import usePageTitle from '../usePageTitle.js'

const usesTech = (project, tech) => project.techStack.some((t) => t.toLowerCase() === tech.toLowerCase())

export default function Projects() {
  usePageTitle('Projects')
  const [filter, setFilter] = useState('All')
  const [viewing, setViewing] = useState(null) // project whose screenshot is enlarged
  const closeViewer = useCallback(() => setViewing(null), [])

  const shown = filter === 'All' ? projects : projects.filter((p) => usesTech(p, filter))
  const filters = [
    { tech: 'All', count: projects.length },
    ...filterTechnologies.map((tech) => ({ tech, count: projects.filter((p) => usesTech(p, tech)).length })),
  ].filter((f) => f.count > 0)

  return (
    <>
      <section className="section reveal">
        <div className="section-title" style={{ marginBottom: '2rem' }}>
          <h2>Featured Projects</h2>
        </div>

        <div className="filter-bar" role="toolbar" aria-label="Filter projects by technology">
          {filters.map(({ tech, count }) => (
            <button
              type="button"
              key={tech}
              className={`filter-btn ${filter === tech ? 'active' : ''}`}
              aria-pressed={filter === tech}
              onClick={() => setFilter(tech)}
            >
              {tech} <span className="count">({count})</span>
            </button>
          ))}
        </div>

        {/* Changing the key remounts the cards so their fade-in plays after each filter */}
        <div className="projects-grid" key={filter}>
          {shown.map((project) => (
            <ProjectCard key={project.id} project={project} onImageClick={setViewing} />
          ))}
        </div>
      </section>

      <ImageViewer
        src={viewing ? asset(viewing.image) : null}
        alt={viewing ? `Enlarged ${viewing.imageAlt}` : ''}
        onClose={closeViewer}
      />
    </>
  )
}
