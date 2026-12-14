import { awardGroups } from '../data.js'
import usePageTitle from '../usePageTitle.js'
import AvatarScene from '../components/AvatarScene.jsx'

export default function Awards() {
  usePageTitle('Awards')

  return (
    <section className="section reveal">
      <div className="section-title title-with-avatar" style={{ marginBottom: '3rem' }}>
        <h2>Awards &amp; Honours</h2>
        <AvatarScene scene="awards" className="title-avatar title-avatar--awards" />
      </div>

      {awardGroups.map((group) => (
        <div className="award-group" key={group.title}>
          <h3 className="award-group-title">
            {group.title} <span>{group.awards.length}</span>
          </h3>
          <ul className="award-list">
            {group.awards.map((award) => (
              <li className="award-row" key={award.title}>
                <span className="award-row-year">{award.year}</span>
                <span className={`award-row-icon award-row-icon--${award.tone}`} aria-hidden="true">
                  <i className={award.icon}></i>
                </span>
                <div className="award-row-text">
                  <h4>{award.title}</h4>
                </div>
                <span className={`award-row-tag award-row-tag--${award.tone}`}>{award.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
