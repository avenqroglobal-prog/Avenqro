import { useEffect } from 'react'

const SELECTOR = '.head, .about__title, .about__copy, .about__img, .card, .market, .steps li, .person, .contact__info, .form'

// Scroll-reveal: fades elements up as they enter the viewport. Skipped for reduced-motion users.
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const els = [...document.querySelectorAll(SELECTOR)]
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    els.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.matches(SELECTOR))
      el.style.setProperty('--d', `${Math.max(0, sibs.indexOf(el)) * 90}ms`)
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
