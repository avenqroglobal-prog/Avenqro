import SectionHead from './SectionHead.jsx'
import { TESTIMONIALS } from '../data.js'

// Renders only when real reviews are added to TESTIMONIALS in data.js.
export default function Testimonials() {
  if (!TESTIMONIALS.length) return null
  return (
    <section id="testimonials" className="section section--alt">
      <div className="container">
        <SectionHead no="" label="Client feedback" title="What our buyers say." />
        <div className="quotes">
          {TESTIMONIALS.map((t) => (
            <figure className="quote" key={t.name}>
              <blockquote>{t.text}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.country}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
