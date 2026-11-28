import { FACTS } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Facts() {
  return (
    <div className="container facts-wrap">
      <div className="facts">
        {FACTS.map((f, i) => (
          <Reveal className="fact" key={f.label} delay={i * 80}>
            <span className="fact__value">{f.value}</span>
            <span className="fact__label">{f.label}</span>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
