import { useState } from 'react'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { BRAND, CONTACT, NAV } from '../data.js'
import { useScrolled } from '../hooks.js'

export default function Header() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__tag"><Icon name="globe" size={15} color="var(--gold)" /> Exporting from India to the UAE, Qatar, UK and Europe</span>
          <span className="topbar__links">
            <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer"><Icon name="insta" size={15} /> @{BRAND.instagram}</a>
            <span><Icon name="mail" size={15} /> {CONTACT.email}</span>
            <span><Icon name="phone" size={15} /> {CONTACT.phone}</span>
          </span>
        </div>
      </div>
      <div className="navbar">
        <div className="container navbar__inner">
          <Logo light={!scrolled} />
          <nav className="navbar__links" aria-label="Main">
            {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
            <a href="#contact" className="btn btn--gold navbar__cta-mobile" onClick={() => setOpen(false)}>Request a quote</a>
          </nav>
          <a href="#contact" className="btn btn--gold navbar__cta">Request a quote <Icon name="arrow" size={16} /></a>
          <button type="button" className="navbar__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>
    </header>
  )
}
