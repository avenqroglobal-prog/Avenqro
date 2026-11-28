import SectionHead from './SectionHead.jsx'
import { STEPS, DOCUMENTS } from '../data.js'

const I = (d) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const ICONS = [
  I(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>), // enquiry: envelope
  I(<><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>), // quotation: document
  I(<><path d="M12 3 4 7v10l8 4 8-4V7z" /><path d="m4 7 8 4 8-4M12 11v10" /><path d="m9 14 1.500 1.500L14 12" /></>), // inspection & packing: checked carton
  I(<><path d="M3 17h18l-2 4H5z" /><path d="M6 17v-5h5v5M11 17V9h6v8M14 9V5h2v4" /></>), // shipping: ship
]

export default function Process() {
  return (
    <section id="process" className="section section--dark process-sec">
      <div className="container">
        <SectionHead center light no="06" label="How we work" title={<>From <span className="hl">enquiry to delivery</span>.</>} />
        <ol className="steps">
          {STEPS.map((s, n) => (
            <li key={s.n} style={{ '--i': n }}>
              <span className="step__node" aria-hidden="true">{s.n}</span>
              <div className="step__card">
                <span className="step__icon" aria-hidden="true">{ICONS[n]}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="docs">
          <div className="docs__head">
            <span className="docs__icon" aria-hidden="true">{I(<><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5" /><path d="m9 15 2 2 4-4" /></>)}</span>
            <h3>Export documents we prepare</h3>
            <p>Everything your customs and port need, ready before the goods ship.</p>
          </div>
          <ul>{DOCUMENTS.map((d, n) => <li key={d} style={{ '--i': n }}><i aria-hidden="true">✓</i>{d}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
