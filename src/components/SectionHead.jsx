export default function SectionHead({ no, label, title, children }) {
  return (
    <div className="head">
      <div className="head__main">
        <span className="head__label">{no && <b>{no}</b>} {label}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  )
}
