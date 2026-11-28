import SectionHead from './SectionHead.jsx'
import { MARKETS } from '../data.js'

// Simplified flags drawn as SVG so they render the same on every device (emoji flags do not show on Windows).
const F = (children) => (
  <svg viewBox="0 0 60 40" width="60" height="40" aria-hidden="true" preserveAspectRatio="xMidYMid slice">{children}</svg>
)
const FLAGS = {
  'United Arab Emirates': F(<><rect width="60" height="40" fill="#fff" /><rect width="60" height="13.400" fill="#00732F" /><rect y="26.600" width="60" height="13.400" fill="#000" /><rect width="16" height="40" fill="#CE1126" /></>),
  Qatar: F(<><rect width="60" height="40" fill="#8A1538" /><path d="M0 0h22l7 3.300-7 3.300 7 3.300-7 3.300 7 3.300-7 3.300 7 3.300-7 3.300 7 3.300-7 3.300 7 3.300-7 3.300H0z" fill="#fff" /></>),
  'United Kingdom': F(<><rect width="60" height="40" fill="#012169" /><path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" /><path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" /><path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" /><path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" /></>),
  Europe: F(<><rect width="60" height="40" fill="#003399" />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={30 + 12 * Math.sin((k * Math.PI) / 6)} cy={20 - 12 * Math.cos((k * Math.PI) / 6)} r="1.900" fill="#FFCC00" />)}</>),
}
const TONE = { 'United Arab Emirates': '#00732F', Qatar: '#8A1538', 'United Kingdom': '#012169', Europe: '#003399' }

export default function Markets() {
  return (
    <section id="markets" className="section section--alt markets-sec">
      <div className="container">
        <SectionHead center no="05" label="Export markets" title={<>Shipping from India to <span className="hl">four destinations</span>.</>} />
        <ul className="markets">
          {MARKETS.map((m, i) => (
            <li key={m.name} style={{ '--mc': TONE[m.name] || '#13294B', '--i': i }}>
              <span className="markets__flag">{FLAGS[m.name]}</span>
              <span className="markets__route" aria-hidden="true"><b>India</b><i /><em>✈</em></span>
              <span className="markets__name">{m.name}</span>
              <span className="markets__note">{m.note}</span>
              <span className="markets__no" aria-hidden="true">0{i + 1}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
