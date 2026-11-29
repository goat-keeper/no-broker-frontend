import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../data/properties';

export default function Enquiries() {
  const { enquiries } = useApp();
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <span className="text-sm text-[#717171]">Loading enquiries...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-[#717171]">Please log in to view your enquiries.</p>
        <Link
          to="/login"
          state={{ from: '/enquiries' }}
          className="rounded-xl bg-[#E85D4A] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#cf4a38]"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#222222]">Enquiries</h1>
          <p className="mt-1 text-sm text-[#717171]">
            {enquiries.length} {enquiries.length === 1 ? 'enquiry' : 'enquiries'} in your demo workspace
          </p>
        </div>

        {enquiries.length === 0 ? (
          <EmptyState
            title="No enquiries yet"
            description="Enquiries about your properties will appear here."
            actionLabel="Explore properties"
            actionTo="/properties"
          />
        ) : (
          <div className="space-y-4">
            {enquiries.map(enquiry => (
              <article key={enquiry.id} className="rounded-2xl border border-[#E5E5E5] bg-white p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link to={`/properties/${enquiry.propertyId}`} className="flex min-w-0 gap-4">
                    <img
                      src={enquiry.propertyImage}
                      alt=""
                      className="h-20 w-24 shrink-0 rounded-xl object-cover sm:h-24 sm:w-32"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#222222]">{enquiry.propertyTitle}</p>
                      <p className="mt-1 text-xs text-[#717171]">{enquiry.propertyLocality}, {enquiry.propertyCity}</p>
                      <p className="mt-2 text-sm font-bold text-[#222222]">
                        {formatPrice(enquiry.propertyPrice, enquiry.propertyType)}
                      </p>
                    </div>
                  </Link>
                  <div className="min-w-0 flex-1 sm:border-l sm:border-[#E5E5E5] sm:pl-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#222222]">{enquiry.senderName}</p>
                        <a href={`tel:${enquiry.senderPhone}`} className="text-xs text-[#717171] hover:text-[#E85D4A]">
                          {enquiry.senderPhone}
                        </a>
                      </div>
                      <time dateTime={enquiry.date} className="shrink-0 text-xs text-[#717171]">
                        {new Date(enquiry.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </time>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#717171]">{enquiry.message}</p>
                    <span className="mt-3 inline-block rounded-full bg-[#3A8F5C]/10 px-2.5 py-1 text-xs font-medium capitalize text-[#3A8F5C]">
                      {enquiry.status}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
