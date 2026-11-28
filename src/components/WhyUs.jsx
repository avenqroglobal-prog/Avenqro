import SectionHead from './SectionHead.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import { WHY } from '../data.js'

export default function WhyUs() {
  return (
    <section id="why" className="section">
      <div className="container">
        <SectionHead eyebrow="Why Avenqro" title="Built for international buyers" />
        <div className="why-grid">
          {WHY.map((w, i) => (
            <Reveal as="article" className="why" key={w.title} delay={(i % 3) * 90}>
              <div className="why__icon"><Icon name={w.icon} size={28} color="var(--gold)" /></div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
