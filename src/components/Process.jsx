import SectionHead from './SectionHead.jsx'
import { STEPS } from '../data.js'

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <SectionHead label="How we work" title="From enquiry to delivery." />
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.n}><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
