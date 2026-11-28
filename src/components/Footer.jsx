import Logo from './Logo.jsx'
import { BRAND } from '../data.js'

const COLS = [
  ['Products', [['Onions', '#products'], ['Green chilli', '#products'], ['Red chilli', '#products'], ['Rice', '#products']]],
  ['Markets', [['UAE', '#sourcing'], ['Qatar', '#sourcing'], ['United Kingdom', '#sourcing'], ['Europe', '#sourcing']]],
  ['Company', [['About', '#about'], ['Process', '#process'], ['Leadership', '#team'], ['Contact', '#contact']]],
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p>Exporters of Indian onions, chillies and rice to the UAE, Qatar, the United Kingdom and Europe.</p>
          </div>
          {COLS.map(([title, links]) => (
            <div className="footer__col" key={title}>
              <span className="eyebrow eyebrow--gold">{title}</span>
              {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Avenqro Imports &amp; Exports. All rights reserved.</span>
          <span>@{BRAND.instagram} · Developed by @kittus.dev</span>
        </div>
      </div>
    </footer>
  )
}
