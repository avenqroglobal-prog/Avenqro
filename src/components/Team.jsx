import SectionHead from './SectionHead.jsx'
import { TEAM } from '../data.js'

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <SectionHead no="05" label="Team" title="The people behind Avenqro." />
        <div className="team">
          {TEAM.map((p) => (
            <article className="person" key={p.name}>
              {p.image
                ? <img className="person__photo" src={p.image} alt={p.name} loading="lazy" />
                : <div className="person__photo person__photo--empty" role="img" aria-label={`Photo placeholder for ${p.name}`}>{p.initials}</div>}
              <h3>{p.name}</h3>
              <span>{p.role}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
