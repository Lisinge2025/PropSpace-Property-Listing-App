import { useState } from 'react';

const PRICE_RANGES = [
  { label: 'Any Price', min: '', max: '' },
  { label: 'Up to 100,000 FCFA', min: '', max: '100000' },
  { label: '100,000 - 500,000 FCFA', min: '100000', max: '500000' },
  { label: '500,000 - 5M FCFA', min: '500000', max: '5000000' },
  { label: '5M+ FCFA', min: '5000000', max: '' },
];

const TYPES = ['', 'Apartment', 'House', 'Studio'];

/**
 * Floating hero search bar. Lifts the chosen filters up to the parent feed.
 */
export default function SearchBar({ initial = {}, onSearch }) {
  const [city, setCity] = useState(initial.city || '');
  const [rangeIdx, setRangeIdx] = useState(0);
  const [propertyType, setPropertyType] = useState(initial.propertyType || '');

  const submit = (e) => {
    e.preventDefault();
    const range = PRICE_RANGES[rangeIdx];
    onSearch({
      city: city.trim(),
      minPrice: range.min,
      maxPrice: range.max,
      propertyType,
    });
  };

  return (
    <form
      onSubmit={submit}
      className="bg-surface-container-lowest p-xs rounded-xl md:rounded-full shadow-card-hover flex flex-col md:flex-row gap-xs items-center"
    >
      <div className="w-full md:w-1/3 flex items-center px-md py-sm border-b md:border-b-0 md:border-r border-outline-variant">
        <span className="material-symbols-outlined text-secondary mr-sm">location_on</span>
        <input
          className="bg-transparent border-none focus:ring-0 w-full text-body-md font-body font-medium text-primary placeholder-on-tertiary-container outline-none"
          placeholder="City or Neighborhood"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
      <div className="w-full md:w-1/4 flex items-center px-md py-sm border-b md:border-b-0 md:border-r border-outline-variant">
        <span className="material-symbols-outlined text-secondary mr-sm">payments</span>
        <select
          className="bg-transparent border-none focus:ring-0 w-full text-body-md font-body font-medium text-primary outline-none appearance-none cursor-pointer"
          value={rangeIdx}
          onChange={(e) => setRangeIdx(Number(e.target.value))}
        >
          {PRICE_RANGES.map((r, i) => (
            <option key={r.label} value={i}>{r.label}</option>
          ))}
        </select>
      </div>
      <div className="w-full md:w-1/4 flex items-center px-md py-sm">
        <span className="material-symbols-outlined text-secondary mr-sm">home_work</span>
        <select
          className="bg-transparent border-none focus:ring-0 w-full text-body-md font-body font-medium text-primary outline-none appearance-none cursor-pointer"
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
        >
          {TYPES.map((t) => (
            <option key={t || 'any'} value={t}>{t || 'Property Type'}</option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="w-full md:w-auto bg-primary text-on-primary px-xl py-md md:py-sm rounded-lg md:rounded-full font-body text-label-md flex items-center justify-center gap-sm hover:bg-primary/90 transition-all m-1"
      >
        <span className="material-symbols-outlined">search</span>
        Search
      </button>
    </form>
  );
}
