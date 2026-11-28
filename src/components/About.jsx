import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import { PHOTOS } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <Reveal className="about__media">
          <div className="about__photos">
            <img className="about__img about__img--a" src={PHOTOS.onions} alt="Red onions" loading="lazy" />
            <img className="about__img about__img--b" src={PHOTOS.port} alt="Cargo ship loaded with containers at a port" loading="lazy" />
            <div className="about__badge"><strong>Avenqro</strong><span>Exim · India</span></div>
          </div>
        </Reveal>
        <Reveal className="about__copy" delay={120}>
          <span className="eyebrow">About Avenqro</span>
          <h2>A dependable bridge between Indian growers and global buyers</h2>
          <p>
            Avenqro Exim is an India-based export company. We work directly with growers and millers in Nashik, Guntur, Telangana and
            Andhra Pradesh, and deliver selected produce to importers across the Gulf, the UK and Europe.
          </p>
          <p>
            Our focus is simple: consistent quality, transparent communication and shipments that arrive on schedule, so buyers can plan
            with confidence.
          </p>
          <ul className="about__points">
            <li><span><Icon name="shield" size={22} color="var(--green)" /></span>Quality first</li>
            <li><span><Icon name="globe" size={22} color="var(--green)" /></span>Global reach</li>
            <li><span><Icon name="clock" size={22} color="var(--green)" /></span>On-time delivery</li>
          </ul>
          <a href="#products" className="btn btn--outline-dark">Learn more <Icon name="arrow" size={16} /></a>
        </Reveal>
      </div>
    </section>
  )
}
