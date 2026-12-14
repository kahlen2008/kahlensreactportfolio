import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { githubUrls, formatDate } from '../github.js'
import FetchStatus from '../components/FetchStatus.jsx'
import { projects, filterTechnologies } from '../data.js'
import { asset } from '../asset.js'
import ProjectCard from '../components/ProjectCard.jsx'
import ImageViewer from '../components/ImageViewer.jsx'
import usePageTitle from '../usePageTitle.js'
import AvatarScene from '../components/AvatarScene.jsx'

// Smooth-scrolls to the GitHub section and puts #github-repos in the URL,
// so the link can be shared and opens straight at the repos (see Layout.jsx)
function scrollToRepos(e) {
  e.preventDefault()
  document.getElementById('github-repos')?.scrollIntoView({ behavior: 'smooth' })
  window.history.replaceState(window.history.state, '', '#github-repos')
}

const usesTech =(project, tech) => project.techStack.some((t) => t.toLowerCase() === tech.toLowerCase())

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
        {/* The repo list is further down, so point visitors to it straight away */}
        <a href="#github-repos" className="repos-banner" onClick={scrollToRepos}>
          <span className="repos-banner-icon" aria-hidden="true">
            <i className="fab fa-github"></i>
          </span>
          <span className="repos-banner-text">
            <strong>GitHub Repositories</strong>
            <span>Every public repo I have, loaded live from the GitHub API and filterable by language.</span>
          </span>
          <span className="repos-banner-cta">
            Jump to repos <i className="fas fa-arrow-down" aria-hidden="true"></i>
          </span>
        </a>

        <div className="section-title title-with-avatar" style={{ marginBottom: '2rem' }}>
          <h2>Featured Projects</h2>
          <AvatarScene scene="projects" className="title-avatar title-avatar--projects" />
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

      <GitHubRepos />

      <ImageViewer
        src={viewing ? asset(viewing.image) : null}
        alt={viewing ? `Enlarged ${viewing.imageAlt}` : ''}
        onClose={closeViewer}
      />
    </>
  )
}

/**
 * Every public repo on my GitHub, fetched live from the GitHub API.
 * The language buttons filter the list with useState + .filter().
 */
function GitHubRepos() {
  const { data: repos, loading, error } = useFetch(githubUrls.repos)
  const [language, setLanguage] = useState('All')

  const all = repos ?? []
  const languages = [...new Set(all.map((repo) => repo.language).filter(Boolean))].sort()
  // Every card's title uses one font size, small enough for the longest repo
  // name to fit on one line (from all repos, so it doesn't change when filtering)
  const longestName = Math.max(12, ...all.map((repo) => repo.name.length))
  const shown = language === 'All' ? all : all.filter((repo) => repo.language === language)

  return (
    <section className="section reveal" id="github-repos" aria-labelledby="repos-heading">
      <div className="section-title" style={{ marginBottom: '1rem' }}>
        <h2 id="repos-heading">GitHub Repositories</h2>
      </div>
      <p className="repos-intro">
        Pulled live from the GitHub API, so this list updates itself whenever I create or push to a repo.
      </p>

      <FetchStatus loading={loading} error={error} what="my repositories" />

      {repos && (
        <>
          <div className="filter-bar" role="toolbar" aria-label="Filter repositories by language">
            {['All', ...languages].map((lang) => (
              <button
                type="button"
                key={lang}
                className={`filter-btn ${language === lang ? 'active' : ''}`}
                aria-pressed={language === lang}
                onClick={() => setLanguage(lang)}
              >
                {lang}{' '}
                <span className="count">
                  ({lang === 'All' ? all.length : all.filter((repo) => repo.language === lang).length})
                </span>
              </button>
            ))}
          </div>

          <div className="repo-grid" key={language} style={{ '--name-len': longestName }}>
            {shown.map((repo) => (
              <RepoCard repo={repo} key={repo.id} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

/**
 * One repo card. Like ProjectCard, the title and "View Details" button
 * both link to the repo's detail page at /projects/:name.
 */
function RepoCard({ repo }) {
  const detailPath = `/projects/${repo.name}`

  return (
    <article className="luxe-card repo-card card-enter">
      <div className="repo-card-top">
        <i className="fas fa-book-bookmark" aria-hidden="true"></i>
        <h3 title={repo.name}>
          <Link to={detailPath}>{repo.name}</Link>
        </h3>
      </div>
      <p>{repo.description || 'No description yet.'}</p>
      <div className="repo-meta">
        {repo.language && <span className="tech-badge">{repo.language}</span>}
        <span>
          <i className="fas fa-star" aria-hidden="true"></i> {repo.stargazers_count}
        </span>
      </div>
      <p className="repo-updated">Updated {formatDate(repo.pushed_at)}</p>
      <div className="repo-card-actions">
        <Link to={detailPath} className="btn btn-dark btn-sm">
          View Details <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </Link>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline btn-sm repo-github-btn"
          aria-label={`${repo.name} on GitHub`}
          title="View on GitHub"
        >
          <i className="fab fa-github" aria-hidden="true"></i>
        </a>
      </div>
    </article>
  )
}
