import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'
import { ORIGINS, MARKETS } from '../data.js'

// Stylised route map: India (origin) to four destination markets. Positions are approximate.
const ORIGIN = { x: 816, y: 392 }
const DEST = [
  { name: 'United Kingdom', x: 150, y: 96, lx: 150, ly: 74, anchor: 'middle', c: { x: 470, y: -10 } },
  { name: 'Europe', x: 262, y: 138, lx: 262, ly: 120, anchor: 'middle', c: { x: 540, y: 60 } },
  { name: 'Qatar', x: 596, y: 346, lx: 596, ly: 330, anchor: 'end', c: { x: 700, y: 330 } },
  { name: 'UAE', x: 628, y: 362, lx: 640, ly: 392, anchor: 'start', c: { x: 720, y: 400 } },
]
const SOURCE = [
  { name: 'Nashik', x: 784, y: 392 },
  { name: 'Guntur', x: 838, y: 424 },
  { name: 'Telangana', x: 818, y: 410 },
]

function RouteMap() {
  return (
    <svg className="map" viewBox="0 0 1000 480" role="img" aria-label="Export routes from India to the UAE, Qatar, the United Kingdom and Europe">
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#2F5A47" /></pattern>
      </defs>
      <rect width="1000" height="480" fill="url(#dots)" />
      {DEST.map((d, i) => (
        <path key={d.name} className="map__route" style={{ animationDelay: `${i * 0.4}s` }}
          d={`M${ORIGIN.x} ${ORIGIN.y} Q${d.c.x} ${d.c.y} ${d.x} ${d.y}`} fill="none" stroke="#D4B06A" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 8" />
      ))}
      {DEST.map((d) => (
        <g key={d.name}>
          <circle cx={d.x} cy={d.y} r="14" fill="#D4B06A" opacity=".18" />
          <circle cx={d.x} cy={d.y} r="6" fill="#D4B06A" />
          <text x={d.lx} y={d.ly} textAnchor={d.anchor} fill="#F6F3EC" fontSize="17" fontWeight="600" fontFamily="Inter, sans-serif">{d.name}</text>
        </g>
      ))}
      {SOURCE.map((s) => <circle key={s.name} cx={s.x} cy={s.y} r="5" fill="#F6F3EC" />)}
      <circle cx={ORIGIN.x} cy={ORIGIN.y} r="22" fill="#F6F3EC" opacity=".12" className="map__pulse" />
      <text x="816" y="458" textAnchor="middle" fill="#D4B06A" fontSize="17" fontWeight="700" letterSpacing="3" fontFamily="Inter, sans-serif">INDIA</text>
    </svg>
  )
}

export default function Sourcing() {
  return (
    <section id="sourcing" className="section section--dark">
      <div className="container">
        <SectionHead dark eyebrow="Sourcing and markets" title="From three regions in India to four international markets" />
        <Reveal className="sourcing">
          <div className="sourcing__map"><RouteMap /></div>
          <div className="sourcing__lists">
            <div>
              <span className="eyebrow eyebrow--gold">Grown in</span>
              <ul>{ORIGINS.map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
            <div>
              <span className="eyebrow eyebrow--gold">Delivered to</span>
              <ul>{MARKETS.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
