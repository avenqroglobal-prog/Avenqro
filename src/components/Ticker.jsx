import { SITE } from '../data.js'

export default function Ticker() {
  const ITEMS = SITE.ticker
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((k) => <div className="ticker__set" key={k}>{ITEMS.map((t, n) => <span key={t + n + k}>{t}</span>)}</div>)}
      </div>
    </div>
  )
}
