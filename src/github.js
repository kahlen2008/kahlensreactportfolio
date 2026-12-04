// Everything the GitHub-powered parts of the site need to know about the API.
export const GITHUB_USER = 'kahlen2008'

const API = 'https://api.github.com'

export const githubUrls = {
  profile: `${API}/users/${GITHUB_USER}`,
  repos: `${API}/users/${GITHUB_USER}/repos?sort=updated&per_page=100`,
  repo: (name) => `${API}/repos/${GITHUB_USER}/${encodeURIComponent(name)}`,
  commits: (name) => `${API}/repos/${GITHUB_USER}/${encodeURIComponent(name)}/commits?per_page=3`,
}

// "2026-11-29T08:12:00Z" -> "29 Nov 2026"
export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
