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
  Australia: F(<><rect width="60" height="40" fill="#00008B" /><rect width="30" height="20" fill="#012169" /><path d="M0 0l30 20M30 0L0 20" stroke="#fff" strokeWidth="4" /><path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.500" /><path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" /><path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3.500" />{[[15,31],[42,8],[52,18],[42,34],[47,26]].map(([x,y],k)=><circle key={k} cx={x} cy={y} r={k===0?3:1.800} fill="#fff" />)}</>),
  USA: F(<><rect width="60" height="40" fill="#fff" />{Array.from({ length: 7 }, (_, k) => <rect key={k} y={k * 6.150} width="60" height="3.080" fill="#B22234" />)}<rect width="26" height="21.500" fill="#3C3B6E" />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={4 + (k % 4) * 6} cy={4 + Math.floor(k / 4) * 6.500} r="1.200" fill="#fff" />)}</>),
  'Sri Lanka': F(<><rect width="60" height="40" fill="#FFBE29" /><rect x="1.500" y="1.500" width="57" height="37" fill="#8D153A" /><rect x="3" y="3" width="10" height="34" fill="#00534E" /><rect x="14" y="3" width="10" height="34" fill="#EB7400" /><rect x="26" y="3" width="31" height="34" fill="#8D153A" /><circle cx="42" cy="20" r="8" fill="#FFBE29" /></>),
  Africa: F(<><rect width="60" height="40" fill="#0F5C3A" /><circle cx="30" cy="20" r="14" fill="none" stroke="#F2C14E" strokeWidth="2" /><ellipse cx="30" cy="20" rx="6" ry="14" fill="none" stroke="#F2C14E" strokeWidth="1.600" /><path d="M16 20h28M18.500 12.500h23M18.500 27.500h23" stroke="#F2C14E" strokeWidth="1.600" fill="none" /></>),
}
const GLOBE = F(<><rect width="60" height="40" fill="#13294B" /><circle cx="30" cy="20" r="14" fill="none" stroke="#E3B65C" strokeWidth="2" /><ellipse cx="30" cy="20" rx="6" ry="14" fill="none" stroke="#E3B65C" strokeWidth="1.600" /><path d="M16 20h28M18.500 12.500h23M18.500 27.500h23" stroke="#E3B65C" strokeWidth="1.600" fill="none" /></>)
const TONE = { 'United Arab Emirates': '#00732F', Qatar: '#8A1538', 'United Kingdom': '#012169', Europe: '#003399', Australia: '#012169', USA: '#B22234', 'Sri Lanka': '#8D153A', Africa: '#1B8A3E' }

export default function Markets() {
  return (
    <section id="markets" className="section section--alt markets-sec">
      <div className="container">
        <SectionHead center no="05" label="Export markets" title={<>Shipping from India to <span className="hl">buyers worldwide</span>.</>} />
        <ul className="markets">
          {MARKETS.map((m, i) => (
            <li key={m.name} style={{ '--mc': TONE[m.name] || '#13294B', '--i': i }}>
              <span className="markets__flag">{FLAGS[m.name] || GLOBE}</span>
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
