import SectionHead from './SectionHead.jsx'
import { SITE } from '../data.js'
import { rich } from '../rich.jsx'

const I = (d) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const ICONS = [
  I(<><path d="M5 12l4 4 10-10" /><circle cx="12" cy="12" r="9" /></>),
  I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  I(<><path d="M12 21V8" /><path d="M12 12c-4 0-6-2-6-6 4 0 6 2 6 6zM12 15c4 0 6-2 6-6-4 0-6 2-6 6z" /></>),
  I(<><path d="M5 4h14M5 9h14M9 9c6 0 6 7 0 7h-1l7 5" /></>),
  I(<><path d="M4 5h16v11H9l-5 4z" /></>),
  I(<><circle cx="12" cy="8" r="4" /><path d="M4 21c1-5 4-7 8-7s7 2 8 7" /></>),
]

const DEFAULT_ICON = I(<><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>)

export default function Why() {
  const w = SITE.why
  return (
    <section id="why" className="section section--dark why-sec">
      <div className="container">
        <SectionHead center light no="04" label={w.label} title={rich(w.title)} />
        <ul className="why">
          {w.items.map((p, n) => (
            <li key={p.title + n}><span className="why__no" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span><span className="why__icon">{ICONS[n] || DEFAULT_ICON}</span><h3>{p.title}</h3><p>{p.text}</p><i className="why__bar" aria-hidden="true" /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
