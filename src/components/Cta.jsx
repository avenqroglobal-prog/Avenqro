import { PRODUCTS, SITE } from '../data.js'
import { rich } from '../rich.jsx'

const COLORS = ['#9B2A8A', '#2EAA55', '#D8232A', '#D9A02B', '#F5A524', '#14907F', '#E8C21A']

export default function Cta() {
  const c = SITE.cta
  return (
    <section className="cta cta-sec">
      <div className="container">
        <div className="cta__panel cta__inner">
          <span className="cta__eyebrow"><i aria-hidden="true" />{c.eyebrow}</span>
          <h2>{rich(c.title)}</h2>
          <p>{c.text}</p>
          <ul className="cta__chips" aria-label="Products we export">
            {PRODUCTS.map((p, n) => <li key={p.name} style={{ '--c': COLORS[n % COLORS.length] }}>{p.name}</li>)}
          </ul>
          <div className="cta__actions">
            <a href="#contact" className="btn btn--lg cta__btn">{c.button} <i aria-hidden="true">→</i></a>
            <a href="#products" className="cta__link">{c.link}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
