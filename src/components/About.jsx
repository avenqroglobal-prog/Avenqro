import { PHOTOS } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <div className="about__title">
          <span className="eyebrow">About Avenqro</span>
          <h2>One team, from the farm gate to your port.</h2>
        </div>
        <div className="about__copy">
          <p>Avenqro Exim exports onions from Nashik, green and red chillies from Guntur, and rice from Telangana and Andhra Pradesh.</p>
          <p>We agree the specification, inspect and pack the goods, prepare the export documents and ship on schedule, so buyers deal with one team from enquiry to delivery.</p>
          <a href="#products" className="textlink">See what we export →</a>
        </div>
      </div>
      <div className="container"><img className="about__img" src={PHOTOS.port} alt="Cargo ship loaded with containers at a port" loading="lazy" /></div>
    </section>
  )
}
