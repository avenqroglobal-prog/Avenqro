import SectionHead from './SectionHead.jsx'
import { PHOTOS } from '../data.js'

const I = (d) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">{d}</svg>
)
const SERVICES = [
  { title: 'Export', text: 'We export onions, green and red chillies and rice to importers in the UAE, Qatar, the UK and Europe.', icon: I(<><path d="M3 17h13l5-5-5-5H3" /><path d="M8 12h10" /></>) },
  { title: 'Sourcing', text: 'We buy directly from growers and millers in Nashik, Guntur, Telangana and Andhra Pradesh.', icon: I(<><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>) },
  { title: 'Quality and packing', text: 'Every lot is graded, inspected and packed to the buyer\'s specification before it ships.', icon: I(<><path d="M12 3l8 4v10l-8 4-8-4V7z" /><path d="M4 7l8 4 8-4M12 11v10" /></>) },
  { title: 'Documents and shipping', text: 'We prepare the export paperwork and arrange sea or air freight to your destination port.', icon: I(<><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>) },
]

export default function Services() {
  return (
    <section id="services" className="section section--photo" style={{ backgroundImage: `url(${PHOTOS.port})` }}>
      <div className="container">
        <SectionHead light center no="02" label="What we do" title="Everything an importer needs, handled by one team." />
        <div className="services">
          {SERVICES.map((s) => (
            <article className="service" key={s.title}>
              <span className="service__icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
