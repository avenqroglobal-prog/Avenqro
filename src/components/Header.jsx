import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { NAV } from '../data.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container header__inner">
        <Logo />
        <nav className="header__links" aria-label="Main">
          {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
          <a href="#contact" className="btn btn--amber header__cta-mobile" onClick={() => setOpen(false)}>Request a quote</a>
        </nav>
        <a href="#contact" className="btn btn--amber header__cta">Request a quote</a>
        <button type="button" className="header__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
