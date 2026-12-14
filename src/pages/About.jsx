import { useState } from 'react'
import { Link } from 'react-router-dom'
import { skillGroups } from '../data.js'
import usePageTitle from '../usePageTitle.js'
import useFetch from '../hooks/useFetch.js'
import { githubUrls } from '../github.js'
import FetchStatus from '../components/FetchStatus.jsx'
import AvatarScene from '../components/AvatarScene.jsx'

export default function About() {
  usePageTitle('About')
  // The skill whose description is showing (null until one is clicked)
  const [activeSkill, setActiveSkill] = useState(null)

  return (
    <section className="section reveal">
      <div className="section-title title-with-avatar" style={{ marginBottom: '2rem' }}>
        <h2>The Foundation</h2>
        {/* Sits in the empty space right of the title, before the black card */}
        <AvatarScene scene="about" className="title-avatar" waveOnClick />
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <h3 className="about-heading">Academics &amp; Strategy</h3>
          <p className="about-text">
            My academic career at Nanyang Polytechnic, where I am currently specialising in Applied AI &amp;
            Analytics, is anchored in a deep-seated commitment to deciphering the sophisticated interplay between raw
            data and human-centric intelligence. I believe that true innovation does not simply lie in the
            accumulation of information, but in the precision with which that information is architected into
            actionable wisdom.
          </p>
          <p className="about-text">
            I approach every dataset as a rich, multi-layered narrative that demands a balance of rigorous engineering
            and strategic foresight. By bridging the critical divide between high-level mathematical models and
            intuitive digital experiences, I dedicate my work to creating systems that are not only powerful but also
            ethically transparent and universally accessible. My goal is to engineer the future of decision-making,
            ensuring that every project I lead delivers measurable value and fosters long-term organisational growth
            through the lens of data-driven integrity.
          </p>
          <Link to="/projects" className="btn btn-dark about-cta">
            See My Skills In Action <i className="fas fa-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>

        <div className="luxe-card expertise-card">
          <div style={{ marginBottom: '2.5rem' }}>
            <h4 className="expertise-title">Core Expertise</h4>
            <div className="expertise-hint">(Select a skill to view details)</div>
          </div>

          {skillGroups.map((group) => (
            <div className="expert-category" key={group.title}>
              <h5>
                <i className={group.icon} aria-hidden="true"></i> {group.title}
              </h5>
              <div className="skill-group">
                {group.skills.map((skill) => (
                  <button
                    type="button"
                    key={skill.label}
                    className={`skill-tag ${activeSkill?.label === skill.label ? 'active' : ''}`}
                    aria-pressed={activeSkill?.label === skill.label}
                    onClick={() => setActiveSkill(skill)}
                  >
                    {skill.label.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* key={...} remounts the paragraph so its fade-in plays for each new skill */}
          <div id="skill-desc-area" aria-live="polite" style={{ display: activeSkill ? 'block' : 'none' }}>
            {activeSkill && (
              <p id="skill-desc-text" key={activeSkill.label}>
                {activeSkill.desc}
              </p>
            )}
          </div>
        </div>
      </div>

      <GitHubProfile />
    </section>
  )
}

/** Live profile card, fetched from https://api.github.com/users/kahlen2008 */
function GitHubProfile() {
  const { data: profile, loading, error } = useFetch(githubUrls.profile)

  return (
    <div className="github-profile-wrap">
      <h3 className="about-heading">On GitHub</h3>
      <FetchStatus loading={loading} error={error} what="my GitHub profile" />

      {profile && (
        <div className="luxe-card github-profile">
          <img src={profile.avatar_url} alt={`${profile.login}’s GitHub avatar`} className="github-avatar" />
          <div className="github-profile-body">
            <h4>{profile.name || profile.login}</h4>
            {profile.name && <p className="github-login">@{profile.login}</p>}
            <p className="github-bio">{profile.bio || 'Applied AI & Analytics student at Nanyang Polytechnic.'}</p>
            <ul className="github-stats">
              <li>
                <strong>{profile.followers}</strong> followers
              </li>
              <li>
                <strong>{profile.following}</strong> following
              </li>
              <li>
                <strong>{profile.public_repos}</strong> public repos
              </li>
            </ul>
          </div>
          <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            View on GitHub <i className="fab fa-github" aria-hidden="true"></i>
          </a>
        </div>
      )}
    </div>
  )
}
