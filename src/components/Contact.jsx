import { useState } from 'react'
import Icon from './Icon.jsx'
import { BRAND, CONTACT, FORM_PRODUCTS, FORM_SHIPPING } from '../data.js'

const EMPTY = { name: '', company: '', email: '', phone: '', product: FORM_PRODUCTS[0], country: '', quantity: '', shipping: FORM_SHIPPING[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [sent, setSent] = useState(false)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  // Opens the visitor's email app with the enquiry prefilled (works without a backend).
  // Replace with an API call later if you add a server.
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

  const Field = ({ id, label, type = 'text', required }) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={form[id]} onChange={set(id)} required={required} />
    </div>
  )
  const Select = ({ id, label, options }) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={form[id]} onChange={set(id)}>{options.map((o) => <option key={o}>{o}</option>)}</select>
    </div>
  )

  return (
    <section id="contact" className="section section--sand">
      <div className="container contact">
        <div className="contact__info">
          <span className="eyebrow">Contact</span>
          <h2>Request a quote</h2>
          <p>Share the product, quantity and destination country and our team will reply with pricing and timelines.</p>
          <ul className="contact__list">
            <li><span className="contact__icon"><Icon name="insta" size={20} color="var(--green)" /></span><a href={BRAND.instagramUrl} target="_blank" rel="noreferrer">@{BRAND.instagram} on Instagram</a></li>
            <li><span className="contact__icon"><Icon name="mail" size={20} color="var(--green)" /></span>{CONTACT.email}</li>
            <li><span className="contact__icon"><Icon name="phone" size={20} color="var(--green)" /></span>{CONTACT.phone}</li>
            <li><span className="contact__icon"><Icon name="pin" size={20} color="var(--green)" /></span>{CONTACT.address}</li>
          </ul>
        </div>
        <form className="form" onSubmit={onSubmit}>
          <div className="form__row">{Field({ id: 'name', label: 'Full name', required: true })}{Field({ id: 'company', label: 'Company' })}</div>
          <div className="form__row">{Field({ id: 'email', label: 'Email', type: 'email', required: true })}{Field({ id: 'phone', label: 'Phone / WhatsApp', type: 'tel' })}</div>
          <div className="form__row">{Select({ id: 'product', label: 'Product', options: FORM_PRODUCTS })}{Field({ id: 'country', label: 'Destination country', required: true })}</div>
          <div className="form__row">{Field({ id: 'quantity', label: 'Quantity (metric tonnes)' })}{Select({ id: 'shipping', label: 'Preferred shipping', options: FORM_SHIPPING })}</div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="4" value={form.message} onChange={set('message')} />
          </div>
          <button type="submit" className="btn btn--dark btn--block">Send enquiry</button>
          {sent && <p className="form__note" role="status">Your email app should have opened with the enquiry ready to send.</p>}
        </form>
      </div>
    </section>
  )
}
