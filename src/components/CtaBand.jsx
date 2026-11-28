import Icon from './Icon.jsx'
import { PHOTOS } from '../data.js'

export default function CtaBand() {
  return (
    <section className="cta" style={{ backgroundImage: `url(${PHOTOS.port})` }}>
      <div className="cta__shade" aria-hidden="true" />
      <div className="container cta__inner">
        <div>
          <h2>Ready to source from India?</h2>
          <p>Tell us what you need and we will send pricing and a shipping schedule.</p>
        </div>
        <a href="#contact" className="btn btn--gold btn--lg">Request a quote <Icon name="arrow" size={18} /></a>
      </div>
    </section>
  )
}
