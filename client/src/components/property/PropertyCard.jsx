import { Link } from 'react-router-dom';
import { formatPrice, primaryImage } from '../../utils/format.js';

/**
 * Reusable listing card used across the public feed and search results.
 */
export default function PropertyCard({ property }) {
  const isRent = property.listingType === 'Rent';

  return (
    <Link
      to={`/properties/${property._id}`}
      className="group block bg-surface-container-lowest rounded-xl shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden rounded-t-xl">
        <img
          src={primaryImage(property)}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-md left-md bg-secondary/90 text-on-secondary px-md py-xs rounded-full font-body text-label-md shadow-sm">
          {property.propertyType}
        </div>
      </div>
      <div className="p-lg">
        <div className="flex justify-between items-start mb-sm">
          <h3 className="font-heading text-headline-md text-primary">
            {formatPrice(property.price, property.listingType)}
          </h3>
          <div
            className={`flex items-center gap-xs px-sm py-xs rounded-lg ${
              isRent ? 'bg-secondary/10' : 'bg-primary/10'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isRent ? 'bg-secondary' : 'bg-primary'}`} />
            <span className={`font-body text-label-md ${isRent ? 'text-secondary' : 'text-primary'}`}>
              {isRent ? 'Rent' : 'For Sale'}
            </span>
          </div>
        </div>
        <p className="font-body text-body-md text-on-surface-variant mb-md truncate">
          {property.title}, {property.city}
        </p>
        <div className="flex justify-between items-center border-t border-outline-variant pt-md">
          <Metric icon="bed" label={`${property.bedrooms} Beds`} />
          <Metric icon="bathtub" label={`${property.bathrooms} Baths`} />
          <Metric icon="square_foot" label={`${property.area} sqft`} />
        </div>
      </div>
    </Link>
  );
}

function Metric({ icon, label }) {
  return (
    <div className="flex items-center gap-xs text-on-surface-variant">
      <span className="material-symbols-outlined text-secondary text-sm">{icon}</span>
      <span className="font-body text-label-md">{label}</span>
    </div>
  );
}
