import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import { STEPS } from '../data.js'

export default function Process() {
  return (
    <section id="process" className="section section--dark2">
      <div className="container">
        <SectionHead dark eyebrow="How we work" title="A clear process, from enquiry to delivery" />
        <ol className="timeline">
          {STEPS.map((s, i) => (
            <Reveal as="li" className="timeline__step" key={s.n} delay={i * 100}>
              <span className="timeline__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
