import SectionHead from './SectionHead.jsx'
import { TEAM, SITE } from '../data.js'
import { rich } from '../rich.jsx'

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <SectionHead center no="08" label={SITE.team.label} title={rich(SITE.team.title)} />
        <div className="team">
          {TEAM.map((p, n) => (
            <article className="person" key={p.name}>
              <div className="person__ring">
                {p.image
                  ? <img className="person__photo" src={p.image} alt={p.name} loading="lazy" />
                  : <div className="person__photo person__photo--empty" role="img" aria-label={`Photo placeholder for ${p.name}`}>{p.initials}</div>}
              </div>
              <h3>{p.name}</h3>
              <span className="person__role">{p.role}</span>
              {p.phone && <a className="person__call" href={`tel:${p.phone.replace(/[^+\d]/g, '')}`}>{p.phone}</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
