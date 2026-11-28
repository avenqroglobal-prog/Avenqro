import Art from './Art.jsx'
import SectionHead from './SectionHead.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import { PRODUCTS, DESTINATIONS } from '../data.js'

function ProductCard({ product, index }) {
  return (
    <Reveal as="article" className="card product" delay={index * 90}>
      <div className="product__media" style={{ background: product.tone }}>
        {product.image
          ? <img src={product.image} alt={product.name} loading="lazy" />
          : <Art kind={product.art} className="product__art" />}
        <span className="product__shade" aria-hidden="true" />
        <span className="product__index">0{index + 1}</span>
        <div className="product__caption">
          <span className="product__origin"><Icon name="pin" size={14} /> {product.origin}</span>
          <h3>{product.name}</h3>
        </div>
      </div>
      <div className="product__body">
        <p>{product.description}</p>
        <dl className="product__specs">
          <div><dt>Destinations</dt><dd>{DESTINATIONS.join(' · ')}</dd></div>
          <div><dt>Packing</dt><dd>Per buyer specification</dd></div>
        </dl>
        <a href="#contact" className="link-arrow">Enquire about {product.name.toLowerCase()} <Icon name="arrow" size={16} /></a>
      </div>
    </Reveal>
  )
}

export default function Products() {
  return (
    <section id="products" className="section">
      <div className="container">
        <SectionHead eyebrow="Our products" title="Sourced at the origin, packed for export">
          <p className="section-head__aside">
            Each product comes from the region best known for it, then graded, packed and documented for international shipment.
          </p>
        </SectionHead>
        <div className="grid grid--4">
          {PRODUCTS.map((p, i) => <ProductCard key={p.name} product={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
