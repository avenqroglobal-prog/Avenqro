import { useEffect, useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { PHOTOS } from '../data.js'

const ITEMS = [
  { src: PHOTOS.onions, alt: 'Onions', tag: 'Nashik', c: '#9B2A8A', cls: 'g-hero' },
  { src: PHOTOS.green, alt: 'Green chilli', tag: 'Guntur', c: '#2EAA55' },
  { src: PHOTOS.red, alt: 'Red chilli', tag: 'Guntur & Khammam', c: '#D8232A' },
  { src: PHOTOS.rice, alt: 'Rice', tag: 'Telangana & AP', c: '#D9A02B', cls: 'g-wide' },
  { src: PHOTOS.turmeric, alt: 'Turmeric', tag: 'Nizamabad', c: '#F5A524' },
  { src: PHOTOS.coconut, alt: 'Tender coconut', tag: 'AP, Kerala & TN', c: '#14907F' },
  { src: PHOTOS.banana, alt: 'Bananas', tag: 'AP & Kerala', c: '#E8C21A', cls: 'g-wide' },
  { src: PHOTOS.port, alt: 'Container port', tag: 'Shipping', c: '#E3B65C', cls: 'g-wide' },
  { src: PHOTOS.hero, alt: 'Crop fields', tag: 'At source', c: '#E3B65C', cls: 'g-wide' },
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
        <SectionHead center no="07" label="Gallery" title={<>From the <span className="hl">field to the port</span>.</>}>
          <p className="gallery__hint">Tap any photo to view it full screen.</p>
        </SectionHead>
        <div className="gallery">
          {ITEMS.map((g, n) => (
            <button type="button" key={g.alt} className={`gallery__item ${g.cls || ''}`} style={{ '--gc': g.c }} onClick={() => setOpen(n)} aria-label={`Open photo: ${g.alt}`}>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <span className="gallery__cap"><i aria-hidden="true" />{g.alt}<em>{g.tag}</em></span>
              <u className="gallery__zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg></u>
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
