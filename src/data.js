// All editable business content lives here.
// To add a real photo, put it in /public/images and set the `image` field, e.g. image: '/images/onions.jpg'

// Free-to-use photos (Unsplash License). Replace with the client's own photos any time:
// put files in /public/images and use e.g. '/images/onions.jpg' instead of photo('...').
const photo = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`
export const PHOTOS = {
  hero: photo('1753018302272-282d3ea2c430', 2200),
  onions: photo('1639172486437-28d0e1ce6493'),
  green: photo('1504394448285-7adeab975d7d'),
  red: photo('1752007085497-e835495e2e25'),
  rice: photo('1561504935-4e7d4516a2d1'),
  port: photo('1769144256181-698b8f807066', 2000),
}

export const BRAND = {
  name: 'Avenqro',
  tagline: 'Imports & Exports',
  instagram: 'Avenqro_Exim',
  instagramUrl: 'https://instagram.com/Avenqro_Exim',
}

export const CONTACT = {
  email: '[YOUR EMAIL]', // set a real email so the enquiry form opens a prefilled mail
  phone: '[YOUR PHONE / WHATSAPP]',
  address: '[YOUR OFFICE ADDRESS], India',
}

export const NAV = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#sourcing', label: 'Sourcing' },
  { href: '#process', label: 'Process' },
  { href: '#team', label: 'Leadership' },
  { href: '#contact', label: 'Contact' },
]

export const HERO_IMAGES = [
  { label: 'Nashik onions', image: null, tone: '#D9C8A8' },
  { label: 'Guntur chillies', image: null, tone: '#A8483A', light: true },
  { label: 'Rice', image: null, tone: '#E7DCC0' },
]

export const FACTS = [
  { value: '4', label: 'Core export products' },
  { value: '3', label: 'Indian growing regions' },
  { value: '4', label: 'Destination markets' },
  { value: '100%', label: 'Export documentation support' },
]

export const PRODUCTS = [
  {
    name: 'Onions',
    origin: 'Nashik',
    description: 'Firm, well-cured onions graded by size and packed in mesh bags or cartons for long sea voyages.',
    image: PHOTOS.onions,
    art: 'onion',
    tone: '#EBDDC3',
  },
  {
    name: 'Green chilli',
    origin: 'Guntur',
    description: 'Fresh, bright green chillies picked and packed to hold colour and quality in transit.',
    image: PHOTOS.green,
    art: 'green',
    tone: '#DCE8CF',
  },
  {
    name: 'Red chilli',
    origin: 'Guntur',
    description: 'Dried red chillies with consistent colour and heat, cleaned and packed dry.',
    image: PHOTOS.red,
    art: 'red',
    tone: '#F1D6CE',
  },
  {
    name: 'Rice',
    origin: 'Telangana · Andhra Pradesh',
    description: 'Quality rice milled and sorted to specification, in retail and bulk packing.',
    image: PHOTOS.rice,
    art: 'rice',
    tone: '#F1E8D0',
  },
]

export const DESTINATIONS = ['UAE', 'Qatar', 'UK', 'Europe']

export const ORIGINS = ['Nashik, Maharashtra', 'Guntur, Andhra Pradesh', 'Telangana and Andhra Pradesh']
export const MARKETS = ['United Arab Emirates', 'Qatar', 'United Kingdom', 'Europe']

export const WHY = [
  { icon: 'leaf', title: 'Direct sourcing', text: 'Buying straight from growers and millers keeps prices fair and every lot traceable.' },
  { icon: 'shield', title: 'Quality inspection', text: 'Each lot is inspected for size, condition and consistency before it is packed.' },
  { icon: 'box', title: 'Export-grade packing', text: 'Packaging chosen for the product, the route and the destination market.' },
  { icon: 'file', title: 'Complete documentation', text: 'Invoices, packing lists and export papers prepared correctly the first time.' },
  { icon: 'ship', title: 'Reliable freight', text: 'Planned schedules with trusted shipping partners, by sea or by air.' },
  { icon: 'clock', title: 'Responsive communication', text: 'Clear updates from enquiry to delivery, in your time zone.' },
]

export const STEPS = [
  { n: '01', title: 'Enquiry', text: 'Tell us the product, quantity, packing and destination port.' },
  { n: '02', title: 'Quotation', text: 'Receive clear pricing, Incoterms and a confirmed schedule.' },
  { n: '03', title: 'Inspection and packing', text: 'Goods are graded, checked and packed to your specification.' },
  { n: '04', title: 'Shipping and delivery', text: 'Export paperwork handled, with updates until arrival.' },
]

export const TEAM = {
  lead: { name: 'Saii Seshuu', role: 'Managing Director', initials: 'SS', image: null },
  founders: [
    { name: 'Shiva Ram', role: 'Founder', initials: 'SR', image: null },
    { name: 'Showry', role: 'Founder', initials: 'SH', image: null },
    { name: 'Arslan', role: 'Founder', initials: 'AR', image: null },
  ],
}

export const FORM_PRODUCTS = ['Onions', 'Green chilli', 'Red chilli', 'Rice', 'Multiple products']
export const FORM_SHIPPING = ['Sea freight', 'Air freight', 'Not sure yet']
