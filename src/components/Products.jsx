import { useRef, useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { PRODUCTS, slug } from '../data.js'

// each product carries its own colour: edge line, number, underline, tag dot and spec labels
const TONES = {
  onions: ['#4A0F42', '#7A1F69'],
  'green-chilli': ['#07471B', '#0E7A30'],
  'red-chilli': ['#7A0509', '#B30F14'],
  rice: ['#6E4606', '#A87414'],
  turmeric: ['#7A3E05', '#C26A0A'],
  'tender-coconut': ['#0B5E55', '#14907F'],
  bananas: ['#7F6400', '#B89200'],
}

// One photo, or a swipeable slider when a product has several photos.
function Media({ product }) {
  const list = (product.images && product.images.length ? product.images : [product.image]).filter(Boolean)
  const [i, setI] = useState(0)
  const x0 = useRef(null)
  const n = list.length
  const go = (d) => setI((v) => (v + d + n) % n)
  return (
    <div className="product__media" onTouchStart={(e) => { x0.current = e.touches[0].clientX }} onTouchEnd={(e) => { if (n > 1 && x0.current !== null) { const dx = e.changedTouches[0].clientX - x0.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1) } x0.current = null }}>
      <img className="product__img" key={i} src={list[i % (n || 1)] || product.image} alt={`${product.name}${n > 1 ? `, photo ${i + 1} of ${n}` : ''}`} loading="lazy" decoding="async" />
      {n > 1 && <img src={list[(i + 1) % n]} alt="" aria-hidden="true" width="1" height="1" style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }} />}
      <span className="product__tag"><i aria-hidden="true" />{product.specs[0][1]}</span>
      {n > 1 && (
        <>
          <button type="button" className="pslide pslide--prev" aria-label="Previous photo" onClick={() => go(-1)}>‹</button>
          <button type="button" className="pslide pslide--next" aria-label="Next photo" onClick={() => go(1)}>›</button>
          <div className="pdots" role="tablist" aria-label="Photos">{list.map((_, k) => <button type="button" key={k} role="tab" aria-selected={k === i} aria-label={`Photo ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
        </>
      )}
    </div>
  )
}

export default function Products() {
  return (
    <section id="products" className="section section--alt">
      <div className="container">
        <SectionHead center no="03" label="Our range" title={<><span className="hl">Our products</span>, sourced fresh from their home regions.</>} />
        <nav className="pchips" aria-label="Jump to a product">
          {PRODUCTS.map((p, i) => (
            <a className="pchip" href={`#product-${slug(p.name)}`} key={p.name} style={{ '--i': i }}>
              <b aria-hidden="true" style={{ background: (TONES[slug(p.name)] || TONES.rice)[1] }} />
              <span>{p.name}</span>
              <i aria-hidden="true">↓</i>
            </a>
          ))}
        </nav>
        <div className="products">
          {PRODUCTS.map((p, i) => (
            <article className="product" id={`product-${slug(p.name)}`} key={p.name} style={{ '--pc': (TONES[slug(p.name)] || TONES.rice)[0], '--pc-l': (TONES[slug(p.name)] || TONES.rice)[1] }}>
              <span className="product__glow" aria-hidden="true" />
              <Media product={p} />
              <div className="product__info">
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
