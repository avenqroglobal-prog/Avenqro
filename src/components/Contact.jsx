import { useEffect, useState } from 'react'
import SectionHead from './SectionHead.jsx'
import { BRAND, CONTACT, FORM_PRODUCTS, FORM_SHIPPING } from '../data.js'

const EMPTY = { name: '', company: '', email: '', phone: '', product: FORM_PRODUCTS[0], country: '', quantity: '', shipping: FORM_SHIPPING[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(false)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  // Product cards pre-select their product when "Request a quote" is clicked.
  useEffect(() => {
    const on = (e) => { if (FORM_PRODUCTS.includes(e.detail)) setForm((f) => ({ ...f, product: e.detail })) }
    window.addEventListener('avenqro:enquire', on)
    return () => window.removeEventListener('avenqro:enquire', on)
  }, [])

  // Opens the visitor's email app with the enquiry prefilled (works without a backend).
  const onSubmit = (e) => {
    e.preventDefault()
    const body = [
      `Name: ${form.name}`, `Company: ${form.company}`, `Email: ${form.email}`, `Phone: ${form.phone}`,
      `Product: ${form.product}`, `Destination country: ${form.country}`, `Quantity (MT): ${form.quantity}`,
      `Shipping: ${form.shipping}`, '', form.message,
    ].join('\n')
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Quote request: ' + form.product)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const input = (id, label, type = 'text', required = false) => (
    <div className="field">
      <label htmlFor={id}>{label}{required && ' *'}</label>
      <input id={id} type={type} value={form[id]} onChange={set(id)} required={required} />
    </div>
  )
  const select = (id, label, options) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={form[id]} onChange={set(id)}>{options.map((o) => <option key={o}>{o}</option>)}</select>
    </div>
  )

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionHead no="09" label="Contact" title="Request a quote." />
        <div className="contact">
          <div className="contact__info">
            <p>Tell us the product, quantity and destination country. We will reply with pricing and timelines.</p>
            <dl>
              <div><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
              <div><dt>Phone / WhatsApp</dt><dd><a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}>{CONTACT.phone}</a></dd></div>
              <div><dt>Office</dt><dd>{CONTACT.address}{CONTACT.mapUrl && <> · <a href={CONTACT.mapUrl} target="_blank" rel="noreferrer">Get directions</a></>}</dd></div>
              <div><dt>Instagram</dt><dd><a href={BRAND.instagramUrl} target="_blank" rel="noreferrer">@{BRAND.instagram}</a></dd></div>
            </dl>
          </div>
          <form className="form" onSubmit={onSubmit}>
            <div className="form__row">{input('name', 'Full name', 'text', true)}{input('company', 'Company')}</div>
            <div className="form__row">{input('email', 'Email', 'email', true)}{input('phone', 'Phone / WhatsApp', 'tel')}</div>
            <div className="form__row">{select('product', 'Product', FORM_PRODUCTS)}{input('country', 'Destination country', 'text', true)}</div>
            <div className="form__row">{input('quantity', 'Quantity (metric tonnes)')}{select('shipping', 'Preferred shipping', FORM_SHIPPING)}</div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="4" value={form.message} onChange={set('message')} />
            </div>
            <button type="submit" className="btn btn--solid btn--block">Send enquiry</button>
            {sent && <p className="form__note" role="status">Your email app should have opened with the enquiry ready to send.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
