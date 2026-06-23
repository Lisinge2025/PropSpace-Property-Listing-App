import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { propertiesApi } from '../api/properties.js';
import useFetch from '../hooks/useFetch.js';
import { useToast } from '../context/ToastContext.jsx';
import { Spinner, EmptyState, ErrorState } from '../components/feedback/StateViews.jsx';
import Button from '../components/ui/Button.jsx';
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx';
import { formatPrice, primaryImage } from '../utils/format.js';

const STATUS_STYLES = {
  Active: 'bg-secondary-container/20 text-secondary',
  Pending: 'bg-tertiary-fixed/30 text-on-tertiary-fixed-variant',
  Sold: 'bg-error-container text-on-error-container',
};

export default function MyListings() {
  const navigate = useNavigate();
  const { notify } = useToast();
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetcher = useCallback(() => propertiesApi.mine(), []);
  const { data, loading, error, refetch } = useFetch(fetcher, []);

  const listings = data?.items || [];
  const totalViews = listings.reduce((sum, p) => sum + (p.views || 0), 0);
  const activeCount = listings.filter((p) => p.status === 'Active').length;

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await propertiesApi.remove(pendingDelete._id);
      notify('Listing deleted.');
      setPendingDelete(null);
      refetch();
    } catch (err) {
      notify(err.message || 'Failed to delete listing', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      {/* Top bar */}
      <header className="flex items-center justify-between px-gutter py-md bg-surface shadow-sm sticky top-0 z-40">
        <div className="flex flex-col">
          <h1 className="font-heading text-headline-md text-primary font-bold">My Listings</h1>
          <p className="text-caption font-body text-on-surface-variant">Manage your property portfolio</p>
        </div>
        <Button icon="add" onClick={() => navigate('/dashboard/new')}>
          <span className="hidden sm:inline">Create New Listing</span>
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto p-gutter pb-24 md:pb-gutter">
        {/* Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl">
          <StatCard icon="visibility" label="Total Views" value={totalViews.toLocaleString()} accent="secondary" />
          <StatCard icon="real_estate_agent" label="Active Listings" value={activeCount} accent="secondary" />
          <StatCard icon="inventory_2" label="Total Properties" value={listings.length} accent="primary" />
        </section>

        {/* Table */}
        <div className="bg-surface rounded-xl shadow-card border border-outline-variant/30 overflow-hidden">
          <div className="px-lg py-md border-b border-outline-variant/30 flex justify-between items-center">
            <h2 className="font-heading text-headline-md text-primary">Portfolio Inventory</h2>
          </div>

          {loading ? (
            <Spinner label="Loading your listings..." />
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : listings.length === 0 ? (
            <EmptyState
              icon="add_home_work"
              title="No listings yet"
              message="You haven't created any property listings. Add your first one to get started."
              action={<Button icon="add" onClick={() => navigate('/dashboard/new')}>Create Listing</Button>}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low">
                    <Th>Property</Th>
                    <Th>Status</Th>
                    <Th>Price</Th>
                    <Th>Views</Th>
                    <Th className="text-right">Actions</Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {listings.map((p) => (
                    <tr key={p._id} className="hover:bg-background transition-colors group">
                      <td className="px-lg py-md">
                        <div className="flex items-center gap-md">
                          <div className="w-16 h-12 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={primaryImage(p)} alt={p.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-body text-body-md font-bold text-primary">{p.title}</span>
                            <span className="text-caption font-body text-on-surface-variant">
                              {p.city}, {p.country}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-lg py-md">
                        <span className={`px-3 py-1 rounded-full text-[12px] font-bold ${STATUS_STYLES[p.status] || ''}`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-lg py-md font-body text-label-md font-bold text-primary">
                        {formatPrice(p.price, p.listingType)}
                      </td>
                      <td className="px-lg py-md font-body text-body-md text-on-surface-variant">{p.views}</td>
                      <td className="px-lg py-md text-right">
                        <div className="flex justify-end gap-sm md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                          <button
                            title="Edit"
                            onClick={() => navigate(`/dashboard/edit/${p._id}`)}
                            className="p-2 hover:bg-secondary-container/20 text-secondary rounded-lg transition-colors"
                          >
                            <span className="material-symbols-outlined">edit</span>
                          </button>
                          <button
                            title="Delete"
                            onClick={() => setPendingDelete(p)}
                            className="p-2 hover:bg-error/10 text-error rounded-lg transition-colors"
                          >
                            <span className="material-symbols-outlined">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete listing?"
        message={`"${pendingDelete?.title}" will be permanently removed from the marketplace.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  );
}

function StatCard({ icon, label, value, accent }) {
  return (
    <div className="bg-surface p-lg rounded-xl shadow-card border border-outline-variant/30 flex flex-col">
      <div className="flex justify-between items-start mb-sm">
        <span className={`p-2 rounded-lg ${accent === 'primary' ? 'bg-primary-container text-on-primary' : 'bg-secondary-container/30 text-secondary'}`}>
          <span className="material-symbols-outlined">{icon}</span>
        </span>
      </div>
      <span className="text-on-surface-variant font-body text-label-md uppercase tracking-wider">{label}</span>
      <span className="font-heading text-headline-lg text-primary">{value}</span>
    </div>
  );
}

function Th({ children, className = '' }) {
  return (
    <th className={`px-lg py-md font-body text-label-md text-on-surface-variant border-b border-outline-variant/20 ${className}`}>
      {children}
    </th>
  );
}
