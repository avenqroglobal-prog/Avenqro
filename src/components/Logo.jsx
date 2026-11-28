export default function Logo({ light = false }) {
  return (
    <a href="#top" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Avenqro Imports and Exports (Global), home">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" className="logo__bg" />
        <path d="M11 29 20 10l9 19M14.5 22.5h11" className="logo__mark" fill="none" strokeWidth="2.6" strokeLinecap="square" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">AVENQRO</span>
        <span className="logo__sub">Imports &amp; Exports (Global)</span>
      </span>
    </a>
  )
}
