import { useEffect, useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { PHOTOS } from '../data.js'

const ITEMS = [
  { src: PHOTOS.onions, alt: 'Onions', big: true },
  { src: PHOTOS.green, alt: 'Green chilli' },
  { src: PHOTOS.red, alt: 'Red chilli' },
  { src: PHOTOS.rice, alt: 'Rice', big: true },
  { src: PHOTOS.port, alt: 'Container port' },
  { src: PHOTOS.hero, alt: 'Crop fields' },
]

export default function Gallery() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    if (open === null) return
    const key = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % ITEMS.length)
      if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + ITEMS.length) % ITEMS.length)
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [open])

  return (
    <section id="gallery" className="section">
      <div className="container">
        <SectionHead no="07" label="Gallery" title="From the field to the port." />
        <div className="gallery">
          {ITEMS.map((g, n) => (
            <button type="button" key={g.alt} className={`gallery__item ${g.big ? 'is-big' : ''}`} onClick={() => setOpen(n)} aria-label={`Open photo: ${g.alt}`}>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <span>{g.alt}</span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={ITEMS[open].alt} onClick={() => setOpen(null)}>
          <img src={ITEMS[open].src.replace('w=1400', 'w=1800')} alt={ITEMS[open].alt} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="lightbox__close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          <button type="button" className="arrow arrow--prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + ITEMS.length) % ITEMS.length) }}>‹</button>
          <button type="button" className="arrow arrow--next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % ITEMS.length) }}>›</button>
        </div>
      )}
    </section>
  )
}
