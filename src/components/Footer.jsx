import Logo from './Logo.jsx'
import { BRAND, CONTACT, NAV, PRODUCTS, SITE, slug } from '../data.js'
import { InstagramIcon, FacebookIcon, LinkedInIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo light />
          <p>{SITE.footer.about}</p>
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
          <div className="footer__follow">
            <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Instagram @${BRAND.instagram}`} title="Instagram"><InstagramIcon size={18} /></a>
            {BRAND.facebookUrl && <a href={BRAND.facebookUrl} target="_blank" rel="noreferrer" aria-label="Facebook page" title="Facebook"><FacebookIcon size={18} /></a>}
            {BRAND.linkedinUrl && <a href={BRAND.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn page" title="LinkedIn"><LinkedInIcon size={18} /></a>}
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bar">
          <span>© {new Date().getFullYear()} {BRAND.full}. All rights reserved.</span>
          <span className="footer__credit">
            {SITE.footer.creditText}
            {SITE.footer.creditHandle && (
              <a href={`https://instagram.com/${SITE.footer.creditHandle.replace(/^@/, '')}`} target="_blank" rel="noreferrer" aria-label={`${SITE.footer.creditText} ${SITE.footer.creditHandle} on Instagram`}>
                <InstagramIcon size={14} /> @{SITE.footer.creditHandle.replace(/^@/, '')}
              </a>
            )}
          </span>
        </div>
      </div>
    </footer>
  )
}
