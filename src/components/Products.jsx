import SectionHead from './SectionHead.jsx'
import { PRODUCTS, slug } from '../data.js'

// each product carries its own colour: edge line, number, underline, tag dot and spec labels
const TONES = {
  onions: ['#4A0F42', '#7A1F69'],
  'green-chilli': ['#07471B', '#0E7A30'],
  'red-chilli': ['#7A0509', '#B30F14'],
  rice: ['#6E4606', '#A87414'],
}

export default function Products() {
  return (
    <section id="products" className="section section--alt">
      <div className="container">
        <SectionHead center no="03" label="Products" title={<><span className="hl">Four products</span>, each sourced from its home region.</>} />
        <nav className="pchips" aria-label="Jump to a product">
          {PRODUCTS.map((p, i) => (
            <a className="pchip" href={`#product-${slug(p.name)}`} key={p.name} style={{ '--i': i }}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <span>{p.name}</span>
              <i aria-hidden="true">↓</i>
            </a>
          ))}
        </nav>
        <div className="products">
          {PRODUCTS.map((p, i) => (
            <article className="product" id={`product-${slug(p.name)}`} key={p.name} style={{ '--pc': (TONES[slug(p.name)] || TONES.rice)[0], '--pc-l': (TONES[slug(p.name)] || TONES.rice)[1] }}>
              <span className="product__glow" aria-hidden="true" />
              <div className="product__media">
                <img className="product__img" src={p.image} alt={p.name} loading="lazy" />
                <span className="product__tag"><i aria-hidden="true" />{p.specs[0][1]}</span>
              </div>
              <div className="product__info">
                <span className="product__no" aria-hidden="true">0{i + 1}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <dl className="specs">
                  {p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <a href="#contact" className="btn btn--solid product__cta" onClick={() => window.dispatchEvent(new CustomEvent('avenqro:enquire', { detail: p.name }))}>Request a quote<span aria-hidden="true">→</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
