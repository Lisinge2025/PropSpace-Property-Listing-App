import { useState, useMemo, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { propertiesApi } from '../api/properties.js';
import useFetch from '../hooks/useFetch.js';
import SearchBar from '../components/property/SearchBar.jsx';
import PropertyCard from '../components/property/PropertyCard.jsx';
import { LoadingGrid, EmptyState, ErrorState } from '../components/feedback/StateViews.jsx';

const HERO_BG =
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const listingType = searchParams.get('listingType') || '';

  // Active filters held in state; the search bar updates them.
  const [filters, setFilters] = useState({});

  const query = useMemo(
    () => ({ ...filters, ...(listingType ? { listingType } : {}) }),
    [filters, listingType]
  );

  // Fetch runs on mount and whenever the serialized query changes.
  const fetcher = useCallback(() => propertiesApi.list(query), [query]);
  const { data, loading, error, refetch } = useFetch(fetcher, [JSON.stringify(query)]);

  const properties = data?.items || [];

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[640px] flex items-center justify-center overflow-hidden px-gutter py-xl">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-background/90 z-10" />
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url('${HERO_BG}')` }}
          />
        </div>
        <div className="relative z-20 max-w-4xl w-full text-center">
          <h1 className="font-heading text-display-lg text-primary mb-md tracking-tight">
            Find Your Future <span className="text-secondary">Space</span>.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mb-xl max-w-2xl mx-auto">
            The trusted advisor in real estate. Modern homes, transparent pricing, and expert
            guidance at your fingertips.
          </p>
          <SearchBar initial={filters} onSearch={setFilters} />
        </div>
      </section>

      {/* Feed */}
      <section className="max-w-container-max mx-auto px-gutter py-xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-xl gap-md">
          <div>
            <h2 className="font-heading text-headline-lg text-primary">
              {listingType === 'Sale' ? 'Properties For Sale' : listingType === 'Rent' ? 'Properties For Rent' : 'Featured Listings'}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Handpicked properties just for you.
            </p>
          </div>
          <div className="flex gap-sm">
            <FilterChip active={listingType === 'Rent'} to="/?listingType=Rent" label="For Rent" />
            <FilterChip active={listingType === 'Sale'} to="/?listingType=Sale" label="For Sale" />
            <FilterChip active={!listingType} to="/" label="All" />
          </div>
        </div>

        {loading ? (
          <LoadingGrid count={6} />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : properties.length === 0 ? (
          <EmptyState
            action={
              <button
                onClick={() => {
                  setFilters({});
                  setSearchParams({});
                }}
                className="border-2 border-secondary text-secondary px-lg py-sm rounded-lg font-body text-label-md hover:bg-secondary hover:text-on-secondary transition-all"
              >
                Clear Filters
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {properties.map((p) => (
              <PropertyCard key={p._id} property={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function FilterChip({ active, to, label }) {
  return (
    <Link
      to={to}
      className={`px-lg py-sm rounded-full font-body text-label-md transition-all active:scale-95 ${
        active
          ? 'bg-secondary-container text-on-secondary-container'
          : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
      }`}
    >
      {label}
    </Link>
  );
}
