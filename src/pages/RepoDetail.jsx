import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch.js'
import { githubUrls, formatDate, GITHUB_USER } from '../github.js'
import { projects } from '../data.js'
import FetchStatus from '../components/FetchStatus.jsx'
import usePageTitle from '../usePageTitle.js'

/**
 * /projects/:name
 * useParams() reads the repo name from the URL, then useFetch() gets
 * the repo's info and its 3 most recent commits from the GitHub API.
 */
export default function RepoDetail() {
  const { name } = useParams()
  usePageTitle(name)

  const repo = useFetch(githubUrls.repo(name))
  const commits = useFetch(githubUrls.commits(name))

  // If one of my case studies is about this repo, link to it
  const caseStudy = projects.find((p) => p.githubLink?.toLowerCase().endsWith(`/${GITHUB_USER}/${name}`.toLowerCase()))

  return (
    <section className="section reveal study-wrap repo-detail">
      <Link to="/projects" className="back-link">
        <i className="fas fa-arrow-left" aria-hidden="true"></i> Back to Projects
      </Link>

      <div className="study-hero-text">
        <span className="kicker">GitHub Repository</span>
        {/* Repo names are one long word, so shrink longer names to fit on one line
            instead of letting the browser split them mid-word */}
        <h1 style={{ fontSize: `clamp(1.25rem, ${(95 / name.length).toFixed(2)}vw, 5rem)` }}>{name}</h1>
      </div>

      <FetchStatus loading={repo.loading} error={repo.error} what="this repository" />

      {repo.data && (
        <>
          <p className="repo-detail-desc">{repo.data.description || 'No description yet.'}</p>

          <div className="study-stats repo-stats">
            <Stat icon="fas fa-code" label="Language" value={repo.data.language || '—'} />
            <Stat icon="fas fa-star" label="Stars" value={repo.data.stargazers_count} />
            <Stat icon="fas fa-code-fork" label="Forks" value={repo.data.forks_count} />
            <Stat icon="fas fa-calendar" label="Created" value={formatDate(repo.data.created_at)} />
            <Stat icon="fas fa-clock-rotate-left" label="Last push" value={formatDate(repo.data.pushed_at)} />
          </div>

          <div className="study-links">
            <a href={repo.data.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm">
              View on GitHub <i className="fab fa-github" aria-hidden="true"></i>
            </a>
            {repo.data.homepage && (
              <a href={repo.data.homepage} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                View Live <i className="fas fa-external-link-alt" aria-hidden="true"></i>
              </a>
            )}
            {caseStudy && (
              <Link to={`/projects/case-study/${caseStudy.id}`} className="btn btn-outline btn-sm">
                Read the {caseStudy.title} case study <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
            )}
          </div>

          <h2 className="commits-heading">Latest Commits</h2>
          <FetchStatus loading={commits.loading} error={commits.error} what="recent commits" />
          {commits.data && (
            <ol className="commit-list">
              {commits.data.slice(0, 3).map((c) => (
                <li className="luxe-card commit" key={c.sha}>
                  {/* Only the first line of the message: the rest is the commit body */}
                  <a href={c.html_url} target="_blank" rel="noopener noreferrer" className="commit-message">
                    {c.commit.message.split('\n')[0]}
                  </a>
                  <div className="commit-meta">
                    <code>{c.sha.slice(0, 7)}</code>
                    <span>{c.commit.author.name}</span>
                    <time dateTime={c.commit.author.date}>{formatDate(c.commit.author.date)}</time>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
    </section>
  )
}

function Stat({ icon, label, value }) {
  return (
    <div className="study-stat">
      <div className="study-stat-icon">
        <i className={icon} aria-hidden="true"></i>
      </div>
      <div className="study-stat-label">{label}</div>
      <div className="study-stat-value">{value}</div>
    </div>
  )
}
