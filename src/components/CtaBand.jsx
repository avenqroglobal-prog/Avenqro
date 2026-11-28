import Icon from './Icon.jsx'

export default function CtaBand() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2>Ready to source from India?</h2>
          <p>Tell us what you need and we will send pricing and a shipping schedule.</p>
        </div>
        <a href="#contact" className="btn btn--dark btn--lg">Request a quote <Icon name="arrow" size={18} /></a>
      </div>
    </section>
  )
}
