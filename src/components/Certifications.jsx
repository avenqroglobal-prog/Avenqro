import SectionHead from './SectionHead.jsx'
import { SITE } from '../data.js'
import { rich } from '../rich.jsx'

// Renders only once certificates are added in the admin (Page content → Certificates).
export default function Certifications() {
  const CERTIFICATIONS = SITE.certs.items.filter((c) => c && (c.name || c.image || c.file))
  if (!CERTIFICATIONS.length) return null
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHead label={SITE.certs.label} title={rich(SITE.certs.title)} />
        <ul className="certs">
          {CERTIFICATIONS.map((c, n) => {
            const href = c.file || ''
            const body = (
              <>
                {c.image ? <img src={c.image} alt={c.name} loading="lazy" /> : href ? <span className="cert__pdf" aria-hidden="true">PDF</span> : null}
                <strong>{c.name}</strong>
                {c.text && <small>{c.text}</small>}
                {href && <em>View certificate →</em>}
              </>
            )
            return <li key={c.name + n}>{href ? <a href={href} target="_blank" rel="noreferrer">{body}</a> : <div className="cert__in">{body}</div>}</li>
          })}
        </ul>
      </div>
    </section>
  )
}
