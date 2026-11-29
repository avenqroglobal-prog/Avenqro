import SectionHead from './SectionHead.jsx'
import { PHOTOS } from '../data.js'

const I = (d) => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const SERVICES = [
  { title: 'Export', text: 'We export onions, chillies, rice, turmeric, tender coconuts and bananas to importers in the UAE, Qatar, the UK, Europe, Australia, the USA, Sri Lanka and Africa.',
    // container ship carrying stacked containers
    icon: I(<><path d="M4 30h40l-5 9H9z" fill="currentColor" fillOpacity=".18" /><path d="M10 30V24h8v6M18 24v-6h9v6M27 24h7v6" /><rect x="19.500" y="18" width="7" height="0.1" /><path d="M31 18V12h5v6M36 12v-2" /><path d="M2 43c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2 3 2 6 2 3-2 6-2" /></>) },
  { title: 'Sourcing', text: 'We buy directly from growers and millers across Telangana, Andhra Pradesh, Maharashtra, Karnataka, Kerala and Tamil Nadu.',
    // ear of rice/wheat on a stalk
    icon: I(<><path d="M24 43V20" /><path d="M24 14c-3-2-4-5-3.500-8 3 1 4.500 4 3.500 8zM24 14c3-2 4-5 3.500-8-3 1-4.500 4-3.500 8z" fill="currentColor" fillOpacity=".18" /><path d="M24 24c-3-1.500-5.500-4-6-7 3 .500 5.500 3 6 7zM24 24c3-1.500 5.500-4 6-7-3 .500-5.500 3-6 7z" fill="currentColor" fillOpacity=".18" /><path d="M24 33c-3-1.500-5.500-4-6-7 3 .500 5.500 3 6 7zM24 33c3-1.500 5.500-4 6-7-3 .500-5.500 3-6 7z" fill="currentColor" fillOpacity=".18" /><path d="M14 43c3-3 7-3 10 0 3-3 7-3 10 0" /></>) },
  { title: 'Quality and packing', text: 'Every lot is graded, inspected and packed to the buyer\'s specification before it ships.',
    // sealed carton with inspection tick
    icon: I(<><path d="M6 14 24 6l18 8v20L24 42 6 34z" fill="currentColor" fillOpacity=".12" /><path d="M6 14l18 8 18-8M24 22v20" /><circle cx="35" cy="35" r="9" fill="var(--forest)" /><path d="m30.500 35 3 3 5.500-6" /></>) },
  { title: 'Documents and shipping', text: 'We prepare the export paperwork and arrange sea or air freight to your destination port.',
    // export paperwork with stamp seal and aeroplane
    icon: I(<><path d="M10 5h19l9 9v29H10z" fill="currentColor" fillOpacity=".12" /><path d="M29 5v9h9M16 22h12M16 28h8" /><circle cx="29" cy="35" r="5.500" /><path d="m26.500 35 1.800 1.800 3.300-3.600" /></>) },
]

export default function Services() {
  return (
    <section id="services" className="section section--photo" style={{ backgroundImage: `url(${PHOTOS.port})` }}>
      <div className="container">
        <SectionHead light center no="02" label="What we do" title="Everything an importer needs, handled by one team." />
        <div className="services">
          {SERVICES.map((s, n) => (
            <article className="service" key={s.title} style={{ '--i': n }}>
              <span className="service__icon">{s.icon}<b className="service__no">{String(n + 1).padStart(2, '0')}</b></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
