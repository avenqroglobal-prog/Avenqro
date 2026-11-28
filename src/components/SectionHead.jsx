export default function SectionHead({ eyebrow, title, dark = false, children }) {
  return (
    <div className={`section-head ${dark ? 'section-head--dark' : ''}`}>
      <div className="section-head__text">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  )
}
