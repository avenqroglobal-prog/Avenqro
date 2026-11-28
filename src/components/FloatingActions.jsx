import { useEffect, useState } from 'react'
import { CONTACT } from '../data.js'
import { WhatsAppIcon } from './Icons.jsx'

export default function FloatingActions() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const wa = (CONTACT.whatsapp || '').replace(/\D/g, '')
  return (
    <>
      {wa && (
        <a className="fab fab--wa" href={`https://wa.me/${wa}?text=${encodeURIComponent('Hello Avenqro, I would like a quote.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <WhatsAppIcon />
        </a>
      )}
      <button type="button" className={`fab fab--top ${show ? 'is-on' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </>
  )
}
