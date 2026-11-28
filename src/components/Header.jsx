import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { BRAND, CONTACT, NAV } from '../data.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <span>Exporters of onions, chillies and rice from India</span>
          <span className="topbar__links">
            <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer">Instagram: @{BRAND.instagram}</a>
            <span>{CONTACT.email}</span>
            <span>{CONTACT.phone}</span>
          </span>
        </div>
      </div>
      <div className="navbar">
        <div className="container navbar__inner">
          <Logo light={!scrolled && !open} />
          <nav className="navbar__links" aria-label="Main">
            {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
            <a href="#contact" className="btn btn--solid navbar__cta-mobile" onClick={() => setOpen(false)}>Get in touch</a>
          </nav>
          <a href="#contact" className="btn btn--solid navbar__cta">Get in touch</a>
          <button type="button" className="navbar__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
