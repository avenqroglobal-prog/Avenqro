import SectionHead from './SectionHead.jsx'

const I = (d) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const POINTS = [
  { title: 'Quality you can inspect', text: 'Every lot is graded and checked before it is packed, so what you order is what arrives.', icon: I(<><path d="M5 12l4 4 10-10" /><circle cx="12" cy="12" r="9" /></>) },
  { title: 'Shipments to schedule', text: 'We plan freight and paperwork around your dates and keep you updated until the goods reach port.', icon: I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>) },
  { title: 'Direct from the source', text: 'We buy from growers and millers across Telangana, Andhra Pradesh, Maharashtra, Karnataka, Kerala and Tamil Nadu, with no long chain in between.', icon: I(<><path d="M12 21V8" /><path d="M12 12c-4 0-6-2-6-6 4 0 6 2 6 6zM12 15c4 0 6-2 6-6-4 0-6 2-6 6z" /></>) },
  { title: 'Fair, clear pricing', text: 'You get a written quotation with trade terms and freight options before anything is committed.', icon: I(<><path d="M5 4h14M5 9h14M9 9c6 0 6 7 0 7h-1l7 5" /></>) },
  { title: 'Responsive communication', text: 'Questions get answered quickly, and you hear from us at each stage of the order.', icon: I(<><path d="M4 5h16v11H9l-5 4z" /></>) },
  { title: 'One point of contact', text: 'A single team handles your enquiry, quotation, packing and documents from start to finish.', icon: I(<><circle cx="12" cy="8" r="4" /><path d="M4 21c1-5 4-7 8-7s7 2 8 7" /></>) },
]

export default function Why() {
  return (
    <section id="why" className="section section--dark why-sec">
      <div className="container">
        <SectionHead center light no="04" label="Why Avenqro" title={<>What importers can <span className="hl">expect from us</span>.</>} />
        <ul className="why">
          {POINTS.map((p, n) => (
            <li key={p.title}><span className="why__no" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span><span className="why__icon">{p.icon}</span><h3>{p.title}</h3><p>{p.text}</p><i className="why__bar" aria-hidden="true" /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
