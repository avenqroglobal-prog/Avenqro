import { useEffect } from 'react'

const SELECTOR = '.head, .about__img, .about__copy, .product, .product__img, .markets li, .steps li, .docs, .person, .contact__info, .form, .why li, .cta__inner, .service, .gallery__item, .quote, .certs li'

// Scroll-reveal: fades elements up as they enter the viewport. Skipped for reduced-motion users.
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const els = [...document.querySelectorAll(SELECTOR)]
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in'); io.unobserve(e.target)
          // the photo is clip-masked until revealed, so it can never report itself as visible: open it with its card
          // wait until the photo has actually loaded, so the wipe never shows an empty grey box (uploaded photos are bigger than the stock ones)
          e.target.querySelectorAll('.product__img').forEach((img) => {
            const open = () => img.classList.add('is-in')
            if (img.complete && img.naturalWidth > 0) { open(); return }
            img.loading = 'eager'
            const wait = new Promise((r) => setTimeout(r, 3000))
            Promise.race([img.decode ? img.decode() : new Promise((r) => { img.onload = r }), wait]).then(open, open)
          })
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    els.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.matches(SELECTOR))
      el.style.setProperty('--d', `${Math.max(0, sibs.indexOf(el)) * 30}ms`)
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
}

// Thin progress bar showing how far down the page the visitor is.
export function useScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById('progress')
    if (!bar) return
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
}

// Slow parallax on the hero photo while it is on screen.
export function useParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bg = document.querySelector('.hero__bg')
    if (!bg) return
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        if (y < 1400) bg.style.setProperty('--py', `${y * 0.25}px`)
      })
    }
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])
}
