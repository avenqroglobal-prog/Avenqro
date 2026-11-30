// Loads content edited in the admin panel and applies it on top of the defaults in data.js.
// If the API is unreachable or empty, the site simply keeps showing the defaults.
import { PRODUCTS, MARKETS, TEAM, GALLERY, CONTACT, BRAND, MENU, SITE, FORM_PRODUCTS, slug } from './data.js'

export const API = (import.meta.env.VITE_API_BASE || '/api').replace(/\/$/, '')

// Pristine copy of the built-in content, taken before anything is overridden (the admin starts from this).
export const DEFAULTS = JSON.parse(JSON.stringify({
  products: PRODUCTS, markets: MARKETS, team: TEAM, gallery: GALLERY,
  brand: { logo: '', logoShowText: true },
  site: SITE,
  contact: { phone: CONTACT.phone, whatsapp: CONTACT.whatsapp, email: CONTACT.email, address: CONTACT.address, mapUrl: CONTACT.mapUrl, instagram: BRAND.instagram, facebook: BRAND.facebookUrl, linkedin: BRAND.linkedinUrl, facebookName: BRAND.facebookName, linkedinName: BRAND.linkedinName },
}))

export const initialsOf = (name = '') => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase()
const str = (v) => (typeof v === 'string' ? v : '')

function replace(target, list) { target.splice(0, target.length, ...list) }

// Copies edited text/lists from the admin onto SITE. Only keys that exist in SITE are accepted, and only plain strings/lists.
function cleanVal(v) {
  if (typeof v === 'string') return v
  if (typeof v === 'boolean') return v
  if (Array.isArray(v)) return v.map(cleanVal).filter((x) => x !== undefined)
  if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { const c = cleanVal(v[k]); if (c !== undefined) o[k] = c }); return o }
  return undefined
}
function mergeSite(target, src) {
  Object.keys(target).forEach((k) => {
    const t = target[k], s = src[k]
    if (s === undefined) return
    if (typeof t === 'string') { if (typeof s === 'string') target[k] = s }
    else if (Array.isArray(t)) { if (Array.isArray(s) && (s.length || !t.length)) replace(t, cleanVal(s)) }
    else if (t && typeof t === 'object' && s && typeof s === 'object' && !Array.isArray(s)) mergeSite(t, s)
  })
}

export function applyContent(data) {
  if (!data || typeof data !== 'object') return
  if (Array.isArray(data.products) && data.products.length) {
    replace(PRODUCTS, data.products.filter((p) => p && str(p.name)).map((p) => ({
      name: str(p.name), origin: str(p.origin), text: str(p.text),
      ...(() => { const imgs = (Array.isArray(p.images) ? p.images : []).map(str).filter(Boolean); if (!imgs.length && str(p.image)) imgs.push(str(p.image)); return { images: imgs, image: imgs[0] || '' } })(),
      specs: Array.isArray(p.specs) ? p.specs.filter((s) => Array.isArray(s) && s.length >= 2).map((s) => [str(s[0]), str(s[1])]) : [],
    })).map((p) => ({ ...p, specs: p.specs.length ? p.specs : [['Origin', p.origin]] })))
    const menu = MENU.find((m) => m.label === 'Products')
    if (menu) menu.children = PRODUCTS.map((p) => ({ href: `#product-${slug(p.name)}`, label: p.name }))
    replace(FORM_PRODUCTS, [...PRODUCTS.map((p) => p.name), 'Multiple products'])
  }
  if (Array.isArray(data.markets) && data.markets.length) {
    replace(MARKETS, data.markets.filter((m) => m && str(m.name)).map((m) => ({ name: str(m.name), note: str(m.note) })))
  }
  if (Array.isArray(data.team) && data.team.length) {
    replace(TEAM, data.team.filter((p) => p && str(p.name)).map((p) => ({
      name: str(p.name), role: str(p.role), phone: str(p.phone), image: str(p.image) || null, initials: initialsOf(p.name),
    })))
  }
  if (Array.isArray(data.gallery) && data.gallery.length) {
    replace(GALLERY, data.gallery.filter((g) => g && str(g.src)).map((g) => ({
      type: g.type === 'video' ? 'video' : 'image', src: str(g.src), alt: str(g.alt) || 'Avenqro', tag: str(g.tag), c: str(g.c) || '#E3B65C', cls: str(g.cls),
    })))
  }
  if (data.site && typeof data.site === 'object') mergeSite(SITE, data.site)
  const br = data.brand
  if (br && typeof br === 'object') {
    if (str(br.logo).trim()) {
      BRAND.logo = str(br.logo).trim()
      BRAND.logoShowText = br.logoShowText !== false
      BRAND.logoWide = false
    }
    if (!BRAND.logoWide && BRAND.logo && typeof document !== 'undefined') {
      let l = document.querySelector('link[rel="icon"]')
      if (!l) { l = document.createElement('link'); l.rel = 'icon'; document.head.appendChild(l) }
      l.removeAttribute('type'); l.href = BRAND.logo
    }
  }
  const c = data.contact
  if (c && typeof c === 'object') {
    ;['phone', 'whatsapp', 'email', 'address', 'mapUrl'].forEach((k) => { if (typeof c[k] === 'string') CONTACT[k] = c[k].trim() })
    const okUrl = (u) => /^https?:\/\//i.test(u)
    if (typeof c.facebook === 'string') BRAND.facebookUrl = okUrl(c.facebook.trim()) ? c.facebook.trim() : ''
    if (typeof c.linkedin === 'string') BRAND.linkedinUrl = okUrl(c.linkedin.trim()) ? c.linkedin.trim() : ''
    if (typeof c.facebookName === 'string' && c.facebookName.trim()) BRAND.facebookName = c.facebookName.trim()
    if (typeof c.linkedinName === 'string' && c.linkedinName.trim()) BRAND.linkedinName = c.linkedinName.trim()
    if (str(c.instagram).trim()) {
      BRAND.instagram = c.instagram.trim().replace(/^@/, '')
      BRAND.instagramUrl = `https://instagram.com/${BRAND.instagram}`
    }
  }
}

export async function loadRemoteContent(timeoutMs = 1500) {
  try {
    const ctl = new AbortController()
    const t = setTimeout(() => ctl.abort(), timeoutMs)
    const res = await fetch(`${API}/content.php`, { signal: ctl.signal, headers: { Accept: 'application/json' } })
    clearTimeout(t)
    if (!res.ok) return
    applyContent(await res.json())
  } catch { /* keep defaults */ }
}
