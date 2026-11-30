import SectionHead from './SectionHead.jsx'
import { SITE } from '../data.js'
import { rich } from '../rich.jsx'

export default function About() {
  const a = SITE.about
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead center no="01" label={a.label} title={rich(a.title)} />
        <div className="about">
          <img className="about__img" src={a.image} alt="" loading="lazy" />
          <div className="about__copy">
            <p className="about__lead">{rich(a.lead)}</p>
            <p>{rich(a.body)}</p>
            <dl className="about__list">
              {a.rows.map((r, n) => <div key={n}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}
            </dl>
            <a href="#products" className="textlink">{a.link}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
