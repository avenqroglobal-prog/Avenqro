import { PHOTOS } from '../data.js'

const TILES = [
  { src: PHOTOS.onions, label: 'Onions' },
  { src: PHOTOS.green, label: 'Green chilli' },
  { src: PHOTOS.red, label: 'Red chilli' },
  { src: PHOTOS.rice, label: 'Rice' },
]
const TICKER = ['Onions', 'Green chilli', 'Red chilli', 'Rice', 'UAE', 'Qatar', 'United Kingdom', 'Europe']

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow">Exporters from India</span>
          <h1>Farm-fresh onions, chillies and rice. Delivered worldwide.</h1>
          <p>
            Avenqro sources directly from growers in Nashik, Guntur, Telangana and Andhra Pradesh and ships to importers in the UAE,
            Qatar, the UK and Europe.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--amber btn--lg">Request a quote <i aria-hidden="true">→</i></a>
            <a href="#products" className="btn btn--ghost btn--lg">Explore products</a>
          </div>
        </div>
        <div className="hero__tiles" aria-label="Our products">
          {TILES.map((t) => (
            <figure className="tile" key={t.label}>
              <img src={t.src} alt={t.label} />
              <figcaption>{t.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((k) => <div className="ticker__set" key={k}>{TICKER.map((t) => <span key={t + k}>{t}</span>)}</div>)}
        </div>
      </div>
    </section>
  )
}
