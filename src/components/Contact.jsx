import { useEffect, useState } from 'react'
import { FacebookIcon, LinkedInIcon } from './Icons.jsx'
import SectionHead from './SectionHead.jsx'
import { BRAND, CONTACT, TEAM, FORM_PRODUCTS, FORM_SHIPPING, SITE } from '../data.js'
import { rich } from '../rich.jsx'
import { API } from '../remote.js'

const Ic = (d) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const ICONS = {
  mail: Ic(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>),
  phone: Ic(<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />),
  pin: Ic(<><path d="M12 21s7-6.100 7-11a7 7 0 0 0-14 0c0 4.900 7 11 7 11z" /><circle cx="12" cy="10" r="2.500" /></>),
  insta: Ic(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.500" cy="6.500" r=".6" fill="currentColor" /></>),
}

const EMPTY = { name: '', company: '', email: '', phone: '', product: FORM_PRODUCTS[0], country: '', quantity: '', shipping: FORM_SHIPPING[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('')
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  // Product cards pre-select their product when "Request a quote" is clicked.
  useEffect(() => {
    const on = (e) => { if (FORM_PRODUCTS.includes(e.detail)) setForm((f) => ({ ...f, product: e.detail })) }
    window.addEventListener('avenqro:enquire', on)
    return () => window.removeEventListener('avenqro:enquire', on)
  }, [])

  // Saves the enquiry through the API; if that is unavailable, falls back to opening the visitor's email app.
  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`${API}/enquiry.php`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (res.ok) { setStatus('done'); setForm(EMPTY); return }
      if (res.status === 400 || res.status === 429) { setStatus((await res.json().catch(() => ({}))).error || 'error'); return }
    } catch { /* fall through to email */ }
    const body = [
      `Name: ${form.name}`, `Company: ${form.company}`, `Email: ${form.email}`, `Phone: ${form.phone}`,
      `Product: ${form.product}`, `Destination country: ${form.country}`, `Quantity (MT): ${form.quantity}`,
      `Shipping: ${form.shipping}`, '', form.message,
    ].join('\n')
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Quote request: ' + form.product)}&body=${encodeURIComponent(body)}`
    setStatus('mailto')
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
        <SectionHead center no="09" label={SITE.contact.label} title={rich(SITE.contact.title)} />
        <div className="contact">
          <div className="contact__info">
            <h3>{SITE.contact.heading}</h3>
            <p>{SITE.contact.text}</p>
            <dl>
              <div><span className="ci" aria-hidden="true">{ICONS.mail}</span><span className="cb"><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></span></div>
              <div className="contact__phones"><span className="ci" aria-hidden="true">{ICONS.phone}</span><span className="cb"><dt>Direct line</dt><dd className="contact__direct"><a className="cd cd--call" href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`}>Call {CONTACT.phone}</a><a className="cd cd--wa" href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent('Hello Avenqro, I would like a quote.')}`} target="_blank" rel="noreferrer">WhatsApp</a></dd><dt className="contact__more">Team contact numbers</dt>{TEAM.map((t) => <dd key={t.name}><a href={`tel:${t.phone.replace(/[^+\d]/g, '')}`}>{t.phone}</a><em>{t.name} · {t.role}</em></dd>)}</span></div>
              <div><span className="ci" aria-hidden="true">{ICONS.pin}</span><span className="cb"><dt>Office</dt><dd>{CONTACT.address}{CONTACT.mapUrl && <> · <a href={CONTACT.mapUrl} target="_blank" rel="noreferrer">Get directions</a></>}</dd></span></div>
              <div><span className="ci" aria-hidden="true">{ICONS.insta}</span><span className="cb"><dt>Instagram</dt><dd><a href={BRAND.instagramUrl} target="_blank" rel="noreferrer">@{BRAND.instagram}</a></dd></span></div>
              {BRAND.facebookUrl && <div><span className="ci" aria-hidden="true"><FacebookIcon size={20} /></span><span className="cb"><dt>Facebook</dt><dd><a href={BRAND.facebookUrl} target="_blank" rel="noreferrer">{BRAND.facebookName || 'Facebook page'}</a></dd></span></div>}
              {BRAND.linkedinUrl && <div><span className="ci" aria-hidden="true"><LinkedInIcon size={20} /></span><span className="cb"><dt>LinkedIn</dt><dd><a href={BRAND.linkedinUrl} target="_blank" rel="noreferrer">{BRAND.linkedinName || 'LinkedIn page'}</a></dd></span></div>}
            </dl>
          </div>
          <form className="form" onSubmit={onSubmit}>
            <h3 className="form__title">Quote request <span>Fields marked * are required</span></h3>
            <div className="form__row">{input('name', 'Full name', 'text', true)}{input('company', 'Company')}</div>
            <div className="form__row">{input('email', 'Email', 'email', true)}{input('phone', 'Phone / WhatsApp', 'tel')}</div>
            <div className="form__row">{select('product', 'Product', FORM_PRODUCTS)}{input('country', 'Destination country', 'text', true)}</div>
            <div className="form__row">{input('quantity', 'Quantity (metric tonnes)')}{select('shipping', 'Preferred shipping', FORM_SHIPPING)}</div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="4" value={form.message} onChange={set('message')} />
            </div>
            <input type="text" name="website" value={form.website || ''} onChange={set('website')} tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
            <button type="submit" className="btn btn--solid btn--block" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : <>Send enquiry <i aria-hidden="true">→</i></>}</button>
            {status === 'done' && <p className="form__note" role="status">Thank you. Your enquiry has been received and we will reply soon.</p>}
            {status === 'mailto' && <p className="form__note" role="status">Your email app should have opened with the enquiry ready to send.</p>}
            {status && !['sending', 'done', 'mailto'].includes(status) && <p className="form__note" role="alert">{status === 'error' ? 'Something went wrong. Please try again.' : status}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
