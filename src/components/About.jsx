import SectionHead from './SectionHead.jsx'
import { PHOTOS } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead center no="01" label="About" title="An India-based export company working directly with growers and millers." />
        <div className="about">
          <img className="about__img" src={PHOTOS.port} alt="Cargo ship loaded with containers at a port" loading="lazy" />
          <div className="about__copy">
            <p className="about__lead">
              Avenqro Global exports <mark>onions from Nashik</mark>, <mark>green chillies from Guntur</mark>, <mark>red chillies from Guntur and Khammam</mark>, <mark>rice from Telangana and Andhra Pradesh</mark>, <mark>turmeric from Nizamabad, Maharashtra and Karnataka</mark>, and <mark>tender coconuts and bananas from Andhra Pradesh, Kerala and Tamil Nadu</mark>.
              Our buyers are importers and wholesalers in <mark>the UAE, Qatar, the UK, Europe, Australia, the USA, Sri Lanka and Africa</mark>.
            </p>
            <p>
              We keep the process simple: agree the specification, inspect and pack the goods, prepare the documents and ship on schedule.
              Buyers deal with <mark>one team</mark> from <mark>the first enquiry to delivery</mark>.
            </p>
            <dl className="about__list">
              <div><dt>Products</dt><dd>Onions, chillies, rice, turmeric, tender coconut, bananas</dd></div>
              <div><dt>Sourcing</dt><dd>Direct from growers and millers</dd></div>
              <div><dt>Markets</dt><dd>UAE, Qatar, UK, Europe, Australia, USA, Sri Lanka, Africa</dd></div>
            </dl>
            <a href="#products" className="textlink">View our products →</a>
          </div>
        </div>
      </div>
    </section>
  )
}
