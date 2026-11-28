export default function Logo({ light = false, center = false }) {
  const mark = (
    <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" className="logo__bg" />
      <path d="M11 29 20 10l9 19M14.5 22.5h11" className="logo__mark" fill="none" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  )
  const label = 'Avenqro Imports and Exports (Global), home'
  if (center) {
    return (
      <a href="#top" className={`logo logo--center ${light ? 'logo--light' : ''}`} aria-label={label}>
        <span className="logo__row">{mark}<span className="logo__name">AVENQRO</span></span>
        <span className="logo__sub">Imports &amp; Exports (Global)</span>
      </a>
    )
  }
  return (
    <a href="#top" className={`logo ${light ? 'logo--light' : ''}`} aria-label={label}>
      {mark}
      <span className="logo__text">
        <span className="logo__name">AVENQRO</span>
        <span className="logo__sub">Imports &amp; Exports (Global)</span>
      </span>
    </a>
  )
}
