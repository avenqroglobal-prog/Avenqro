import SectionHead from './SectionHead.jsx'

const POINTS = [
  { n: '01', title: 'Quality you can inspect', text: 'Every lot is graded and checked before it is packed, so what you order is what arrives.' },
  { n: '02', title: 'Shipments that run to schedule', text: 'We plan freight and paperwork around your dates and keep you updated until the goods reach port.' },
  { n: '03', title: 'Direct from the source', text: 'We buy from growers and millers in Nashik, Guntur, Telangana and Andhra Pradesh, with no long chain in between.' },
  { n: '04', title: 'One point of contact', text: 'A single team handles your enquiry, quotation, packing and documents from start to finish.' },
]

export default function Why() {
  return (
    <section id="why" className="section">
      <div className="container">
        <SectionHead no="03" label="Why Avenqro" title="What importers can expect from us." />
        <ul className="why">
          {POINTS.map((p) => (
            <li key={p.n}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
