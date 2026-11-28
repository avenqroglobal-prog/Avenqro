import { BRAND } from '../data.js'

export default function Logo({ light = false }) {
  return (
    <a href="#top" className={`logo ${light ? 'logo--light' : ''}`} aria-label={`${BRAND.name} home`}>
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="8" className="logo__bg" />
        <path d="M11 29 20 10l9 19M14.5 22.5h11" className="logo__mark" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">AVENQRO</span>
        <span className="logo__sub">{BRAND.tagline}</span>
      </span>
    </a>
  )
}
