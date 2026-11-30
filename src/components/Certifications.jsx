import SectionHead from './SectionHead.jsx'
import { SITE } from '../data.js'
import { rich } from '../rich.jsx'

// Renders only when real memberships/certificates are added to CERTIFICATIONS in data.js.
export default function Certifications() {
  const CERTIFICATIONS = SITE.certs.items
  if (!CERTIFICATIONS.length) return null
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHead no="" label={SITE.certs.label} title={rich(SITE.certs.title)} />
        <ul className="certs">
          {CERTIFICATIONS.map((c) => (
            <li key={c.name + (c.image || '')}>{c.image ? <img src={c.image} alt={c.name} loading="lazy" /> : <span>{c.name}</span>}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
