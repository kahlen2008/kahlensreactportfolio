import { asset } from '../asset.js'
import usePageTitle from '../usePageTitle.js'

export default function Life() {
  usePageTitle('Life')

  return (
    <>
      <section className="section reveal life-hero">
        <span className="kicker">Beyond the Code</span>
        <h1>
          Mastery &amp; <br />
          Honour
        </h1>
        <div className="life-divider"></div>

        <figure className="life-photo">
          <img src={asset('images/taekwondo.jpg')} alt="Kahlen performing at a Taekwondo competition" />
          <figcaption>
            <strong>Taekwondo</strong>
            <span>2nd Dan Black Belt | Coach | Referee</span>
          </figcaption>
        </figure>
      </section>

      <section className="section reveal life-grid">
        <div>
          <h2 className="life-heading">The Discipline of Precision</h2>
          <p className="about-text">
            My professional identity lies at the crossroads of technical mastery and martial discipline. Beyond the
            realm of Boolean logic and neural networks, my life is shaped by the exacting principles of Taekwondo. As a
            2nd Dan Black Belt, certified Coach, and qualified Referee, I have dedicated more than a decade to
            cultivating the harmony between power and restraint, strategy and execution.
          </p>
          <p className="about-text">
            This journey goes beyond physical mastery; it is a core philosophy of resilience. I apply the tenets of
            perseverance, integrity, and indomitable spirit to every engineering challenge I encounter. This dual
            pursuit—precision in technology and discipline in martial arts—defines not only how I work, but how I live.
          </p>
        </div>

        <div className="life-cards">
          <div className="luxe-card life-card">
            <h3>Strategic Mentorship</h3>
            <p>
              Whether mentoring emerging athletes on the mats or architecting complex datasets, the discipline of the
              dojang informs my commitment to precision and continuous improvement.
            </p>
          </div>
          <div className="luxe-card life-card">
            <h3>Indomitable Spirit</h3>
            <p>
              I embrace the unyielding pursuit of excellence in all facets of life, treating every technical blocker as
              a challenge to be overcome with strategic focus.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
