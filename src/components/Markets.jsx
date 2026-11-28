import SectionHead from './SectionHead.jsx'
import { MARKETS } from '../data.js'

export default function Markets() {
  return (
    <section id="markets" className="section section--dark">
      <div className="container">
        <SectionHead light label="Export markets" title="From India to four destinations." />
        <div className="markets">
          {MARKETS.map((m) => (
            <div className="market" key={m.name}>
              <h3>{m.name}</h3>
              <p>{m.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
