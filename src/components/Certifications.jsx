import SectionHead from './SectionHead.jsx'
import { CERTIFICATIONS } from '../data.js'

// Renders only when real memberships/certificates are added to CERTIFICATIONS in data.js.
export default function Certifications() {
  if (!CERTIFICATIONS.length) return null
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHead no="" label="Membership and certification" title="Registered and certified." />
        <ul className="certs">
          {CERTIFICATIONS.map((c) => (
            <li key={c.name}>{c.image ? <img src={c.image} alt={c.name} loading="lazy" /> : <span>{c.name}</span>}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
