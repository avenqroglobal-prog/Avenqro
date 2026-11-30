import { Fragment } from 'react'

// [[gold highlight]] and {{marked text}} inside a string -> React nodes.
export function rich(text = '') {
  const parts = String(text).split(/(\[\[.*?\]\]|\{\{.*?\}\})/g)
  return parts.map((p, i) => {
    if (p.startsWith('[[') && p.endsWith(']]')) return <span className="hl" key={i}>{p.slice(2, -2)}</span>
    if (p.startsWith('{{') && p.endsWith('}}')) return <mark key={i}>{p.slice(2, -2)}</mark>
    return <Fragment key={i}>{p}</Fragment>
  })
}
export const plain = (text = '') => String(text).replace(/\[\[|\]\]|\{\{|\}\}/g, '')
