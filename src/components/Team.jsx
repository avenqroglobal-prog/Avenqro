import SectionHead from './SectionHead.jsx'
import { TEAM } from '../data.js'

export default function Team() {
  return (
    <section id="team" className="section section--sand">
      <div className="container">
        <SectionHead label="Team" title="The people behind Avenqro." />
        <div className="team">
          {TEAM.map((p, i) => (
            <article className="person" key={p.name}>
              {p.image
                ? <img className="person__photo" src={p.image} alt={p.name} loading="lazy" />
                : <div className={`person__photo person__photo--empty ${i === 0 ? 'is-lead' : ''}`} role="img" aria-label={`Photo placeholder for ${p.name}`}>{p.initials}</div>}
              <h3>{p.name}</h3>
              <span>{p.role}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
