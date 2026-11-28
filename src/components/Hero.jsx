import Art from './Art.jsx'
import Icon from './Icon.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__grid" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="pill"><span className="pill__dot" /> India · Global export partner</span>
          <h1>From Indian farms to <em>global markets.</em></h1>
          <p>
            Avenqro exports Nashik onions, Guntur chillies and premium rice from Telangana and Andhra Pradesh to importers in the UAE,
            Qatar, the United Kingdom and Europe, with the quality, packing and paperwork international buyers expect.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--gold btn--lg">Request a quote <Icon name="arrow" size={18} /></a>
            <a href="#products" className="btn btn--ghost btn--lg">Explore products</a>
          </div>
          <ul className="hero__trust">
            <li><Icon name="shield" size={20} color="var(--gold)" /> Quality inspected</li>
            <li><Icon name="file" size={20} color="var(--gold)" /> Full export documents</li>
            <li><Icon name="ship" size={20} color="var(--gold)" /> Sea and air freight</li>
          </ul>
        </div>

        <div className="hero__art" aria-label="Avenqro products">
          <div className="arch arch--a"><Art kind="onion" /><span className="arch__tag">Nashik</span></div>
          <div className="arch arch--b"><Art kind="red" /><span className="arch__tag">Guntur</span></div>
          <div className="arch arch--c"><Art kind="rice" /><span className="arch__tag">Telangana · AP</span></div>
          <div className="float float--1"><span className="float__dot" /> Shipping to UAE · Qatar · UK · Europe</div>
          <div className="float float--2"><Icon name="shield" size={18} color="var(--gold)" /> Graded and inspected</div>
        </div>
      </div>
    </section>
  )
}
