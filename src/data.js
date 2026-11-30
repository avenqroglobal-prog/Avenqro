// All editable business content lives here.
// Photos: free-to-use Unsplash images for now. Replace with the client's own photos:
// put files in /public/images and use e.g. '/images/onions.jpg'.
const photo = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`
export const PHOTOS = {
  hero: photo('1753018302272-282d3ea2c430', 2400),
  onions: photo('1639172486437-28d0e1ce6493'),
  green: photo('1504394448285-7adeab975d7d'),
  red: photo('1752007085497-e835495e2e25'),
  rice: photo('1561504935-4e7d4516a2d1'),
  turmeric: photo('1741513599050-487ccfb86275'),
  coconut: photo('1537191072641-5e19cc173c6a'),
  banana: photo('1603833665858-e61d17a86224'),
  port: photo('1769144256181-698b8f807066', 2000),
}

export const BRAND = {
  name: 'Avenqro',
  logo: `${import.meta.env.BASE_URL}logo-avenqro.png`,
  logoShowText: false,
  logoWide: true,
  full: 'Avenqro Global Exports & Imports',
  instagram: 'Avenqro_Exim',
  instagramUrl: 'https://instagram.com/Avenqro_Exim',
  facebookName: 'Avenqro Hub',
  linkedinName: 'Avenqro Exim',
  facebookUrl: 'https://www.facebook.com/share/1EwU19sxQ9/',
  linkedinUrl: 'https://www.linkedin.com/in/avenqro-global-exports-and-imports-185268448',
}

export const CONTACT = {
  email: 'Avenqro.global@gmail.com', // enquiry form opens a prefilled mail to this address
  phone: '+91 99085 90305', // direct line: calls from header, footer and call button
  address: '8-3-3, Nizampeta, Khammam, Telangana 507001, India',
  whatsapp: '919908590305', // digits with country code, e.g. 919876543210. A floating WhatsApp button appears when set.
  mapUrl: '', // a Google Maps link to the office. A Get directions link appears when set.
}

export const NAV = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'What we do' },
  { href: '#products', label: 'Products' },
  { href: '#markets', label: 'Markets' },
  { href: '#process', label: 'Process' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#team', label: 'Team' },
  { href: '#contact', label: 'Contact' },
]

export const PRODUCTS = [
  {
    name: 'Onions',
    origin: 'Nashik (Maharashtra)',
    image: PHOTOS.onions,
    text: 'Firm, well-cured onions, graded by size and packed for long sea voyages.',
    specs: [['Origin', 'Nashik (Maharashtra)'], ['Grading', 'By size, on request'], ['Packing', 'Mesh bags or cartons, per buyer specification'], ['Shipping', 'Sea freight, containerised']],
  },
  {
    name: 'Green chilli',
    origin: 'Guntur (Andhra Pradesh)',
    image: PHOTOS.green,
    text: 'Fresh green chillies, picked and packed to hold quality in transit.',
    specs: [['Origin', 'Guntur (Andhra Pradesh)'], ['Grading', 'By size and condition'], ['Packing', 'Cartons, per buyer specification'], ['Shipping', 'Air or sea freight']],
  },
  {
    name: 'Red chilli',
    origin: 'Guntur (Andhra Pradesh) and Khammam (Telangana)',
    image: PHOTOS.red,
    text: 'Dried red chillies with consistent colour and heat, cleaned and packed dry.',
    specs: [['Origin', 'Guntur (Andhra Pradesh) and Khammam (Telangana)'], ['Grading', 'By colour, heat and stem'], ['Packing', 'Bags, per buyer specification'], ['Shipping', 'Air or sea freight']],
  },
  {
    name: 'Rice',
    origin: 'Telangana and Andhra Pradesh',
    image: PHOTOS.rice,
    text: 'Quality rice, milled and sorted to specification, in retail and bulk packing.',
    specs: [['Origin', 'Telangana and Andhra Pradesh'], ['Grading', 'Milled and sorted to specification'], ['Packing', 'Retail packs or bulk bags'], ['Shipping', 'Air or sea freight']],
  },
  {
    name: 'Turmeric',
    origin: 'Nizamabad (Telangana), Maharashtra and Karnataka',
    image: PHOTOS.turmeric,
    text: 'Turmeric with rich colour and aroma, cleaned, sorted and packed dry for export.',
    specs: [['Origin', 'Nizamabad district (Telangana), and the states of Maharashtra and Karnataka'], ['Grading', 'By size and curcumin colour, on request'], ['Packing', 'Bags, per buyer specification'], ['Shipping', 'Air or sea freight']],
  },
  {
    name: 'Tender coconut',
    origin: 'Andhra Pradesh, Kerala and Tamil Nadu',
    image: PHOTOS.coconut,
    text: 'Fresh tender coconuts, harvested young and packed to arrive full of water.',
    specs: [['Origin', 'The states of Andhra Pradesh, Kerala and Tamil Nadu'], ['Grading', 'By size and freshness'], ['Packing', 'Trimmed and cartoned, per buyer specification'], ['Shipping', 'Air freight, or sea freight in temperature-controlled containers']],
  },
  {
    name: 'Bananas',
    origin: 'Andhra Pradesh and Kerala',
    image: PHOTOS.banana,
    text: 'Fresh bananas, harvested at the right stage and packed to ripen on arrival.',
    specs: [['Origin', 'The states of Andhra Pradesh and Kerala'], ['Grading', 'By size and ripeness stage'], ['Packing', 'Cartons, per buyer specification'], ['Shipping', 'Air freight, or sea freight in temperature-controlled containers']],
  },
]

export const MARKETS = [
  { name: 'United Arab Emirates', note: 'Importers, wholesalers and distributors' },
  { name: 'Qatar', note: 'Food importers and distributors' },
  { name: 'United Kingdom', note: 'Wholesale buyers' },
  { name: 'Europe', note: 'Importers and wholesale buyers' },
  { name: 'Australia', note: 'Importers and wholesale buyers' },
  { name: 'USA', note: 'Importers, wholesalers and distributors' },
  { name: 'Sri Lanka', note: 'Food importers and wholesalers' },
  { name: 'Africa', note: 'Importers and wholesale buyers' },
]

export const TEAM = [
  { name: 'Shivaram', role: 'Founder', initials: 'SR', phone: '+91 75697 10799', image: null },
  { name: 'Showry', role: 'Founder', initials: 'SH', phone: '+91 99085 90305', image: null },
  { name: 'Arslan Hussain', role: 'Founder', initials: 'AH', phone: '+91 74165 09394', image: null },
  { name: 'Saii Seshuu', role: 'Managing Director', initials: 'SS', phone: '+91 79957 60241', image: null },
]

export const FORM_PRODUCTS = ['Onions', 'Green chilli', 'Red chilli', 'Rice', 'Turmeric', 'Tender coconut', 'Bananas', 'Multiple products']
export const FORM_SHIPPING = ['Sea freight', 'Air freight', 'Not sure yet']

export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// Header menu. Items with `children` become dropdowns.
export const MENU = [
  { href: '#about', label: 'About', children: [{ href: '#about', label: 'Company' }, { href: '#why', label: 'Why Avenqro' }, { href: '#team', label: 'Team' }] },
  { href: '#services', label: 'What we do' },
  { href: '#products', label: 'Products', children: PRODUCTS.map((p) => ({ href: `#product-${slug(p.name)}`, label: p.name })) },
  { href: '#markets', label: 'Markets' },
  { href: '#process', label: 'Process' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

// Add real client reviews here and a Testimonials section appears automatically.
// Example: { name: 'Buyer name', country: 'UAE', text: 'Their review.' }
export const TESTIMONIALS = []

// Add real memberships/certificates here and a Certifications section appears automatically.
// Example: { name: 'FSSAI' }  (add `image: '/images/fssai.png'` to show a logo)
export const CERTIFICATIONS = []

export const GALLERY = [
  { type: 'image', src: PHOTOS.onions, alt: 'Onions', tag: 'Nashik', c: '#9B2A8A', cls: 'g-hero' },
  { type: 'image', src: PHOTOS.green, alt: 'Green chilli', tag: 'Guntur', c: '#2EAA55' },
  { type: 'image', src: PHOTOS.red, alt: 'Red chilli', tag: 'Guntur & Khammam', c: '#D8232A' },
  { type: 'image', src: PHOTOS.rice, alt: 'Rice', tag: 'Telangana & AP', c: '#D9A02B', cls: 'g-wide' },
  { type: 'image', src: PHOTOS.turmeric, alt: 'Turmeric', tag: 'Nizamabad', c: '#F5A524' },
  { type: 'image', src: PHOTOS.coconut, alt: 'Tender coconut', tag: 'AP, Kerala & TN', c: '#14907F' },
  { type: 'image', src: PHOTOS.banana, alt: 'Bananas', tag: 'AP & Kerala', c: '#E8C21A', cls: 'g-wide' },
  { type: 'image', src: PHOTOS.port, alt: 'Container port', tag: 'Shipping', c: '#E3B65C', cls: 'g-wide' },
  { type: 'image', src: PHOTOS.hero, alt: 'Crop fields', tag: 'At source', c: '#E3B65C', cls: 'g-wide' },
]

// YouTube links can be pasted in the admin instead of uploading a video file.
export const youtubeId = (u = '') => (u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/) || [])[1] || ''

// Text and photos for every section of the page. All of this can be edited from /admin → Page content.
// Markup in titles: [[words]] are highlighted in gold, {{words}} are marked in running text.
export const SITE = {
  topTag: 'Exporters of fresh produce and spices from India',
  hero: {
    slides: [
      { kicker: 'Welcome to', title: 'Avenqro Global Exports & Imports', text: 'Fresh produce and spices from India to the Gulf, Europe, USA, Australia, Sri Lanka and Africa.', image: PHOTOS.hero, cta: ['Contact us', '#contact'], cta2: ['Our products', '#products'], chips: ['Onions', 'Chillies', 'Rice', 'Turmeric', 'Coconut', 'Bananas'], reach: 'UAE · Qatar · UK · Europe · USA · Australia · Sri Lanka · Africa', brand: true },
      { kicker: 'Direct from Nashik', title: 'Onions', tone: '#E07AD0', text: 'Firm, well-cured onions graded by size and packed for long sea voyages.', image: PHOTOS.onions, cta: ['View onions', '#products'] },
      { kicker: 'Direct from Guntur', title: 'Green chilli', tone: '#3FE077', text: 'Fresh green chillies, picked at the right stage and packed to hold colour, heat and quality.', image: PHOTOS.green, cta: ['View green chilli', '#products'] },
      { kicker: 'Direct from Guntur & Khammam', title: 'Red chilli', tone: '#FF5A4F', text: 'Dried red chillies with deep colour and strong heat, cleaned, sorted and packed dry.', image: PHOTOS.red, cta: ['View red chilli', '#products'] },
      { kicker: 'Telangana & Andhra Pradesh', title: 'Rice', tone: '#F4C453', text: 'Quality rice, milled and sorted to specification, in retail and bulk packing.', image: PHOTOS.rice, cta: ['View rice', '#products'] },
      { kicker: 'Nizamabad, Maharashtra & Karnataka', title: 'Turmeric', tone: '#F5A524', text: 'Turmeric with rich colour and aroma, cleaned, sorted and packed dry.', image: PHOTOS.turmeric, cta: ['View turmeric', '#products'] },
      { kicker: 'Andhra Pradesh, Kerala & Tamil Nadu', title: 'Tender coconut', tone: '#5FD8C4', text: 'Fresh tender coconuts, harvested young and packed to arrive full of water.', image: PHOTOS.coconut, cta: ['View coconuts', '#products'] },
      { kicker: 'Andhra Pradesh & Kerala', title: 'Bananas', tone: '#F7D84A', text: 'Fresh bananas, harvested at the right stage and packed to ripen on arrival.', image: PHOTOS.banana, cta: ['View bananas', '#products'] },
    ],
    facts: [
      { label: 'Products', value: 'Onions, chillies, rice, turmeric, tender coconut, bananas' },
      { label: 'Sourced from', value: 'Maharashtra, Andhra Pradesh, Telangana, Tamil Nadu, Karnataka, Kerala' },
      { label: 'Exported to', value: 'UAE, Qatar, United Kingdom, Europe, Australia, USA, Sri Lanka, Africa' },
    ],
  },
  ticker: ['Onions · Nashik', 'Green chilli · Guntur', 'Red chilli · Guntur & Khammam', 'Rice · Telangana & Andhra Pradesh', 'Turmeric · Nizamabad', 'Tender coconut · Andhra Pradesh, Kerala & Tamil Nadu', 'Bananas · Andhra Pradesh & Kerala', 'UAE', 'Qatar', 'United Kingdom', 'Europe', 'Australia', 'USA', 'Sri Lanka', 'Africa'],
  about: {
    label: 'About',
    title: 'An India-based export company working directly with growers and millers.',
    image: PHOTOS.port,
    lead: 'Avenqro Global exports {{onions from Nashik}}, {{green chillies from Guntur}}, {{red chillies from Guntur and Khammam}}, {{rice from Telangana and Andhra Pradesh}}, {{turmeric from Nizamabad, Maharashtra and Karnataka}}, and {{tender coconuts and bananas from Andhra Pradesh, Kerala and Tamil Nadu}}. Our buyers are importers and wholesalers in {{the UAE, Qatar, UK, Europe, Australia, USA, Sri Lanka and Africa}}.',
    body: 'We keep the process simple: agree the specification, inspect and pack the goods, prepare the documents and ship on schedule. Buyers deal with {{one team}} from {{the first enquiry to delivery}}.',
    rows: [
      { label: 'Products', value: 'Onions, chillies, rice, turmeric, tender coconut, bananas' },
      { label: 'Sourcing', value: 'Direct from growers and millers' },
      { label: 'Markets', value: 'UAE, Qatar, UK, Europe, Australia, USA, Sri Lanka, Africa' },
    ],
    link: 'View our products →',
  },
  services: {
    label: 'What we do',
    title: 'Everything an importer needs, handled by one team.',
    bg: PHOTOS.port,
    items: [
      { title: 'Export', text: 'We export onions, chillies, rice, turmeric, tender coconuts and bananas to importers in the UAE, Qatar, UK, Europe, Australia, USA, Sri Lanka and Africa.' },
      { title: 'Sourcing', text: 'We buy directly from growers and millers across Telangana, Andhra Pradesh, Maharashtra, Karnataka, Kerala and Tamil Nadu.' },
      { title: 'Quality and packing', text: "Every lot is graded, inspected and packed to the buyer's specification before it ships." },
      { title: 'Documents and shipping', text: 'We prepare the export paperwork and arrange sea or air freight to your destination port.' },
    ],
  },
  products: { label: 'Our range', title: '[[Our products]], sourced fresh from their home regions.', cta: 'Request a quote' },
  why: {
    label: 'Why Avenqro',
    title: 'What importers can [[expect from us]].',
    items: [
      { title: 'Quality you can inspect', text: 'Every lot is graded and checked before it is packed, so what you order is what arrives.' },
      { title: 'Shipments to schedule', text: 'We plan freight and paperwork around your dates and keep you updated until the goods reach port.' },
      { title: 'Direct from the source', text: 'We buy from growers and millers across Telangana, Andhra Pradesh, Maharashtra, Karnataka, Kerala and Tamil Nadu, with no long chain in between.' },
      { title: 'Fair, clear pricing', text: 'You get a written quotation with trade terms and freight options before anything is committed.' },
      { title: 'Responsive communication', text: 'Questions get answered quickly, and you hear from us at each stage of the order.' },
      { title: 'One point of contact', text: 'A single team handles your enquiry, quotation, packing and documents from start to finish.' },
    ],
  },
  markets: { label: 'Export markets', title: 'Shipping from India to [[buyers worldwide]].' },
  process: {
    label: 'How we work',
    title: 'From [[enquiry to delivery]].',
    steps: [
      { title: 'Enquiry', text: 'Send us the product, quantity, packing and destination port.' },
      { title: 'Quotation', text: 'We reply with pricing, trade terms and a shipping schedule.' },
      { title: 'Inspection and packing', text: 'Goods are graded, checked and packed to your specification.' },
      { title: 'Shipping and delivery', text: 'We arrange freight and export paperwork, and keep you updated until arrival.' },
    ],
    docsTitle: 'Export documents we prepare',
    docsText: 'Everything your customs and port need, ready before the goods ship.',
    docs: ['Commercial invoice', 'Packing list', 'Bill of lading or airway bill', 'Certificate of origin', 'Phytosanitary certificate', 'Quality and inspection report'],
  },
  gallery: { label: 'Gallery', title: 'From the [[field to the port]].', hint: 'Tap any photo or video to view it full screen.' },
  team: { label: 'Team', title: 'The people behind [[Avenqro]].' },
  testimonials: { label: 'Client feedback', title: 'What our buyers say.', items: [] },
  certs: { label: 'Membership and certification', title: 'Registered and certified.', items: [] },
  cta: {
    eyebrow: 'Free quotation',
    title: 'Looking for a reliable supplier [[from India?]]',
    text: 'Tell us what you need and we will send a free quotation.',
    button: 'Request a free quote',
    link: 'View products',
  },
  contact: {
    label: 'Contact',
    title: 'Request [[a quote]].',
    heading: "Let's talk about your order",
    text: 'Tell us the product, quantity and destination country. We will reply with pricing and timelines.',
  },
  footer: {
    about: 'Exporters of fresh produce and spices from India to the UAE, Qatar, UK, Europe, Australia, USA, Sri Lanka and Africa.',
    creditText: 'Designed & developed by',
    creditHandle: 'kittus.dev',
  },
}
