import { Link, useParams } from 'react-router-dom'
import { projects } from '../data.js'
import { asset } from '../asset.js'
import usePageTitle from '../usePageTitle.js'

// Colour for each journey step, in order (classes from case-study.css)
const stepTones = ['', 'journey-step--violet', 'journey-step--green', 'journey-step--amber', 'journey-step--red']

/**
 * /projects/case-study/:id  (my hand-written case studies from data.js)
 * useParams() reads the :id from the URL, then we look the project up in data.js.
 */
export default function ProjectDetail() {
  const { id } = useParams()
  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]
  usePageTitle(project ? project.title : 'Project not found')

  if (!project) {
    return (
      <section className="section reveal not-found">
        <span className="kicker">Error 404</span>
        <h1>Project not found</h1>
        <p>
          There’s no project called “{id}”. It may have been renamed, or the link has a typo.
        </p>
        <Link to="/projects" className="btn btn-dark">
          <i className="fas fa-arrow-left" aria-hidden="true"></i> Back to Projects
        </Link>
      </section>
    )
  }

  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <section className="section reveal study-hero study-wrap">
        <Link to="/projects" className="back-link">
          <i className="fas fa-arrow-left" aria-hidden="true"></i> Back to Projects
        </Link>

        <div className="study-hero-text">
          <span className="kicker">{project.caseStudy?.kicker || project.category}</span>
          <h1>{project.title}</h1>
          <p>{project.caseStudy?.intro || project.subtitle}</p>
        </div>

        {project.caseStudy && (
          <div className="study-stats" style={{ marginBottom: '4rem' }}>
            {project.caseStudy.stats.map((stat) => (
              <div className="study-stat" key={stat.label}>
                <div className="study-stat-icon">
                  <i className={stat.icon} aria-hidden="true"></i>
                </div>
                <div className="study-stat-label">{stat.label}</div>
                <div className="study-stat-value">{stat.value}</div>
              </div>
            ))}
          </div>
        )}

        {project.image && (
          <div className="study-screenshot">
            <img src={asset(project.image)} alt={project.imageAlt} />
          </div>
        )}

        <ProjectLinks project={project} />
      </section>

      {project.caseStudy ? <CaseStudy project={project} /> : <ProjectSummary project={project} />}

      <section className="section reveal study-wrap" style={{ paddingBottom: '6rem' }}>
        <div className="study-cta">
          <h3>Interested in the Tech?</h3>
          <p>Let’s discuss the decisions behind {project.title}.</p>
          <div className="study-cta-actions">
            <Link to="/contact" className="btn btn-dark">
              Start a Dialogue <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </Link>
            <Link to={`/projects/case-study/${next.id}`} className="btn btn-outline">
              Next: {next.title} <i className="fas fa-chevron-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

function ProjectLinks({ project }) {
  const { demoLink, githubLink, reportLink } = project
  if (!demoLink && !githubLink && !reportLink) return null

  return (
    <div className="study-links">
      {demoLink && (
        <a href={demoLink} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm">
          View Live <i className="fas fa-external-link-alt" aria-hidden="true"></i>
        </a>
      )}
      {githubLink && (
        <a href={githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          GitHub <i className="fab fa-github" aria-hidden="true"></i>
        </a>
      )}
      {reportLink && (
        <a href={asset(reportLink)} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm">
          View Report <i className="fas fa-file-pdf" aria-hidden="true"></i>
        </a>
      )}
    </div>
  )
}

// Shorter detail page for projects without a full case study
function ProjectSummary({ project }) {
  return (
    <section className="section reveal study-wrap">
      <div className="overview-card">
        <span className="overview-kicker">Project Summary</span>
        <h2>{project.subtitle}</h2>
        {project.highlight && (
          <p className="project-highlight">
            <i className="fas fa-star" aria-hidden="true"></i>
            <span>{project.highlight}</span>
          </p>
        )}
        <ul className="project-card-points summary-points">
          {project.description.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="tech-badges">
          {project.techStack.map((tech) => (
            <span className="tech-badge" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHeader({ title, intro }) {
  return (
    <div className="study-section-header">
      <div className="section-divider"></div>
      <h2>{title}</h2>
      <p>{intro}</p>
    </div>
  )
}

function CaseStudy({ project }) {
  const study = project.caseStudy

  return (
    <>
      <section className="section reveal study-wrap">
        <div className="overview-card">
          <span className="overview-kicker">Platform Overview</span>
          <h2>{study.overview.heading}</h2>
          <p>{study.overview.text}</p>
        </div>
      </section>

      {study.video && (
        <section className="section reveal study-wrap">
          <SectionHeader title={study.video.heading} intro={study.video.intro} />
          <video className="study-video" controls preload="metadata" poster={asset(project.image)}>
            <source src={study.video.src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </section>
      )}

      <section className="section reveal study-wrap">
        <SectionHeader title="Technology Stack" intro={study.techIntro} />
        <div className="tech-detail-grid">
          {study.tech.map((tech) => (
            <div className="tech-detail-card" key={tech.name}>
              <div className="tech-detail-head">
                <div className="toolkit-icon">
                  <i className={tech.icon} aria-hidden="true"></i>
                </div>
                <div>
                  <strong>{tech.name}</strong>
                  <small>{tech.sub}</small>
                </div>
              </div>
              <p>{tech.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal study-wrap" style={{ paddingBottom: '6rem' }}>
        <SectionHeader title="Technical Toolkit" intro={study.toolkitIntro} />
        <div className="toolkit-panel">
          <ToolkitGroup title="My Responsibilities" items={study.responsibilities} />
          <ToolkitGroup title="Key Technical Skills" items={study.skills} violet />
        </div>
      </section>

      <section className="section reveal study-wrap">
        <SectionHeader title="Project Journey" intro={study.journeyIntro} />
        <div className="journey">
          {study.journey.map((step, i) => (
            <div className={`journey-step ${stepTones[i % stepTones.length]}`} key={step.title}>
              <div className="journey-num">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>

                {step.workflow && (
                  <div className="workflow-timeline" style={{ marginBottom: '2rem' }}>
                    {step.workflow.map((item) => (
                      <div className="workflow-step" key={item.title}>
                        <div className="workflow-dot"></div>
                        <div className="workflow-content">
                          <h5>{item.title}</h5>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {step.points && (
                  <div className="journey-points">
                    {step.points.map((point) => (
                      <JourneyPoint point={point} key={point.title} />
                    ))}
                  </div>
                )}

                {step.note && (
                  <div style={{ marginTop: step.points ? '1.5rem' : 0 }}>
                    <JourneyPoint point={step.note} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function ToolkitGroup({ title, items, violet }) {
  return (
    <div>
      <div className="toolkit-heading">
        <i style={violet ? { background: '#8b5cf6' } : undefined}></i>
        <h4>{title}</h4>
      </div>
      <div className="toolkit-grid">
        {items.map((item) => (
          <div className="toolkit-card" key={item.label}>
            <div className={`toolkit-icon ${violet ? 'toolkit-icon--violet' : ''}`}>
              <i className={item.icon} aria-hidden="true"></i>
            </div>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function JourneyPoint({ point }) {
  return (
    <div className="journey-point">
      <h5>
        <i className={point.icon} aria-hidden="true"></i> {point.title}
      </h5>
      <p>{point.text}</p>
    </div>
  )
}
