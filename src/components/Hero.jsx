import { PHOTOS, KEY_FACTS } from '../data.js'

const HEADLINE = 'Onions, chillies and rice from India to the Gulf, the UK and Europe.'.split(' ')

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${PHOTOS.hero})` }} role="img" aria-label="Green crop fields in India" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="container hero__inner">
        <span className="hero__eyebrow">Avenqro Imports &amp; Exports</span>
        <h1 aria-label={HEADLINE.join(' ')}>
          {HEADLINE.map((w, i) => (
            <span className="word" aria-hidden="true" key={i}><span style={{ animationDelay: `${0.35 + i * 0.07}s` }}>{w}</span></span>
          ))}
        </h1>
        <p>
          Avenqro sources directly from growers and millers in Nashik, Guntur, Telangana and Andhra Pradesh, and exports to importers
          with the grading, packing and paperwork they need.
        </p>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--solid btn--lg">Request a quote <i aria-hidden="true">→</i></a>
          <a href="#products" className="btn btn--line btn--lg">View products</a>
        </div>
      </div>
      <div className="hero__facts">
        <div className="container facts">
          {KEY_FACTS.map((f) => (
            <div className="fact" key={f.label}>
              <span className="fact__label">{f.label}</span>
              <span className="fact__value">{f.value}</span>
            </div>
          ))}
        </div>
      </div>
    <a href="#about" className="hero__scroll" aria-label="Scroll down"><span /></a>
    </section>
  )
}
