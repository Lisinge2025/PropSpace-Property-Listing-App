import { useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { propertiesApi } from '../api/properties.js';
import useFetch from '../hooks/useFetch.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { Spinner, ErrorState } from '../components/feedback/StateViews.jsx';
import Button from '../components/ui/Button.jsx';
import { formatPrice, FALLBACK_IMAGE } from '../utils/format.js';

export default function PropertyDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const fetcher = useCallback(() => propertiesApi.get(id), [id]);
  const { data, loading, error, refetch } = useFetch(fetcher, [id]);

  if (loading) return <Spinner label="Loading property..." />;
  if (error) return <div className="max-w-container-max mx-auto px-gutter py-xl"><ErrorState message={error} onRetry={refetch} /></div>;

  const property = data.property;
  const images = property.images?.length ? property.images : [FALLBACK_IMAGE];
  const owner = property.owner;
  const isOwner = user && owner && (owner._id === user._id);

  const handleInquiry = (e) => {
    e.preventDefault();
    notify('Inquiry sent! The agent will reach out shortly.');
    e.target.reset();
  };

  return (
    <div className="max-w-container-max mx-auto px-gutter py-md">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-xs text-caption text-on-surface-variant mb-md flex-wrap">
        <Link className="hover:text-secondary" to="/">Home</Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <Link className="hover:text-secondary" to="/">Properties</Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-primary font-semibold">{property.title}</span>
      </nav>

      {/* Gallery */}
      <section className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-sm h-auto md:h-[500px] mb-xl overflow-hidden rounded-xl shadow-lg">
        <div className="md:col-span-2 md:row-span-2 relative overflow-hidden h-64 md:h-auto">
          <img src={images[0]} alt={property.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none" />
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="hidden md:block relative overflow-hidden">
            <img
              src={images[i % images.length]}
              alt={`${property.title} ${i}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
        {/* Details */}
        <div className="lg:col-span-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md mb-lg">
            <div>
              <div className="flex gap-sm mb-xs">
                <span className="bg-secondary-container text-on-secondary-container px-sm py-xs rounded font-body text-caption uppercase tracking-wider">
                  {property.listingType === 'Rent' ? 'For Rent' : 'For Sale'}
                </span>
                <span className="bg-surface-container-high text-primary px-sm py-xs rounded font-body text-caption uppercase tracking-wider">
                  {property.propertyType}
                </span>
                <span className="bg-surface-container-high text-primary px-sm py-xs rounded font-body text-caption uppercase tracking-wider">
                  {property.status}
                </span>
              </div>
              <h1 className="font-heading text-headline-lg text-primary mb-xs">{property.title}</h1>
              <p className="text-on-surface-variant flex items-center gap-xs">
                <span className="material-symbols-outlined text-secondary">location_on</span>
                {property.city}, {property.country}
              </p>
            </div>
            <div className="text-right">
              <div className="text-display-lg font-heading text-primary leading-tight">
                {formatPrice(property.price, property.listingType)}
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-md py-lg border-y border-outline-variant mb-xl">
            <Stat icon="bed" label="Bedrooms" value={`${property.bedrooms} Beds`} />
            <Stat icon="bathtub" label="Bathrooms" value={`${property.bathrooms} Baths`} />
            <Stat icon="square_foot" label="Area" value={`${property.area} sqft`} />
            <Stat icon="apartment" label="Type" value={property.propertyType} />
          </div>

          {/* Description */}
          <section className="mb-xl">
            <h2 className="font-heading text-headline-md text-primary mb-md">Description</h2>
            <p className="font-body text-body-md text-on-surface-variant whitespace-pre-line leading-relaxed">
              {property.description}
            </p>
          </section>

          {isOwner && (
            <div className="flex gap-md mb-xl">
              <Button variant="dark" icon="edit" onClick={() => navigate(`/dashboard/edit/${property._id}`)}>
                Edit Listing
              </Button>
            </div>
          )}
        </div>

        {/* Lead capture sidebar */}
        <div className="lg:col-span-4">
          <aside className="sticky top-24">
            <div className="bg-white p-lg rounded-2xl shadow-card-hover border border-outline-variant">
              <div className="flex items-center gap-md pb-lg border-b border-outline-variant mb-lg">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-secondary bg-primary-container flex items-center justify-center text-on-primary">
                  {owner?.avatarUrl ? (
                    <img src={owner.avatarUrl} alt={owner.username} className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined">person</span>
                  )}
                </div>
                <div>
                  <h3 className="font-heading text-headline-md text-primary leading-tight">
                    {owner?.username || 'PropSpace Agent'}
                  </h3>
                  <p className="text-on-tertiary-container text-caption font-semibold uppercase tracking-wide">
                    Listing Agent
                  </p>
                </div>
              </div>

              <form className="space-y-md" onSubmit={handleInquiry}>
                <h4 className="font-bold text-primary">Inquire About This Property</h4>
                <input required className="w-full p-md border-[1.5px] border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all" placeholder="Full Name" />
                <input required type="email" className="w-full p-md border-[1.5px] border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all" placeholder="Email Address" />
                <textarea
                  rows="3"
                  className="w-full p-md border-[1.5px] border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all"
                  defaultValue={`I am interested in scheduling a viewing for ${property.title}.`}
                />
                <Button type="submit" icon="send" className="w-full">Send Inquiry</Button>
              </form>
            </div>

            <div className="mt-lg p-md bg-primary-container text-on-primary-container rounded-xl flex items-center gap-md">
              <span className="material-symbols-outlined text-secondary-fixed text-[32px]">verified_user</span>
              <div>
                <p className="font-bold text-on-primary">PropSpace Verified</p>
                <p className="text-caption opacity-80">This property and agent have been verified for accuracy.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="flex flex-col">
      <span className="text-caption text-on-surface-variant uppercase font-semibold">{label}</span>
      <div className="flex items-center gap-xs text-primary font-bold">
        <span className="material-symbols-outlined">{icon}</span>
        <span className="text-body-lg font-body">{value}</span>
      </div>
    </div>
  );
}
