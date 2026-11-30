import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { BRAND, CONTACT, MENU } from '../data.js'
import { InstagramIcon, FacebookIcon, LinkedInIcon } from './Icons.jsx'

const SECTION_IDS = ['about', 'why', 'team', 'services', 'products', 'markets', 'process', 'gallery', 'contact']

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Highlight the nav item for the section currently on screen.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    SECTION_IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  // Lock page scroll and allow Esc while the mobile drawer is open.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const key = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', key)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', key) }
  }, [open])

  const isActive = (item) => {
    const ids = [item.href.slice(1), ...(item.children || []).map((c) => c.href.slice(1))]
    return ids.includes(active) || (item.label === 'Products' && active.startsWith('product-'))
  }
  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#main" className="skip">Skip to content</a>
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__socials">
            <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" className="topbar__social" aria-label={`Instagram @${BRAND.instagram}`}><InstagramIcon size={16} /> @{BRAND.instagram}</a>
            {BRAND.facebookUrl && <a href={BRAND.facebookUrl} target="_blank" rel="noreferrer" className="topbar__icon" aria-label="Facebook page" title="Facebook"><FacebookIcon size={16} /></a>}
            {BRAND.linkedinUrl && <a href={BRAND.linkedinUrl} target="_blank" rel="noreferrer" className="topbar__icon" aria-label="LinkedIn page" title="LinkedIn"><LinkedInIcon size={16} /></a>}
          </span>
          <span className="topbar__tag">Exporters of fresh produce and spices from India</span>
          <span className="topbar__links">
            <a href={`mailto:${CONTACT.email}`} className="topbar__mail">{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}>{CONTACT.phone}</a>
          </span>
        </div>
      </div>
      <div className="navbar">
        <div className="container navbar__inner">
          <Logo center light={!scrolled && !open} />
          <nav id="site-nav" className="navbar__links" aria-label="Main">
            <div className="drawer__head"><Logo /><button type="button" className="drawer__close" aria-label="Close menu" onClick={close}>×</button></div>
            {MENU.map((n) => n.children ? (
              <div className={`has-sub ${isActive(n) ? 'is-active' : ''}`} key={n.label}>
                <a href={n.href} onClick={close}>{n.label}<i className="caret" aria-hidden="true" /></a>
                <div className="sub">{n.children.map((c) => <a key={c.label} href={c.href} onClick={close}>{c.label}</a>)}</div>
              </div>
            ) : (
              <a key={n.href} href={n.href} className={isActive(n) ? 'is-active' : ''} onClick={close}>{n.label}</a>
            ))}
            <a href="#contact" className="btn btn--solid navbar__cta-mobile" onClick={close}>Get in touch</a>
          </nav>
          <a href="#contact" className="btn btn--solid navbar__cta">Get in touch</a>
          <button type="button" className="navbar__toggle" aria-label="Open menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
      <div className="scrim" onClick={close} aria-hidden="true" />
    </header>
  )
}
