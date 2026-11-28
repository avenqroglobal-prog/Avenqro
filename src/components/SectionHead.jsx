export default function SectionHead({ label, title, light = false }) {
  return (
    <div className={`head ${light ? 'head--light' : ''}`}>
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
    </div>
  )
}
