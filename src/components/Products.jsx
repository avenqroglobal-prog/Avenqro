import SectionHead from './SectionHead.jsx'
import { PRODUCTS, slug } from '../data.js'

export default function Products() {
  return (
    <section id="products" className="section section--alt">
      <div className="container">
        <SectionHead no="03" label="Products" title="Four products, each sourced from its home region." />
        <div className="products">
          {PRODUCTS.map((p, i) => (
            <article className="product" id={`product-${slug(p.name)}`} key={p.name}>
              <img className="product__img" src={p.image} alt={p.name} loading="lazy" />
              <div className="product__info">
                <span className="product__no">0{i + 1}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <table className="specs">
                  <tbody>
                    {p.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
                  </tbody>
                </table>
                <a href="#contact" className="textlink" onClick={() => window.dispatchEvent(new CustomEvent('avenqro:enquire', { detail: p.name }))}>Request a quote for {p.name.toLowerCase()} →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
