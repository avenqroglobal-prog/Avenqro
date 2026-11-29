export default function Cta() {
  return (
    <section className="cta cta-sec">
      <div className="container">
        <div className="cta__panel cta__inner">
          <span className="cta__eyebrow"><i aria-hidden="true" />Free quotation</span>
          <h2>Looking for a reliable supplier <span className="hl">from India?</span></h2>
          <p>Tell us what you need and we will send a free quotation.</p>
          <ul className="cta__chips" aria-label="Products we export">
            <li style={{ '--c': '#9B2A8A' }}>Onions</li>
            <li style={{ '--c': '#2EAA55' }}>Green chilli</li>
            <li style={{ '--c': '#D8232A' }}>Red chilli</li>
            <li style={{ '--c': '#D9A02B' }}>Rice</li>
            <li style={{ '--c': '#F5A524' }}>Turmeric</li>
            <li style={{ '--c': '#14907F' }}>Tender coconut</li>
            <li style={{ '--c': '#E8C21A' }}>Bananas</li>
          </ul>
          <div className="cta__actions">
            <a href="#contact" className="btn btn--lg cta__btn">Request a free quote <i aria-hidden="true">→</i></a>
            <a href="#products" className="cta__link">View products</a>
          </div>
        </div>
      </div>
    </section>
  )
}
