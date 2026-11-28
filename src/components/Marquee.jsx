const ITEMS = ['Onions', 'Green chilli', 'Red chilli', 'Rice', 'UAE', 'Qatar', 'United Kingdom', 'Europe']

export default function Marquee() {
  const row = ITEMS.map((t) => <span key={t} className="marquee__item"><i aria-hidden="true">◆</i>{t}</span>)
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">{row}{row}{row}{row}</div>
    </div>
  )
}
