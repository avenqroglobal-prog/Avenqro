import { useCallback, useEffect, useRef, useState } from 'react'
import { onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut } from 'firebase/auth'
import { auth, provider, firebaseReady } from '../firebase.js'
import { API, DEFAULTS, initialsOf } from '../remote.js'
import { youtubeId } from '../data.js'

const SPEC_LABELS = ['Origin', 'Grading', 'Packing', 'Shipping']
const TABS = [['site', 'Page content'], ['products', 'Products'], ['markets', 'Countries'], ['gallery', 'Gallery'], ['team', 'Team'], ['contact', 'Contact info'], ['brand', 'Logo'], ['enquiries', 'Enquiries']]

async function call(path, { method = 'GET', body, form } = {}) {
  const token = auth?.currentUser ? await auth.currentUser.getIdToken() : null
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  let payload
  if (form) payload = form
  else if (body !== undefined) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body) }
  const res = await fetch(`${API}/${path}`, { method, headers, body: payload })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data
}

const DEFAULT_LOGO = `${import.meta.env.BASE_URL}logo-avenqro.png`
const move = (list, i, d) => { const j = i + d; if (j < 0 || j >= list.length) return list; const c = [...list]; [c[i], c[j]] = [c[j], c[i]]; return c }

/* ---------- small building blocks ---------- */
// Drag & drop: returns props for any element that should accept dropped files.
function useDropZone(onFiles) {
  const [over, setOver] = useState(false)
  return {
    over,
    props: {
      onDragOver: (e) => { if (e.dataTransfer?.types?.includes('Files')) { e.preventDefault(); setOver(true) } },
      onDragLeave: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(false) },
      onDrop: (e) => { e.preventDefault(); setOver(false); const f = [...(e.dataTransfer?.files || [])]; if (f.length) onFiles(f) },
    },
  }
}
async function uploadFile(file, { png = false } = {}) {
  if (file.type === 'application/pdf') {
    const fd = new FormData(); fd.append('file', file, 'certificate.pdf')
    return { url: (await call('upload.php', { method: 'POST', form: fd })).url }
  }
  const isVideo = file.type.startsWith('video/')
  const blob = isVideo ? file : png ? await shrink(file, 800, 'image/png') : await shrink(file)
  const fd = new FormData(); fd.append('file', blob, isVideo ? file.name : png ? 'logo.png' : 'photo.jpg')
  const r = await call('upload.php', { method: 'POST', form: fd })
  return { url: r.url, isVideo }
}
function Field({ label, children, hint }) {
  return <label className="af"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>
}
function PhotoField({ value, onChange, label = 'Photo' }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const ref = useRef(null)
  const send = async (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) { setErr('Please drop an image (JPG, PNG or WebP).'); return }
    setBusy(true); setErr('')
    try { onChange((await uploadFile(file)).url) } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  const dz = useDropZone((files) => send(files[0]))
  return (
    <div className="af photo">
      <span>{label}</span>
      <div className={`photo__row dz ${dz.over ? 'dz--over' : ''}`} {...dz.props}>
        <div className="photo__thumb">{value ? <img src={value} alt="" /> : <em>Drop photo here</em>}</div>
        <div className="photo__ctl">
          <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; send(f) }} />
          <button type="button" className="ab ab--gold" disabled={busy} onClick={() => ref.current.click()}>{busy ? 'Uploading…' : value ? 'Replace photo' : 'Upload photo'}</button>
          {value && <button type="button" className="ab ab--ghost" onClick={() => onChange('')}>Remove</button>}
          <small className="dz__hint">or drag a photo onto this box</small>
          <input className="photo__url" placeholder="or paste an image link" value={value || ''} onChange={(e) => onChange(e.target.value)} />
          {err && <small className="err">{err}</small>}
        </div>
      </div>
    </div>
  )
}
function PdfField({ value, onChange, label = 'Certificate PDF (optional)' }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const ref = useRef(null)
  const send = async (file) => {
    if (!file) return
    if (file.type !== 'application/pdf') { setErr('Please choose a PDF file.'); return }
    setBusy(true); setErr('')
    try { onChange((await uploadFile(file)).url) } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  const dz = useDropZone((files) => send(files[0]))
  return (
    <div className="af photo">
      <span>{label}</span>
      <div className={`photo__row dz ${dz.over ? 'dz--over' : ''}`} {...dz.props}>
        <div className="photo__ctl">
          <input ref={ref} type="file" accept="application/pdf" hidden onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; send(f) }} />
          <button type="button" className="ab ab--gold" disabled={busy} onClick={() => ref.current.click()}>{busy ? 'Uploading…' : value ? 'Replace PDF' : 'Upload PDF'}</button>
          {value && <a className="ab ab--ghost" href={value} target="_blank" rel="noreferrer">Open PDF ↗</a>}
          {value && <button type="button" className="ab ab--ghost" onClick={() => onChange('')}>Remove</button>}
          <small className="dz__hint">or drag a PDF onto this box (up to 10 MB)</small>
          {err && <small className="err">{err}</small>}
        </div>
      </div>
    </div>
  )
}
// Phone photos are big; shrink to max 1600px wide JPEG before uploading.
function shrink(file, max = 1600, type = 'image/jpeg') {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const r = Math.min(1, max / img.width)
      const c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      c.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not read that image.'))), type, 0.85)
      URL.revokeObjectURL(img.src)
    }
    img.onerror = () => reject(new Error('Could not read that image.'))
    img.src = URL.createObjectURL(file)
  })
}

function PhotosField({ value, onChange, label = 'Photos' }) {
  const [busy, setBusy] = useState(0)
  const [err, setErr] = useState('')
  const ref = useRef(null)
  const imgs = value || []
  const addFiles = async (files) => {
    const pics = files.filter((f) => f.type.startsWith('image/'))
    if (!pics.length) { setErr('Please use JPG, PNG or WebP photos.'); return }
    setErr(''); setBusy((v) => v + pics.length)
    const urls = []
    for (const f of pics) {
      try { urls.push((await uploadFile(f)).url) } catch (x) { setErr(`${f.name}: ${x.message}`) } finally { setBusy((v) => v - 1) }
    }
    if (urls.length) onChange((cur) => [...(Array.isArray(cur) ? cur : []), ...urls])
  }
  const dz = useDropZone(addFiles)
  const mv = (i, d) => onChange(move(imgs, i, d))
  return (
    <div className="af photo">
      <span>{label} <small className="inl">The first photo is the main one. Visitors can swipe through the rest.</small></span>
      <div className={`photos dz ${dz.over ? 'dz--over' : ''}`} {...dz.props}>
        {imgs.map((u, i) => (
          <div className="pthumb" key={u + i}>
            <img src={u} alt="" />
            {i === 0 && <b>Main</b>}
            <div className="pthumb__bar">
              <button type="button" disabled={i === 0} onClick={() => mv(i, -1)} aria-label="Move earlier">←</button>
              <button type="button" disabled={i === imgs.length - 1} onClick={() => mv(i, 1)} aria-label="Move later">→</button>
              <button type="button" onClick={() => onChange(imgs.filter((_, k) => k !== i))} aria-label="Remove photo">×</button>
            </div>
          </div>
        ))}
        {Array.from({ length: busy }).map((_, k) => <div className="pthumb pthumb--busy" key={`b${k}`}>Uploading…</div>)}
        <input ref={ref} type="file" multiple accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { const f = [...(e.target.files || [])]; e.target.value = ''; addFiles(f) }} />
        <button type="button" className="padd" onClick={() => ref.current.click()}><span>+</span>Add photos<small>or drag them here</small></button>
      </div>
      {err && <small className="err">{err}</small>}
    </div>
  )
}

function RowTools({ i, n, onMove, onDelete }) {
  return (
    <div className="tools">
      <button type="button" className="ab ab--ghost" disabled={i === 0} onClick={() => onMove(-1)} aria-label="Move up">↑</button>
      <button type="button" className="ab ab--ghost" disabled={i === n - 1} onClick={() => onMove(1)} aria-label="Move down">↓</button>
      <button type="button" className="ab ab--danger" onClick={onDelete}>Delete</button>
    </div>
  )
}
function SaveBar({ dirty, saving, msg, onSave }) {
  return (
    <div className="savebar">
      <span className={msg?.startsWith('Saved') ? 'ok' : msg ? 'err' : ''}>{msg || (dirty ? 'You have unsaved changes' : 'All changes saved')}</span>
      <button type="button" className="ab ab--solid" disabled={!dirty || saving} onClick={onSave}>{saving ? 'Saving…' : 'Save changes'}</button>
    </div>
  )
}

/* ---------- editors ---------- */
function useBlock(key, remote, fallback) {
  const [items, setItems] = useState(() => (remote ?? fallback))
  const [orig, setOrig] = useState(() => JSON.stringify(remote ?? fallback))
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const dirty = JSON.stringify(items) !== orig
  const save = async (value = items) => {
    setSaving(true); setMsg('')
    try { await call('content.php', { method: 'POST', body: { key, value } }); setOrig(JSON.stringify(items)); setMsg('Saved. The website now shows this.'); return true }
    catch (e) { setMsg(e.message); return false } finally { setSaving(false) }
  }
  useEffect(() => { if (msg.startsWith('Saved') && dirty) setMsg('') }, [dirty, msg])
  return { items, setItems, dirty, saving, msg, save }
}

const toForm = (p) => ({
  name: p.name || '', text: p.text || '', images: p.images?.length ? p.images : (p.image ? [p.image] : []),
  specs: SPEC_LABELS.map((l, i) => (p.specs?.[i]?.[1] ?? (i === 0 ? p.origin : '')) || ''),
})
const fromForm = (f) => ({ name: f.name.trim(), origin: f.specs[0].trim(), images: f.images.filter(Boolean), image: f.images.filter(Boolean)[0] || '', text: f.text.trim(), specs: SPEC_LABELS.map((l, i) => [l, f.specs[i].trim()]) })

function Products({ remote }) {
  const b = useBlock('products', remote?.map(toForm), DEFAULTS.products.map(toForm))
  const set = (i, patch) => b.setItems((cur) => cur.map((p, k) => (k === i ? { ...p, ...(typeof patch === 'function' ? patch(p) : patch) } : p)))
  const valid = b.items.every((p) => p.name.trim())
  return (
    <section>
      <p className="lead">Add, edit, reorder or remove products. Each product also gets a quote button and appears in the footer and the quote form.</p>
      {b.items.map((p, i) => (
        <article className="card" key={i}>
          <header><strong>{p.name || 'New product'}</strong><RowTools i={i} n={b.items.length} onMove={(d) => b.setItems(move(b.items, i, d))} onDelete={() => window.confirm(`Delete "${p.name || 'this product'}"?`) && b.setItems(b.items.filter((_, k) => k !== i))} /></header>
          <div className="grid2">
            <Field label="Product name"><input value={p.name} onChange={(e) => set(i, { name: e.target.value })} /></Field>
            <Field label="Origin (e.g. Guntur (Andhra Pradesh))"><input value={p.specs[0]} onChange={(e) => set(i, { specs: p.specs.map((s, k) => (k === 0 ? e.target.value : s)) })} /></Field>
          </div>
          <Field label="Short description"><textarea rows="2" value={p.text} onChange={(e) => set(i, { text: e.target.value })} /></Field>
          <div className="grid3">
            {SPEC_LABELS.slice(1).map((l, k) => (
              <Field key={l} label={l}><input value={p.specs[k + 1]} onChange={(e) => set(i, { specs: p.specs.map((s, q) => (q === k + 1 ? e.target.value : s)) })} /></Field>
            ))}
          </div>
          <PhotosField value={p.images} onChange={(v) => set(i, (cur) => ({ images: typeof v === 'function' ? v(cur.images) : v }))} label="Product photos" />
        </article>
      ))}
      <button type="button" className="ab ab--gold add" onClick={() => b.setItems([...b.items, { name: '', text: '', images: [], specs: ['', '', '', ''] }])}>+ Add product</button>
      <SaveBar dirty={b.dirty && valid} saving={b.saving} msg={!valid ? 'Every product needs a name' : b.msg} onSave={() => b.save(b.items.map(fromForm))} />
    </section>
  )
}

function Markets({ remote }) {
  const b = useBlock('markets', remote, DEFAULTS.markets)
  const set = (i, patch) => b.setItems(b.items.map((m, k) => (k === i ? { ...m, ...patch } : m)))
  const valid = b.items.every((m) => m.name.trim())
  return (
    <section>
      <p className="lead">Countries and regions you export to. Flags show for known countries; new ones get a globe.</p>
      {b.items.map((m, i) => (
        <article className="card card--row" key={i}>
          <div className="grid2">
            <Field label="Country / region"><input value={m.name} onChange={(e) => set(i, { name: e.target.value })} /></Field>
            <Field label="Note (who buys)"><input value={m.note} onChange={(e) => set(i, { note: e.target.value })} /></Field>
          </div>
          <RowTools i={i} n={b.items.length} onMove={(d) => b.setItems(move(b.items, i, d))} onDelete={() => b.setItems(b.items.filter((_, k) => k !== i))} />
        </article>
      ))}
      <button type="button" className="ab ab--gold add" onClick={() => b.setItems([...b.items, { name: '', note: 'Importers and wholesale buyers' }])}>+ Add country</button>
      <SaveBar dirty={b.dirty && valid} saving={b.saving} msg={!valid ? 'Every row needs a country name' : b.msg} onSave={() => b.save(b.items.map((m) => ({ name: m.name.trim(), note: m.note.trim() })))} />
    </section>
  )
}


function GalleryRow({ onFile, children }) {
  const dz = useDropZone((files) => onFile(files[0]))
  return <div className={`photo__row dz ${dz.over ? 'dz--over' : ''}`} {...dz.props}>{children}</div>
}

function Gallery({ remote }) {
  const b = useBlock('gallery', remote, DEFAULTS.gallery)
  const [busy, setBusy] = useState(-1)
  const [err, setErr] = useState('')
  const refs = useRef({})
  const set = (i, patch) => b.setItems(b.items.map((g, k) => (k === i ? { ...g, ...patch } : g)))
  const send = async (i, file) => {
    if (!file) return
    setBusy(i); setErr('')
    try { const { url, isVideo } = await uploadFile(file); set(i, { src: url, type: isVideo ? 'video' : 'image' }) }
    catch (x) { setErr(x.message) } finally { setBusy(-1) }
  }
  const pick = (i, e) => { const f = e.target.files?.[0]; e.target.value = ''; send(i, f) }
  // Drop many files at once: each becomes a new gallery item.
  const bulk = async (files) => {
    const media = files.filter((f) => f.type.startsWith('image/') || f.type.startsWith('video/'))
    if (!media.length) { setErr('Please drop photos (JPG, PNG, WebP) or videos (MP4, WebM).'); return }
    setErr(''); setBusy(-2)
    const added = []
    for (const f of media) {
      try { const { url, isVideo } = await uploadFile(f); added.push({ type: isVideo ? 'video' : 'image', src: url, alt: f.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '), tag: '', c: '#E3B65C', cls: '' }) }
      catch (x) { setErr(`${f.name}: ${x.message}`) }
    }
    if (added.length) b.setItems((cur) => [...cur, ...added])
    setBusy(-1)
  }
  const bz = useDropZone(bulk)
  const valid = b.items.every((g) => g.src.trim())
  const add = (type) => b.setItems([...b.items, { type, src: '', alt: '', tag: '', c: '#E3B65C', cls: '' }])
  return (
    <section>
      <p className="lead">Photos and videos shown in the Gallery. Upload a photo, an MP4/WebM video (up to about 100 MB), or paste a YouTube link for a video.</p>
      {err && <p className="err">{err}</p>}
      {b.items.map((g, i) => {
        const yt = g.type === 'video' ? youtubeId(g.src) : ''
        return (
          <article className="card" key={i}>
            <header><strong>{g.type === 'video' ? '▶ Video' : '🖼 Photo'}: {g.alt || 'Untitled'}</strong><RowTools i={i} n={b.items.length} onMove={(d) => b.setItems(move(b.items, i, d))} onDelete={() => window.confirm('Remove this from the gallery?') && b.setItems(b.items.filter((_, k) => k !== i))} /></header>
            <GalleryRow onFile={(f) => send(i, f)}>
              <div className="photo__thumb">
                {!g.src ? <em>Nothing yet</em> : g.type === 'video' && !yt ? <video src={g.src + '#t=0.1'} muted preload="metadata" /> : <img src={yt ? `https://img.youtube.com/vi/${yt}/hqdefault.jpg` : g.src} alt="" />}
              </div>
              <div className="photo__ctl">
                <input ref={(el) => (refs.current[i] = el)} type="file" accept={g.type === 'video' ? 'video/mp4,video/webm' : 'image/jpeg,image/png,image/webp'} hidden onChange={(e) => pick(i, e)} />
                <button type="button" className="ab ab--gold" disabled={busy === i} onClick={() => refs.current[i].click()}>{busy === i ? (g.type === 'video' ? 'Uploading video… please wait' : 'Uploading…') : g.src ? 'Replace file' : g.type === 'video' ? 'Upload video' : 'Upload photo'}</button>
                <select className="ab ab--ghost" value={g.type} onChange={(e) => set(i, { type: e.target.value })} aria-label="Type"><option value="image">Photo</option><option value="video">Video</option></select>
                <input className="photo__url" placeholder={g.type === 'video' ? 'or paste a YouTube link' : 'or paste an image link'} value={g.src} onChange={(e) => set(i, { src: e.target.value })} />
              </div>
            </GalleryRow>
            <div className="grid2" style={{ marginTop: 14 }}>
              <Field label="Title"><input value={g.alt} onChange={(e) => set(i, { alt: e.target.value })} /></Field>
              <Field label="Small label (e.g. Shipping)"><input value={g.tag} onChange={(e) => set(i, { tag: e.target.value })} /></Field>
            </div>
          </article>
        )
      })}
      <div className={`dz dz--big ${bz.over ? 'dz--over' : ''}`} {...bz.props}>{busy === -2 ? 'Uploading… please wait' : 'Drag photos or videos here to add them to the gallery (you can drop several at once)'}</div>
      <div className="addrow"><button type="button" className="ab ab--gold add" onClick={() => add('image')}>+ Add photo</button> <button type="button" className="ab ab--gold add" onClick={() => add('video')}>+ Add video</button></div>
      <SaveBar dirty={b.dirty && valid} saving={b.saving} msg={!valid ? 'Every item needs a photo or video' : b.msg} onSave={() => b.save(b.items.map((g) => ({ type: g.type, src: g.src.trim(), alt: g.alt.trim(), tag: g.tag.trim(), c: g.c, cls: g.cls || '' })))} />
    </section>
  )
}


function Brand({ remote, onLogo }) {
  const b = useBlock('brand', remote, DEFAULTS.brand)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const ref = useRef(null)
  const x = b.items
  const shown = x.logo || DEFAULT_LOGO
  const send = async (file) => {
    if (!file) return
    if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') { setErr('Please use a PNG, JPG or WebP image (SVG is not supported).'); return }
    setBusy(true); setErr('')
    try { b.setItems({ ...x, logo: (await uploadFile(file, { png: true })).url }) } catch (e) { setErr(e.message) } finally { setBusy(false) }
  }
  const dz = useDropZone((f) => send(f[0]))
  return (
    <section>
      <p className="lead">Upload the company logo. It replaces the current logo in the website header and footer, and in this admin. A PNG with a transparent background looks best.</p>
      <article className="card">
        <div className={`logo-drop dz ${dz.over ? 'dz--over' : ''}`} {...dz.props}>
          <figure className="logo-fig"><div className="logo-prev logo-prev--light"><img src={shown} alt="" /></div><figcaption>On light background</figcaption></figure>
          <figure className="logo-fig"><div className="logo-prev logo-prev--dark"><img src={shown} alt="" className={x.logo ? '' : 'invert'} /></div><figcaption>On dark background</figcaption></figure>
          <div className="logo-ctl">
            <input ref={ref} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; send(f) }} />
            <div className="logo-ctl__btns">
              <button type="button" className="ab ab--gold" disabled={busy} onClick={() => ref.current.click()}>{busy ? 'Uploading…' : x.logo ? 'Replace logo' : 'Upload logo'}</button>
              {x.logo && <button type="button" className="ab ab--ghost" onClick={() => b.setItems({ ...x, logo: '' })}>Use the default seal</button>}
            </div>
            <small className="dz__hint">{x.logo ? 'Your logo is shown above.' : 'Showing the built-in Avenqro Global logo.'} You can also drag a logo file onto this box.</small>
            {err && <small className="err">{err}</small>}
          </div>
        </div>
        {x.logo && <label className="check"><input type="checkbox" checked={x.logoShowText !== false} onChange={(e) => b.setItems({ ...x, logoShowText: e.target.checked })} /> Show the “AVENQRO – Global Exports &amp; Imports” text next to the logo <small>(turn off if your logo already contains the name)</small></label>}
      </article>
      <SaveBar dirty={b.dirty} saving={b.saving} msg={b.msg} onSave={async () => { await b.save({ logo: x.logo, logoShowText: x.logoShowText !== false }); onLogo(x.logo) }} />
    </section>
  )
}

function Team({ remote }) {
  const b = useBlock('team', remote?.map((p) => ({ name: p.name, role: p.role, phone: p.phone || '', image: p.image || '' })), DEFAULTS.team.map((p) => ({ name: p.name, role: p.role, phone: p.phone || '', image: p.image || '' })))
  const set = (i, patch) => b.setItems(b.items.map((p, k) => (k === i ? { ...p, ...patch } : p)))
  const valid = b.items.every((p) => p.name.trim())
  return (
    <section>
      <p className="lead">People shown in the Team section, in this order.</p>
      {b.items.map((p, i) => (
        <article className="card" key={i}>
          <header><strong>{p.name || 'New person'}</strong><RowTools i={i} n={b.items.length} onMove={(d) => b.setItems(move(b.items, i, d))} onDelete={() => window.confirm(`Remove ${p.name || 'this person'}?`) && b.setItems(b.items.filter((_, k) => k !== i))} /></header>
          <div className="grid3">
            <Field label="Name"><input value={p.name} onChange={(e) => set(i, { name: e.target.value })} /></Field>
            <Field label="Role (e.g. Founder)"><input value={p.role} onChange={(e) => set(i, { role: e.target.value })} /></Field>
            <Field label="Phone"><input value={p.phone} onChange={(e) => set(i, { phone: e.target.value })} placeholder="+91 …" /></Field>
          </div>
          <PhotoField value={p.image} onChange={(v) => set(i, { image: v })} label={`Photo (initials ${initialsOf(p.name) || '–'} show if empty)`} />
        </article>
      ))}
      <button type="button" className="ab ab--gold add" onClick={() => b.setItems([...b.items, { name: '', role: '', phone: '', image: '' }])}>+ Add person</button>
      <SaveBar dirty={b.dirty && valid} saving={b.saving} msg={!valid ? 'Every person needs a name' : b.msg} onSave={() => b.save(b.items.map((p) => ({ name: p.name.trim(), role: p.role.trim(), phone: p.phone.trim(), image: p.image.trim() })))} />
    </section>
  )
}

function Contact({ remote }) {
  const b = useBlock('contact', remote && { ...DEFAULTS.contact, ...remote }, DEFAULTS.contact)
  const set = (k) => (e) => b.setItems({ ...b.items, [k]: e.target.value })
  const c = b.items
  return (
    <section>
      <p className="lead">Contact details shown across the site (header, footer, contact section, call and WhatsApp buttons).</p>
      <article className="card">
        <div className="grid2">
          <Field label="Direct phone (calls)"><input value={c.phone} onChange={set('phone')} /></Field>
          <Field label="WhatsApp number" hint="Digits with country code, e.g. 919908590305"><input value={c.whatsapp} onChange={set('whatsapp')} /></Field>
          <Field label="Email"><input type="email" value={c.email} onChange={set('email')} /></Field>
          <Field label="Instagram username" hint="without the @"><input value={c.instagram} onChange={set('instagram')} /></Field>
        </div>
        <div className="grid2">
          <Field label="Facebook page link" hint="Full link, starting with https://. Leave empty to hide."><input value={c.facebook || ''} onChange={set('facebook')} placeholder="https://www.facebook.com/…" /></Field>
          <Field label="LinkedIn page link" hint="Full link, starting with https://. Leave empty to hide."><input value={c.linkedin || ''} onChange={set('linkedin')} placeholder="https://www.linkedin.com/…" /></Field>
        </div>
        <div className="grid2">
          <Field label="Facebook page name" hint="Shown next to the Facebook icon"><input value={c.facebookName || ''} onChange={set('facebookName')} /></Field>
          <Field label="LinkedIn page name" hint="Shown next to the LinkedIn icon"><input value={c.linkedinName || ''} onChange={set('linkedinName')} /></Field>
        </div>
        <Field label="Office address"><textarea rows="2" value={c.address} onChange={set('address')} /></Field>
        <Field label="Google Maps link (optional)" hint="Adds a “Get directions” link"><input value={c.mapUrl} onChange={set('mapUrl')} /></Field>
      </article>
      <SaveBar dirty={b.dirty} saving={b.saving} msg={b.msg} onSave={() => b.save({ ...c, phone: c.phone.trim(), whatsapp: c.whatsapp.replace(/\D/g, ''), email: c.email.trim(), address: c.address.trim(), mapUrl: c.mapUrl.trim(), instagram: c.instagram.trim().replace(/^@/, ''), facebook: (c.facebook || '').trim(), linkedin: (c.linkedin || '').trim(), facebookName: (c.facebookName || '').trim(), linkedinName: (c.linkedinName || '').trim() })} />
    </section>
  )
}

/* ---------- whole-page content ---------- */
const getP = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o)
const setP = (o, p, v) => {
  const ks = p.split('.'); const root = Array.isArray(o) ? [...o] : { ...o }; let cur = root
  ks.forEach((k, n) => {
    if (n === ks.length - 1) { cur[k] = v; return }
    const nx = cur[k]; cur[k] = Array.isArray(nx) ? [...nx] : nx && typeof nx === 'object' ? { ...nx } : /^\d+$/.test(ks[n + 1]) ? [] : {}
    cur = cur[k]
  })
  return root
}
const T = (path, label, type = 'text', hint) => ({ path, label, type, hint })
const MARK = 'Tip: wrap words in [[double square brackets]] to show them in gold.'
const SECTIONS = [
  { id: 'top', title: 'Top bar & footer', fields: [T('topTag', 'Tagline in the top bar'), T('footer.about', 'Footer description', 'area'), T('footer.creditText', 'Footer credit text'), T('footer.creditHandle', 'Footer credit Instagram name', 'text', 'without the @')] },
  { id: 'hero', title: 'Home banner (slides)', fields: [], lists: [{
    path: 'hero.slides', label: 'Slide', add: '+ Add slide', title: 'title',
    blank: { kicker: '', title: 'New slide', text: '', image: '', tone: '#F4C453', cta: ['Learn more', '#products'] },
    fields: [T('kicker', 'Small line above the title'), T('title', 'Big title'), T('text', 'Description', 'area'), T('image', 'Background photo', 'photo'), T('tone', 'Title colour', 'color'), T('cta.0', 'Button text'), T('cta.1', 'Button link', 'text', 'e.g. #contact, #products or a full https:// link'), T('cta2.0', 'Second button text (optional)'), T('cta2.1', 'Second button link'), T('chips', 'Product chips (comma separated, first slide only)', 'csv'), T('reach', 'Shipping-to line (first slide only)')],
  }, { path: 'hero.facts', label: 'Key fact (strip under the banner)', add: '+ Add fact', title: 'label', blank: { label: '', value: '' }, fields: [T('label', 'Heading'), T('value', 'Text', 'area')] }] },
  { id: 'ticker', title: 'Scrolling strip', fields: [], lists: [{ path: 'ticker', label: 'Scrolling text', add: '+ Add item', simple: true }] },
  { id: 'about', title: 'About us', fields: [T('about.label', 'Section label'), T('about.title', 'Heading', 'text', MARK), T('about.image', 'Photo', 'photo'), T('about.lead', 'Main paragraph', 'area', 'Tip: wrap words in {{double curly brackets}} to highlight them.'), T('about.body', 'Second paragraph', 'area'), T('about.link', 'Link text')], lists: [{ path: 'about.rows', label: 'Fact row', add: '+ Add row', title: 'label', blank: { label: '', value: '' }, fields: [T('label', 'Label'), T('value', 'Value')] }] },
  { id: 'services', title: 'What we do', fields: [T('services.label', 'Section label'), T('services.title', 'Heading', 'text', MARK), T('services.bg', 'Background photo', 'photo')], lists: [{ path: 'services.items', label: 'Service', add: '+ Add service', title: 'title', blank: { title: '', text: '' }, fields: [T('title', 'Title'), T('text', 'Text', 'area')] }] },
  { id: 'products', title: 'Products heading', fields: [T('products.label', 'Section label'), T('products.title', 'Heading', 'text', MARK), T('products.cta', 'Quote button text')] },
  { id: 'why', title: 'Why Avenqro', fields: [T('why.label', 'Section label'), T('why.title', 'Heading', 'text', MARK)], lists: [{ path: 'why.items', label: 'Point', add: '+ Add point', title: 'title', blank: { title: '', text: '' }, fields: [T('title', 'Title'), T('text', 'Text', 'area')] }] },
  { id: 'markets', title: 'Export markets heading', fields: [T('markets.label', 'Section label'), T('markets.title', 'Heading', 'text', MARK)] },
  { id: 'process', title: 'How we work', fields: [T('process.label', 'Section label'), T('process.title', 'Heading', 'text', MARK), T('process.docsTitle', 'Documents box title'), T('process.docsText', 'Documents box text', 'area')], lists: [{ path: 'process.steps', label: 'Step', add: '+ Add step', title: 'title', blank: { title: '', text: '' }, fields: [T('title', 'Title'), T('text', 'Text', 'area')] }, { path: 'process.docs', label: 'Document', add: '+ Add document', simple: true }] },
  { id: 'gallery', title: 'Gallery & team headings', fields: [T('gallery.label', 'Gallery label'), T('gallery.title', 'Gallery heading', 'text', MARK), T('gallery.hint', 'Gallery hint line'), T('team.label', 'Team label'), T('team.title', 'Team heading', 'text', MARK)] },
  { id: 'testimonials', title: 'Client feedback (hidden while empty)', fields: [T('testimonials.label', 'Section label'), T('testimonials.title', 'Heading')], lists: [{ path: 'testimonials.items', label: 'Testimonial', add: '+ Add testimonial', title: 'name', blank: { name: '', role: '', text: '' }, fields: [T('name', 'Name'), T('role', 'Company / role'), T('text', 'What they said', 'area')] }] },
  { id: 'certs', title: 'Certificates (hidden while empty)', fields: [T('certs.label', 'Section label'), T('certs.title', 'Heading')], lists: [{ path: 'certs.items', label: 'Certificate', add: '+ Add certificate', title: 'name', blank: { name: '', text: '', image: '', file: '' }, fields: [T('name', 'Name'), T('text', 'Details', 'area'), T('image', 'Photo / badge (shown on the card)', 'photo'), T('file', 'Certificate PDF (opens when a visitor clicks)', 'pdf')] }] },
  { id: 'cta', title: 'Free-quote banner', fields: [T('cta.eyebrow', 'Small label'), T('cta.title', 'Heading', 'text', MARK), T('cta.text', 'Text', 'area'), T('cta.button', 'Main button text'), T('cta.link', 'Second link text')] },
  { id: 'contact', title: 'Contact section text', fields: [T('contact.label', 'Section label'), T('contact.title', 'Heading', 'text', MARK), T('contact.heading', 'Left box heading'), T('contact.text', 'Left box text', 'area')] },
]
function Inp({ f, value, onChange }) {
  const v = f.type === 'csv' ? (Array.isArray(value) ? value.join(', ') : '') : (value ?? '')
  if (f.type === 'photo') return <PhotoField value={v} onChange={onChange} label={f.label} />
  if (f.type === 'pdf') return <PdfField value={v} onChange={onChange} label={f.label} />
  return (
    <Field label={f.label} hint={f.hint}>
      {f.type === 'area' ? <textarea rows="3" value={v} onChange={(e) => onChange(e.target.value)} />
        : f.type === 'color' ? <span className="colorrow"><input type="color" value={/^#[0-9a-f]{6}$/i.test(v) ? v : '#F4C453'} onChange={(e) => onChange(e.target.value)} /><input value={v} onChange={(e) => onChange(e.target.value)} /></span>
        : <input value={v} onChange={(e) => onChange(f.type === 'csv' ? e.target.value.split(',').map((x) => x.trimStart()) : e.target.value)} />}
    </Field>
  )
}
function PageContent({ remote }) {
  const init = () => { const base = JSON.parse(JSON.stringify(DEFAULTS.site)); const merge = (t, s) => { Object.keys(t).forEach((k) => { if (s?.[k] === undefined) return; if (Array.isArray(t[k])) { if (Array.isArray(s[k])) t[k] = s[k] } else if (t[k] && typeof t[k] === 'object') merge(t[k], s[k]); else if (typeof s[k] === typeof t[k]) t[k] = s[k] }) }; if (remote) merge(base, remote); return base }
  const b = useBlock('site', undefined, undefined)
  const [data, setData] = useState(init)
  const [orig, setOrig] = useState(() => JSON.stringify(init()))
  const dirty = JSON.stringify(data) !== orig
  const put = (p, v) => setData((d) => setP(d, p, v))
  const save = async () => {
    const clean = JSON.parse(JSON.stringify(data, (k, v) => (k === 'csv' ? v : v)))
    const strip = (o) => { if (Array.isArray(o)) return o.map(strip); if (o && typeof o === 'object') { const r = {}; Object.keys(o).forEach((k) => { r[k] = strip(o[k]) }); return r } return typeof o === 'string' ? o.trim() : o }
    const value = strip(clean)
    const fix = (arr) => arr
    value.hero.slides = value.hero.slides.map((s) => ({ ...s, chips: (s.chips || []).filter(Boolean) })).map((s) => { if (!s.chips.length) delete s.chips; if (s.cta2 && !s.cta2[0]) delete s.cta2; if (s.cta && !s.cta[0]) delete s.cta; return s })
    value.certs.items = value.certs.items.filter((c) => c.name || c.image || c.file)
    value.testimonials.items = value.testimonials.items.filter((t) => t.name || t.text)
    value.ticker = fix(value.ticker).filter(Boolean); value.process.docs = value.process.docs.filter(Boolean)
    if (await b.save(value)) setOrig(JSON.stringify(data))
  }
  return (
    <section>
      <p className="lead">Every piece of text and the big photos on the home page are here. Open a section, change it, then press Save. Products, countries, gallery, team, logo and contact details have their own tabs.</p>
      {SECTIONS.map((sec) => (
        <details className="card sec" key={sec.id}>
          <summary><strong>{sec.title}</strong></summary>
          <div className="sec__body">
            <div className="grid2">{sec.fields.map((f) => <Inp key={f.path} f={f} value={getP(data, f.path)} onChange={(v) => put(f.path, v)} />)}</div>
            {(sec.lists || []).map((L) => {
              const list = getP(data, L.path) || []
              return (
                <div className="sublist" key={L.path}>
                  {list.map((it, i) => (
                    <article className="card card--inner" key={i}>
                      <header><strong>{L.label} {i + 1}{(L.simple ? it : it[L.title]) ? ` · ${String(L.simple ? it : it[L.title]).slice(0, 40)}` : ''}</strong>
                        <RowTools i={i} n={list.length} onMove={(d) => put(L.path, move(list, i, d))} onDelete={() => put(L.path, list.filter((_, k) => k !== i))} /></header>
                      {L.simple
                        ? <Field label="Text"><input value={it} onChange={(e) => put(L.path, list.map((x, k) => (k === i ? e.target.value : x)))} /></Field>
                        : <div className="grid2">{L.fields.map((f) => <Inp key={f.path} f={f} value={getP(it, f.path)} onChange={(v) => put(`${L.path}.${i}.${f.path}`, v)} />)}</div>}
                    </article>
                  ))}
                  <button type="button" className="ab ab--gold add" onClick={() => put(L.path, [...list, L.simple ? '' : JSON.parse(JSON.stringify(L.blank))])}>{L.add}</button>
                </div>
              )
            })}
          </div>
        </details>
      ))}
      <SaveBar dirty={dirty} saving={b.saving} msg={b.msg} onSave={save} />
    </section>
  )
}

function Enquiries() {
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  const load = useCallback(() => call('enquiry.php').then((r) => { setRows(r.items); setErr('') }).catch((e) => setErr(e.message)), [])
  useEffect(() => { load() }, [load])
  const status = async (id, s) => { setRows(rows.map((r) => (r.id === id ? { ...r, status: s } : r))); try { await call('enquiry.php', { method: 'POST', body: { action: 'status', id, status: s } }) } catch (e) { setErr(e.message); load() } }
  const del = async (id) => { if (!window.confirm('Delete this enquiry permanently?')) return; try { await call('enquiry.php', { method: 'POST', body: { action: 'delete', id } }); setRows(rows.filter((r) => r.id !== id)) } catch (e) { setErr(e.message) } }
  const csv = () => {
    const cols = ['created_at', 'status', 'name', 'company', 'email', 'phone', 'product', 'country', 'quantity', 'shipping', 'message']
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const text = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n')
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv' })); a.download = 'avenqro-enquiries.csv'; a.click()
  }
  if (err && !rows) return <p className="err">{err}</p>
  if (!rows) return <p className="lead">Loading…</p>
  return (
    <section>
      <div className="enq__top"><p className="lead">{rows.length} enquir{rows.length === 1 ? 'y' : 'ies'}. Newest first.</p><div><button type="button" className="ab ab--ghost" onClick={load}>Refresh</button> <button type="button" className="ab ab--gold" disabled={!rows.length} onClick={csv}>Download Excel (CSV)</button></div></div>
      {err && <p className="err">{err}</p>}
      {!rows.length && <p className="empty">No enquiries yet. They appear here when someone sends the quote form on the website.</p>}
      {rows.map((r) => {
        const digits = (r.phone || '').replace(/\D/g, '')
        return (
          <article className={`card enq enq--${r.status}`} key={r.id}>
            <header>
              <strong>{r.name}{r.company ? ` · ${r.company}` : ''}</strong>
              <span className="when">{new Date(r.created_at).toLocaleString()}</span>
            </header>
            <p className="enq__meta"><b>{r.product}</b>{r.country && ` → ${r.country}`}{r.quantity && ` · ${r.quantity} MT`}{r.shipping && ` · ${r.shipping}`}</p>
            {r.message && <p className="enq__msg">{r.message}</p>}
            <div className="enq__act">
              <a className="ab ab--ghost" href={`mailto:${r.email}?subject=${encodeURIComponent('Re: your quote request')}`}>Email</a>
              {digits && <a className="ab ab--ghost" href={`https://wa.me/${digits}`} target="_blank" rel="noreferrer">WhatsApp</a>}
              {digits && <a className="ab ab--ghost" href={`tel:${r.phone}`}>Call</a>}
              <select value={r.status} onChange={(e) => status(r.id, e.target.value)} aria-label="Status"><option>New</option><option>Replied</option><option>Closed</option></select>
              <button type="button" className="ab ab--danger" onClick={() => del(r.id)}>Delete</button>
            </div>
          </article>
        )
      })}
    </section>
  )
}

/* ---------- shell ---------- */
export default function Admin() {
  const [user, setUser] = useState(undefined) // undefined = checking, null = signed out
  const [state, setState] = useState('checking') // checking | denied | ready
  const [remote, setRemote] = useState(null)
  const [tab, setTab] = useState('products')
  const [msg, setMsg] = useState('')
  const [logo, setLogo] = useState('')

  useEffect(() => { fetch(`${API}/content.php`).then((r) => r.json()).then((d) => setLogo(d?.brand?.logo || '')).catch(() => {}) }, [])

  useEffect(() => {
    if (!auth) { setUser(null); return }
    return onAuthStateChanged(auth, (u) => setUser(u))
  }, [])

  useEffect(() => {
    if (!user) { setState('checking'); return }
    let live = true
    setState('checking')
    call('me.php').then(() => fetch(`${API}/content.php`).then((r) => r.json())).then((d) => { if (live) { setRemote(d); setState('ready') } })
      .catch((e) => { if (live) { setMsg(e.message); setState('denied') } })
    return () => { live = false }
  }, [user])

  const login = async () => {
    setMsg('')
    try { await signInWithPopup(auth, provider) }
    catch (e) {
      if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') signInWithRedirect(auth, provider)
      else if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') setMsg(e.code === 'auth/unauthorized-domain' ? 'This website address is not authorised in Firebase yet (Authentication → Settings → Authorised domains).' : e.message)
    }
  }

  if (!firebaseReady) return <Gate logo={logo} title="Admin not configured" text="The Firebase settings (VITE_FIREBASE_…) are missing from this build. Add them in Hostinger and redeploy." />
  if (user === undefined) return <Gate logo={logo} title="Loading…" />
  if (!user) return <Gate logo={logo} title="Avenqro admin" text="Sign in with the company Google account to manage the website." msg={msg}><button className="ab ab--solid big" onClick={login}><GoogleG /> Sign in with Google</button></Gate>
  if (state === 'checking') return <Gate logo={logo} title="Checking access…" />
  if (state === 'denied') return <Gate logo={logo} title="No access" text={msg || 'This account is not allowed to manage the site.'}><button className="ab ab--ghost big" onClick={() => signOut(auth)}>Sign out and use another account</button></Gate>

  return (
    <div className="admin">
      <header className="admin__bar">
        <div className="admin__brand"><img src={logo || DEFAULT_LOGO} alt="" className="admin__logo" /><div><strong>Avenqro admin</strong><small>{user.email}</small></div></div>
        <div><a className="ab ab--ghost" href="/" target="_blank" rel="noreferrer">View website ↗</a> <button className="ab ab--ghost" onClick={() => signOut(auth)}>Sign out</button></div>
      </header>
      <nav className="admin__tabs" aria-label="Sections">{TABS.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</nav>
      <main className="admin__main" key={tab}>
        {tab === 'site' && <PageContent remote={remote.site} />}
        {tab === 'products' && <Products remote={remote.products} />}
        {tab === 'markets' && <Markets remote={remote.markets} />}
        {tab === 'gallery' && <Gallery remote={remote.gallery} />}
        {tab === 'brand' && <Brand remote={remote.brand} onLogo={setLogo} />}
        {tab === 'team' && <Team remote={remote.team} />}
        {tab === 'contact' && <Contact remote={remote.contact} />}
        {tab === 'enquiries' && <Enquiries />}
      </main>
    </div>
  )
}
function Gate({ logo, title, text, msg, children }) {
  return (
    <div className="gate"><div className="gate__box">
      <img src={logo || DEFAULT_LOGO} alt="" className="gate__logo" />
      <h1>{title}</h1>{text && <p>{text}</p>}{msg && <p className="err">{msg}</p>}{children}
    </div></div>
  )
}
const GoogleG = () => <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.7 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" /><path fill="#FBBC05" d="M10.4 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.9-4.7l-7.8-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.8-6.1z" /><path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.6l-7.5-5.8c-2.1 1.4-4.7 2.3-7.7 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.5 42.6 14.6 48 24 48z" /></svg>
