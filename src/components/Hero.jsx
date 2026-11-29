import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { PHOTOS, KEY_FACTS } from '../data.js'

const SLIDES = [
  { kicker: 'Welcome to', title: 'Avenqro Global Exports & Imports', text: 'Fresh produce and spices from India to the Gulf, Europe, the USA, Australia, Sri Lanka and Africa.', image: PHOTOS.hero, cta: ['Contact us', '#contact'], cta2: ['Our products', '#products'], chips: ['Onions', 'Chillies', 'Rice', 'Turmeric', 'Coconut', 'Bananas'], reach: 'UAE · Qatar · UK · Europe · USA · Australia · Sri Lanka · Africa', brand: true },
  { kicker: 'Direct from Nashik', title: 'Onions', tone: '#E07AD0', text: 'Firm, well-cured onions graded by size and packed for long sea voyages.', image: PHOTOS.onions, cta: ['View onions', '#products'] },
  { kicker: 'Direct from Guntur & Khammam', title: 'Green & red chilli', tone: '#FF5A4F', words: ['#3FE077', '#fff', '#FF5A4F', '#FF5A4F'], text: 'Fresh green and dried red chillies, packed to hold colour, heat and quality.', image: PHOTOS.red, cta: ['View chillies', '#products'] },
  { kicker: 'Telangana & Andhra Pradesh', title: 'Rice', tone: '#F4C453', text: 'Quality rice, milled and sorted to specification, in retail and bulk packing.', image: PHOTOS.rice, cta: ['View rice', '#products'] },
  { kicker: 'Nizamabad, Maharashtra & Karnataka', title: 'Turmeric', tone: '#F5A524', text: 'Turmeric with rich colour and aroma, cleaned, sorted and packed dry.', image: PHOTOS.turmeric, cta: ['View turmeric', '#products'] },
  { kicker: 'Andhra Pradesh, Kerala & Tamil Nadu', title: 'Tender coconut', tone: '#5FD8C4', text: 'Fresh tender coconuts, harvested young and packed to arrive full of water.', image: PHOTOS.coconut, cta: ['View coconuts', '#products'] },
  { kicker: 'Andhra Pradesh & Kerala', title: 'Bananas', tone: '#F7D84A', text: 'Fresh bananas, harvested at the right stage and packed to ripen on arrival.', image: PHOTOS.banana, cta: ['View bananas', '#products'] },
]
const DELAY = 3000
const ico = (d) => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
const FACT_ICONS = [
  ico(<><path d="M21 8 12 3 3 8v8l9 5 9-5V8z" /><path d="m3 8 9 5 9-5M12 13v8" /></>),
  ico(<><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></>),
  ico(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.800 2.600 4 5.600 4 9s-1.200 6.400-4 9c-2.800-2.600-4-5.600-4-9s1.200-6.400 4-9z" /></>),
]

export default function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [intro, setIntro] = useState(true) // first-load entrance plays once, on the first slide
  const touch = useRef(null)
  const factsRef = useRef(null)
  const [seen, setSeen] = useState(false) // facts panel animates in when scrolled into view
  useEffect(() => {
    const el = factsRef.current
    if (!el || !('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const go = useCallback((n) => setI((n + SLIDES.length) % SLIDES.length), [])

  useEffect(() => { if (i !== 0) setIntro(false) }, [i])
  const wait = intro && i === 0 ? 5200 : DELAY

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => go(i + 1), wait)
    return () => clearTimeout(t)
  }, [i, paused, go, wait])

  return (
    <section id="top" className="hero" aria-roledescription="carousel" aria-label="Featured products">
      <div
        className="stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY, moved: false, lock: null }; setPaused(true) }}
        onTouchMove={(e) => {
          const st = touch.current; if (!st) return
          const t = e.touches[0], dx = t.clientX - st.x, dy = t.clientY - st.y
          if (st.lock == null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) st.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
          if (st.lock !== 'x') return
          st.moved = true
        }}
        onTouchEnd={(e) => {
          const st = touch.current; touch.current = null
          setPaused(false)
          if (!st) return
          const t = e.changedTouches[0], dx = t.clientX - st.x
          if (st.moved && Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1))
          else if (!st.moved && st.lock == null && !e.target.closest('a,button')) {
            const r = e.currentTarget.getBoundingClientRect()
            go(i + (t.clientX - r.left < r.width / 2 ? -1 : 1))
          }
        }}
        onTouchCancel={() => { touch.current = null; setPaused(false) }}
      >
        {SLIDES.map((s, n) => (
          <div className={`slide ${s.brand ? 'slide--brand' : ''} ${n === i ? 'is-active' : ''} ${intro && n === 0 ? 'is-intro' : ''}`} key={s.title} aria-hidden={n !== i} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${SLIDES.length}`}>
            <div className="slide__bg" style={{ backgroundImage: `url(${s.image})` }} />
            <div className="slide__shade" />
            <div className="container slide__content" style={s.tone ? { '--tone': s.tone } : undefined}>
              <span className="slide__kicker">{s.kicker}</span>
              <h1 className="slide__title" aria-label={s.title}>
                {s.title.split(' ').map((w, k) => (
                  <Fragment key={k}>{s.brand && k === 2 && <br aria-hidden="true" />}<span className="word" aria-hidden="true"><span className={s.brand && k >= 2 ? 'gold' : undefined} style={{ '--k': k, color: s.words ? s.words[k] : s.tone }}>{w}</span></span></Fragment>
                ))}
              </h1>
              <p className="slide__text">{s.text}</p>
              <div className="slide__actions">
                {s.brand
                  ? <a href={s.cta[1]} className="btn btn--gold btn--lg" tabIndex={n === i ? 0 : -1}>{s.cta[0]}</a>
                  : <a href={s.cta[1]} className="btn btn--outline btn--lg" tabIndex={n === i ? 0 : -1}>{s.cta[0]}</a>}
                {s.cta2 && <a href={s.cta2[1]} className="btn btn--outline btn--lg" tabIndex={n === i ? 0 : -1}>{s.cta2[0]}</a>}
              </div>
              {s.chips && (
                <div className="slide__trust">
                  <ul>{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                  <span>Shipping to {s.reach}</span>
                </div>
              )}
            </div>
          </div>
        ))}
        <button type="button" className="arrow arrow--prev" aria-label="Previous slide" onClick={() => go(i - 1)}>‹</button>
        <button type="button" className="arrow arrow--next" aria-label="Next slide" onClick={() => go(i + 1)}>›</button>
        <div className="dots" role="tablist" aria-label="Choose slide">
          {SLIDES.map((s, n) => (
            <button type="button" key={s.title} role="tab" aria-selected={n === i} aria-label={`Go to slide ${n + 1}`} className={`dot ${n === i ? 'is-active' : ''}`} onClick={() => go(n)}>
              {n === i && !paused && <i style={{ animationDuration: `${wait}ms` }} key={i} />}
            </button>
          ))}
        </div>
      </div>
      <div className="hero__facts">
        <div className={`container facts ${seen ? 'is-seen' : ''}`} ref={factsRef}>
          {KEY_FACTS.map((f, n) => (
            <div className="fact" key={f.label} style={{ '--n': n }}>
              <span className="fact__icon" aria-hidden="true">{FACT_ICONS[n]}</span>
              <span className="fact__body">
                <span className="fact__label">{f.label}</span>
                <span className="fact__value">{f.value}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
