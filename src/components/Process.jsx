import SectionHead from './SectionHead.jsx'
import { STEPS, DOCUMENTS } from '../data.js'

export default function Process() {
  return (
    <section id="process" className="section section--dark">
      <div className="container">
        <SectionHead no="04" label="How we work" title="From enquiry to delivery." />
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.n}><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
        <div className="docs">
          <h3>Export documents we prepare</h3>
          <ul>{DOCUMENTS.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
