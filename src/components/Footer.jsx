import Logo from './Logo.jsx'
import { BRAND, CONTACT, NAV, PRODUCTS, slug } from '../data.js'
import { InstagramIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo light />
          <p>Exporters of fresh produce and spices from India to the UAE, Qatar, the UK, Europe, Australia, the USA, Sri Lanka and Africa.</p>
        </div>
        <div className="footer__col">
          <h4>Pages</h4>
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </div>
        <div className="footer__col">
          <h4>Products</h4>
          {PRODUCTS.map((p) => <a key={p.name} href={`#product-${slug(p.name)}`}>{p.name}</a>)}
        </div>
        <div className="footer__col">
          <h4>Contact</h4>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}>{CONTACT.phone}</a>
          <span>{CONTACT.address}</span>
          {CONTACT.mapUrl && <a href={CONTACT.mapUrl} target="_blank" rel="noreferrer">Get directions</a>}
          <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" className="footer__social" aria-label={`Instagram @${BRAND.instagram}`}><InstagramIcon size={18} /> @{BRAND.instagram}</a>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bar">
          <span>© {new Date().getFullYear()} {BRAND.full}. All rights reserved.</span>
          <span>Developed by @kittus.dev</span>
        </div>
      </div>
    </footer>
  )
}
