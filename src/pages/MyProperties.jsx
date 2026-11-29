import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/properties';
import { useApp } from '../context/AppContext';
import EmptyState from '../components/EmptyState';

const STATUS_COLORS = {
  available: 'bg-[#3A8F5C]/10 text-[#3A8F5C]',
  rented: 'bg-[#717171]/10 text-[#717171]',
  sold: 'bg-[#717171]/10 text-[#717171]',
  inactive: 'bg-[#E5E5E5] text-[#717171]',
};

export default function MyProperties() {
  const { managedProperties: properties, updatePropertyStatus } = useApp();
  const [pendingRemoval, setPendingRemoval] = useState(null);

  function updateStatus(id, status) {
    updatePropertyStatus(id, status);
  }

  function deleteProperty(id) {
    updatePropertyStatus(id, 'inactive');
    setPendingRemoval(null);
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#222222]">My Properties</h1>
            <p className="mt-1 text-sm text-[#717171]">
              {properties.length} listing{properties.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link
            to="/post-property"
            className="flex items-center gap-2 rounded-xl bg-[#E85D4A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#cf4a38]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Post Property
          </Link>
        </div>

        <div className="mb-6 rounded-xl border border-[#E5E5E5] bg-white p-4 text-sm text-slate-600">
          Demo owner workspace · Changes are saved only in this browser. Marking a home sold, rented, or removed hides it from search, saved homes, and its public detail page.
        </div>

        {properties.length === 0 ? (
          <EmptyState
            title="No properties listed yet"
            description="Post your first property and start connecting with buyers and renters."
            actionLabel="Post Property"
            actionTo="/post-property"
            icon={(
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            )}
          />
        ) : (
          <div className="space-y-4">
            {properties.map(property => (
              <div key={property.id} className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white transition-shadow hover:shadow-md">
                <div className="flex gap-4 p-4">
                  <Link to={`/properties/${property.id}`} className="shrink-0">
                    <div className="h-20 w-24 overflow-hidden rounded-xl bg-[#F7F7F5] sm:h-24 sm:w-32">
                      <img src={property.coverImage} alt={property.title} className="h-full w-full object-cover" />
                    </div>
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${STATUS_COLORS[property.status] || STATUS_COLORS.inactive}`}>
                            {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                          </span>
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${property.listingType === 'rent' ? 'bg-[#E85D4A]/10 text-[#E85D4A]' : 'bg-[#222222]/10 text-[#222222]'}`}>
                            {property.listingType === 'rent' ? 'Rent' : 'Sale'}
                          </span>
                        </div>
                        <h3 className="mt-1.5 truncate text-sm font-semibold text-[#222222]">{property.title}</h3>
                        <p className="mt-0.5 text-xs text-[#717171]">{property.locality}, {property.city}</p>
                        <p className="mt-1.5 text-sm font-bold text-[#222222]">{formatPrice(property.price, property.listingType)}</p>
                      </div>
                      <p className="shrink-0 text-right text-xs text-[#717171]">
                        {property.enquiryCount} enquiries
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Link
                        to={`/properties/${property.id}`}
                        className="rounded-lg border border-[#E5E5E5] px-3 py-1.5 text-xs font-medium text-[#717171] transition-colors hover:text-[#222222]"
                      >
                        View
                      </Link>
                      <Link
                        to={`/properties/${property.id}/edit`}
                        className="rounded-lg border border-[#E5E5E5] px-3 py-1.5 text-xs font-medium text-[#717171] transition-colors hover:text-[#222222]"
                      >
                        Edit
                      </Link>

                      {property.listingType === 'rent' && property.status === 'available' && (
                        <button
                          onClick={() => updateStatus(property.id, 'rented')}
                          className="min-h-11 rounded-lg border border-[#E5E5E5] px-3 text-sm font-medium text-slate-600 focus-visible:ring-2 focus-visible:ring-[#E85D4A]"
                        >
                          Mark Rented
                        </button>
                      )}
                      {property.status !== 'available' && (
                        <button
                          onClick={() => updateStatus(property.id, 'available')}
                          className="min-h-11 rounded-lg border border-[#3A8F5C]/30 px-3 text-sm font-medium text-[#2d7048] focus-visible:ring-2 focus-visible:ring-[#E85D4A]"
                        >
                          Mark Available
                        </button>
                      )}
                      {property.listingType === 'sale' && property.status === 'available' && (
                        <button
                          onClick={() => updateStatus(property.id, 'sold')}
                          className="min-h-11 rounded-lg border border-[#E5E5E5] px-3 text-sm font-medium text-slate-600 focus-visible:ring-2 focus-visible:ring-[#E85D4A]"
                        >
                          Mark Sold
                        </button>
                      )}
                      {property.status !== 'inactive' && (
                        <button
                          onClick={() => setPendingRemoval(property.id)}
                          className="min-h-11 rounded-lg border border-[#E85D4A]/30 px-3 text-sm font-medium text-[#b83e30] focus-visible:ring-2 focus-visible:ring-[#E85D4A]"
                        >
                          Remove listing
                        </button>
                      )}
                    </div>

                    {pendingRemoval === property.id && (
                      <div className="mt-3 rounded-xl bg-[#F7F7F5] p-4" role="group" aria-label="Confirm listing removal">
                        <p className="text-sm text-slate-600">
                          Remove this listing from browsing? You can restore it with Mark Available.
                        </p>
                        <div className="mt-2 flex flex-wrap gap-3">
                          <button
                            onClick={() => deleteProperty(property.id)}
                            className="min-h-11 rounded-lg bg-[#b83e30] px-4 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-[#E85D4A]"
                          >
                            Confirm removal
                          </button>
                          <button
                            onClick={() => setPendingRemoval(null)}
                            className="min-h-11 rounded-lg px-4 text-sm font-semibold text-slate-700 focus-visible:ring-2 focus-visible:ring-[#E85D4A]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
