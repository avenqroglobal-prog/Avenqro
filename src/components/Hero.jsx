import Icon from './Icon.jsx'
import { PHOTOS, PRODUCTS } from '../data.js'

const TILES = [
  { title: 'Nashik Onions', sub: 'Graded and cured for export', image: PRODUCTS[0].image },
  { title: 'Guntur Chillies', sub: 'Green and dried red', image: PRODUCTS[2].image },
  { title: 'Telangana and AP Rice', sub: 'Milled to specification', image: PRODUCTS[3].image },
]

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${PHOTOS.hero})` }} role="img" aria-label="Green crop fields in India" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="pill"><span className="pill__dot" /> Indian agri exporters</span>
          <h1>From Indian farms to <em>global markets.</em></h1>
          <p>
            Avenqro exports Nashik onions, Guntur chillies and premium rice from Telangana and Andhra Pradesh to importers in the UAE,
            Qatar, the United Kingdom and Europe, with the quality, packing and paperwork international buyers expect.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--gold btn--lg">Request a quote <Icon name="arrow" size={18} /></a>
            <a href="#products" className="btn btn--outline btn--lg">Learn more <Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </div>
      <div className="container hero__tiles">
        {TILES.map((t) => (
          <a href="#products" className="tile" key={t.title}>
            <img src={t.image} alt="" loading="lazy" />
            <span className="tile__shade" aria-hidden="true" />
            <span className="tile__text"><strong>{t.title}</strong><small>{t.sub}</small></span>
          </a>
        ))}
      </div>
    </section>
  )
}
