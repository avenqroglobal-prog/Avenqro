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
  full: 'Avenqro Global Exports & Imports',
  instagram: 'Avenqro_Exim',
  instagramUrl: 'https://instagram.com/Avenqro_Exim',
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

export const KEY_FACTS = [
  { label: 'Products', value: 'Onions, chillies, rice, turmeric, tender coconut, bananas' },
  { label: 'Sourced from', value: 'Maharashtra, Andhra Pradesh, Telangana, Tamil Nadu, Karnataka, Kerala' },
  { label: 'Exported to', value: 'UAE, Qatar, United Kingdom, Europe, Australia, USA, Sri Lanka, Africa' },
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

export const STEPS = [
  { n: '01', title: 'Enquiry', text: 'Send us the product, quantity, packing and destination port.' },
  { n: '02', title: 'Quotation', text: 'We reply with pricing, trade terms and a shipping schedule.' },
  { n: '03', title: 'Inspection and packing', text: 'Goods are graded, checked and packed to your specification.' },
  { n: '04', title: 'Shipping and delivery', text: 'We arrange freight and export paperwork, and keep you updated until arrival.' },
]

export const DOCUMENTS = [
  'Commercial invoice',
  'Packing list',
  'Bill of lading or airway bill',
  'Certificate of origin',
  'Phytosanitary certificate',
  'Quality and inspection report',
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
