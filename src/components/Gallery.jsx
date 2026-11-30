import { useEffect, useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { GALLERY as ITEMS, youtubeId } from '../data.js'

const yt = (g) => (g.type === 'video' ? youtubeId(g.src) : '')
const thumb = (g) => (yt(g) ? `https://img.youtube.com/vi/${yt(g)}/hqdefault.jpg` : g.src)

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
          <p className="gallery__hint">Tap any photo or video to view it full screen.</p>
        </SectionHead>
        <div className="gallery">
          {ITEMS.map((g, n) => (
            <button type="button" key={g.alt} className={`gallery__item ${g.cls || ''}`} style={{ '--gc': g.c }} onClick={() => setOpen(n)} aria-label={`Open ${g.type === 'video' ? 'video' : 'photo'}: ${g.alt}`}>
              {g.type === 'video' && !yt(g)
                ? <video src={g.src + '#t=0.1'} muted playsInline preload="metadata" aria-hidden="true" />
                : <img src={thumb(g)} alt={g.alt} loading="lazy" />}
              {g.type === 'video' && <b className="gallery__play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></b>}
              <span className="gallery__cap"><i aria-hidden="true" />{g.alt}<em>{g.tag}</em></span>
              <u className="gallery__zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></svg></u>
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={ITEMS[open].alt} onClick={() => setOpen(null)}>
          {ITEMS[open].type === 'video'
            ? (yt(ITEMS[open])
              ? <iframe className="lightbox__video" src={`https://www.youtube-nocookie.com/embed/${yt(ITEMS[open])}?autoplay=1&rel=0`} title={ITEMS[open].alt} allow="autoplay; encrypted-media; fullscreen" allowFullScreen onClick={(e) => e.stopPropagation()} />
              : <video className="lightbox__video" src={ITEMS[open].src} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />)
            : <img src={ITEMS[open].src.replace('w=1400', 'w=1800')} alt={ITEMS[open].alt} onClick={(e) => e.stopPropagation()} />}
          <button type="button" className="lightbox__close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          <button type="button" className="arrow arrow--prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + ITEMS.length) % ITEMS.length) }}>‹</button>
          <button type="button" className="arrow arrow--next" aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % ITEMS.length) }}>›</button>
        </div>
      )}
    </section>
  )
}
