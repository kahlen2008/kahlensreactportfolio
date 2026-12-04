import { Link } from 'react-router-dom'
import { asset } from '../asset.js'

/**
 * One project card on the Projects page.
 * The title and "View Details" button both link to /projects/case-study/:id.
 */
export default function ProjectCard({ project, onImageClick }) {
  const detailPath = `/projects/case-study/${project.id}`

  return (
    <article className="luxe-card project-card card-enter">
      {project.image && (
        <button
          type="button"
          className="project-card-image"
          onClick={() => onImageClick(project)}
          aria-label={`View enlarged ${project.title} screenshot`}
        >
          <img
            src={asset(project.image)}
            alt={project.imageAlt}
            style={{ objectPosition: project.imagePosition || 'center' }}
          />
        </button>
      )}

      <span className="project-card-category">{project.category}</span>
      <h3 className="project-card-title">
        <Link to={detailPath}>{project.title}</Link>
      </h3>
      <p className="project-card-subtitle">{project.subtitle}</p>

      {project.highlight && (
        <p className="project-highlight">
          <i className="fas fa-star" aria-hidden="true"></i>
          <span>{project.highlight}</span>
        </p>
      )}

      <div className="tech-badges">
        {project.techStack.map((tech) => (
          <span className="tech-badge" key={tech}>
            {tech}
          </span>
        ))}
      </div>

      <ul className="project-card-points">
        {project.description.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className="project-card-actions">
        <Link to={detailPath} className="btn btn-dark btn-sm">
          View Details <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </Link>
        {project.demoLink && (
          <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            View Live <i className="fas fa-external-link-alt" aria-hidden="true"></i>
          </a>
        )}
      </div>
    </article>
  )
}
