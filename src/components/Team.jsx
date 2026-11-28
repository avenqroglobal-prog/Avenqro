import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import { TEAM } from '../data.js'

function Person({ person, lead = false, delay = 0 }) {
  return (
    <Reveal as="article" delay={delay} className={`person ${lead ? 'person--lead' : ''}`}>
      {person.image ? (
        <img className="person__avatar" src={person.image} alt={person.name} loading="lazy" />
      ) : (
        <div className="person__avatar" role="img" aria-label={`Photo placeholder for ${person.name}`}>{person.initials}</div>
      )}
      <div>
        <h3>{person.name}</h3>
        <span className="person__role">{person.role}</span>
      </div>
    </Reveal>
  )
}

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <SectionHead eyebrow="Leadership" title="The people behind Avenqro" />
        <div className="team">
          <Person person={TEAM.lead} lead />
          {TEAM.founders.map((p, i) => <Person key={p.name} person={p} delay={(i + 1) * 90} />)}
        </div>
      </div>
    </section>
  )
}
