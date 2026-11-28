import Logo from './Logo.jsx'
import { BRAND, CONTACT, NAV } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo light />
          <p>Exporters of onions, chillies and rice from India to the UAE, Qatar, the United Kingdom and Europe.</p>
        </div>
        <div className="footer__col">
          <h4>Pages</h4>
          {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </div>
        <div className="footer__col">
          <h4>Products</h4>
          <a href="#products">Onions</a><a href="#products">Green chilli</a><a href="#products">Red chilli</a><a href="#products">Rice</a>
        </div>
        <div className="footer__col">
          <h4>Contact</h4>
          <span>{CONTACT.email}</span>
          <span>{CONTACT.phone}</span>
          <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer">@{BRAND.instagram}</a>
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
