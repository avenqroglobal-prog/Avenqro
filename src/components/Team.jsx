import SectionHead from './SectionHead.jsx'
import { TEAM } from '../data.js'

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <SectionHead center no="08" label="Team" title={<>The people behind <span className="hl">Avenqro</span>.</>} />
        <div className="team">
          {TEAM.map((p, n) => (
            <article className={`person ${/director/i.test(p.role) ? 'person--lead' : ''}`} key={p.name}>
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
