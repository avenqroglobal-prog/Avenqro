export default function SectionHead({ no, label, title, children, light = false, center = false }) {
  return (
    <div className={`head ${light ? 'head--light' : ''} ${center ? 'head--center' : ''}`}>
      <div className="head__main">
        <span className="head__label">{no && <b>{no}</b>} {label}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  )
}
