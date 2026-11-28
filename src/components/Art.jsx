// Original vector illustrations for the products (used until real photos are added).
import { useId } from 'react'

function Onion({ id }) {
  return (
    <g>
      <defs>
        <radialGradient id={`o${id}`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#E9B7C4" /><stop offset=".55" stopColor="#B6537C" /><stop offset="1" stopColor="#6E2447" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="200" rx="86" ry="10" fill="#000" opacity=".12" />
      <path d="M150 38c10 22 14 34 38 52 26 20 44 44 44 78 0 34-36 36-82 36s-82-2-82-36c0-34 18-58 44-78 24-18 28-30 38-52z" fill={`url(#o${id})`} />
      <path d="M150 44c-34 40-52 70-52 122M150 44c-14 44-18 84-18 160M150 44c14 44 18 84 18 160M150 44c34 40 52 70 52 122" stroke="#F4D3DC" strokeOpacity=".5" strokeWidth="2" fill="none" />
      <path d="M150 38c-3-10 0-18 8-26" stroke="#A58A55" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M138 203c-6 6-12 9-18 10M150 205v10M162 203c6 6 12 9 18 10" stroke="#D9C8A8" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

function Chilli({ id, color, dark, cap }) {
  return (
    <g>
      <defs>
        <linearGradient id={`c${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} /><stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="204" rx="92" ry="9" fill="#000" opacity=".12" />
      <path d="M70 70c40-22 92-8 128 32 28 31 52 72 62 102-44-12-92-32-130-66-34-30-56-46-60-68z" fill={`url(#c${id})`} />
      <path d="M92 74c28-8 64 4 96 34" stroke="#fff" strokeOpacity=".35" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M62 66c-6-6-8-14-4-24 8 4 18 6 26 10 6 4 8 10 4 18-8 2-18 0-26-4z" fill={cap} />
      <path d="M56 44c-8-14-6-26 2-36" stroke={cap} strokeWidth="6" strokeLinecap="round" fill="none" />
    </g>
  )
}

function Rice() {
  // Mound of grains placed deterministically.
  const grains = []
  let seed = 7
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 }
  for (let row = 0; row < 9; row++) {
    const width = 40 + row * 18
    const count = 3 + row * 2
    for (let i = 0; i < count; i++) {
      const x = 150 - width / 2 + (i + rnd() * 0.6) * (width / count)
      const y = 78 + row * 14 + rnd() * 5
      grains.push({ x, y, r: -40 + rnd() * 80, s: 0.9 + rnd() * 0.3 })
    }
  }
  return (
    <g>
      <ellipse cx="150" cy="208" rx="116" ry="10" fill="#000" opacity=".12" />
      {grains.map((g, i) => (
        <ellipse key={i} cx={g.x} cy={g.y} rx={9 * g.s} ry={3.6 * g.s} transform={`rotate(${g.r} ${g.x} ${g.y})`} fill={i % 3 === 0 ? '#FFFFFF' : '#FBF6E6'} stroke="#B9A874" strokeWidth=".9" />
      ))}
    </g>
  )
}

export default function Art({ kind, className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={className} viewBox="0 0 300 230" role="img" aria-label={`${kind} illustration`} preserveAspectRatio="xMidYMid meet">
      {kind === 'onion' && <Onion id={id} />}
      {kind === 'green' && <Chilli id={id} color="#8CC261" dark="#2F7A32" cap="#2F6B2A" />}
      {kind === 'red' && <Chilli id={id} color="#E4463A" dark="#8E1B16" cap="#3E6B2D" />}
      {kind === 'rice' && <Rice />}
    </svg>
  )
}
