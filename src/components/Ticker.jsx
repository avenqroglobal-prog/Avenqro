const ITEMS = ['Onions · Nashik', 'Green chilli · Guntur', 'Red chilli · Guntur & Khammam', 'Rice · Telangana & Andhra Pradesh', 'Turmeric · Nizamabad', 'Tender coconut · Andhra Pradesh, Kerala & Tamil Nadu', 'Bananas · Andhra Pradesh & Kerala', 'UAE', 'Qatar', 'United Kingdom', 'Europe', 'Australia', 'USA', 'Sri Lanka', 'Africa']

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((k) => <div className="ticker__set" key={k}>{ITEMS.map((t) => <span key={t + k}>{t}</span>)}</div>)}
      </div>
    </div>
  )
}
