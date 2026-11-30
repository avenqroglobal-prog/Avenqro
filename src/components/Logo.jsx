import { BRAND } from '../data.js'

const SEAL = `${import.meta.env.BASE_URL}logo-seal.svg`

export default function Logo({ light = false, center = false }) {
  const custom = !!BRAND.logo
  const text = !custom || BRAND.logoShowText !== false
  const mark = custom
    ? <img className={`logo__seal logo__seal--custom ${BRAND.logoWide ? 'logo__seal--wide' : ''}`} src={BRAND.logo} alt="" aria-hidden="true" />
    : <img className="logo__seal" src={SEAL} width="52" height="52" alt="" aria-hidden="true" />
  const label = 'Avenqro Global Exports and Imports, home'
  if (center) {
    return (
      <a href="#top" className={`logo logo--center ${light ? 'logo--light' : ''}`} aria-label={label}>
        <span className="logo__row">{mark}{text && <span className="logo__name">AVENQRO</span>}</span>
        {text && <span className="logo__sub">Global Exports &amp; Imports</span>}
      </a>
    )
  }
  return (
    <a href="#top" className={`logo ${light ? 'logo--light' : ''}`} aria-label={label}>
      {mark}
      {text && (
        <span className="logo__text">
          <span className="logo__name">AVENQRO</span>
          <span className="logo__sub">Global Exports &amp; Imports</span>
        </span>
      )}
    </a>
  )
}
