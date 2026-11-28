import SectionHead from './SectionHead.jsx'
import { MARKETS } from '../data.js'

export default function Markets() {
  return (
    <section id="markets" className="section">
      <div className="container">
        <SectionHead no="03" label="Export markets" title="Shipping from India to four destinations." />
        <ul className="markets">
          {MARKETS.map((m, i) => (
            <li key={m.name}>
              <span className="markets__no">0{i + 1}</span>
              <span className="markets__name">{m.name}</span>
              <span className="markets__note">{m.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
