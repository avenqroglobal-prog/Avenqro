import SectionHead from './SectionHead.jsx'
import { PRODUCTS } from '../data.js'

export default function Products() {
  return (
    <section id="products" className="section section--sand">
      <div className="container">
        <SectionHead label="Our products" title="Four products, each from its home region." />
        <div className="products">
          {PRODUCTS.map((p) => (
            <article className="card" key={p.name}>
              <div className="card__img"><img src={p.image} alt={p.name} loading="lazy" /></div>
              <div className="card__body">
                <span className="card__origin">{p.origin}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <a href="#contact" className="textlink">Request a quote →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
