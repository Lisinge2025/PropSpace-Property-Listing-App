// Currency formatting for listing prices (Central African CFA franc).
// Rentals show a "/mo" suffix.
export function formatPrice(value, listingType) {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
  return listingType === 'Rent' ? `${formatted} FCFA/mo` : `${formatted} FCFA`;
}

export const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80';

export function primaryImage(property) {
  return property?.images?.[0] || FALLBACK_IMAGE;
}
