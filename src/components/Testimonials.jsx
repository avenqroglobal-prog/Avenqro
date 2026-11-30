import SectionHead from './SectionHead.jsx'
import { SITE } from '../data.js'
import { rich } from '../rich.jsx'

// Renders only when real reviews are added to TESTIMONIALS in data.js.
export default function Testimonials() {
  const TESTIMONIALS = SITE.testimonials.items.filter((t) => t && (t.name || t.text))
  if (!TESTIMONIALS.length) return null
  return (
    <section id="testimonials" className="section section--alt">
      <div className="container">
        <SectionHead no="" label={SITE.testimonials.label} title={rich(SITE.testimonials.title)} />
        <div className="quotes">
          {TESTIMONIALS.map((t) => (
            <figure className="quote" key={t.name + t.text}>
              <blockquote>{t.text}</blockquote>
              <figcaption><strong>{t.name}</strong><span>{t.country}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
