import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { getEnquiries, updateEnquiryStatus } from '../api/enquiries';
import EmptyState from '../components/EmptyState';
import { formatPrice } from '../data/property-display';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { queryKeys } from '../queryKeys';

const PAGE_SIZE = 10;

export default function Enquiries() {
  const { user, loading: authLoading } = useAuth();
  const { showToast } = useApp();
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const direction = searchParams.get('direction') === 'sent' ? 'sent' : 'received';
  const requestedPage = Number(searchParams.get('page') || 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? requestedPage
    : 1;
  const enquiriesQuery = useQuery({
    queryKey: queryKeys.enquiries(user?.id, direction, page),
    queryFn: () => getEnquiries({ direction, page, limit: PAGE_SIZE }),
    enabled: Boolean(user?.id),
    retry: false,
  });
  const enquiries = enquiriesQuery.data?.enquiries ?? [];
  const pagination = enquiriesQuery.data?.pagination;
  const totalPages = pagination?.totalPages ?? 0;
  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => updateEnquiryStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({
      queryKey: ['enquiries', user?.id],
    }),
    onError: error => showToast(getErrorMessage(error), 'error'),
  });

  useEffect(() => {
    if (page > Math.max(totalPages, 1)) {
      const params = new URLSearchParams(searchParams);
      if (totalPages <= 1) params.delete('page');
      else params.set('page', String(totalPages));
      setSearchParams(params, { replace: true });
    }
  }, [page, totalPages, searchParams, setSearchParams]);

  function setPage(nextPage) {
    const params = new URLSearchParams(searchParams);
    if (nextPage <= 1) params.delete('page');
    else params.set('page', String(nextPage));
    setSearchParams(params, { replace: true });
  }

  function setDirection(nextDirection) {
    const params = new URLSearchParams(searchParams);
    params.delete('page');
    if (nextDirection === 'received') params.delete('direction');
    else params.set('direction', nextDirection);
    setSearchParams(params, { replace: true });
  }

  if (authLoading) {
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
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#222222]">Enquiries</h1>
            <p className="mt-1 text-sm text-[#717171]">
              {pagination?.total ?? 0} {pagination?.total === 1 ? 'enquiry' : 'enquiries'}
            </p>
          </div>
          <div className="inline-flex w-fit rounded-xl bg-white p-1">
            {[
              { value: 'received', label: 'Received' },
              { value: 'sent', label: 'Sent' },
            ].map(option => (
              <button
                key={option.value}
                type="button"
                aria-pressed={direction === option.value}
                onClick={() => setDirection(option.value)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                  direction === option.value
                    ? 'bg-[#E85D4A] text-white'
                    : 'text-[#717171]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {enquiriesQuery.isPending ? (
          <p className="py-16 text-center text-sm text-[#717171]" role="status">Loading enquiries...</p>
        ) : enquiriesQuery.isError ? (
          <p className="rounded-xl bg-white p-5 text-sm text-[#b83e30]" role="alert">
            {getErrorMessage(enquiriesQuery.error)}
          </p>
        ) : enquiries.length === 0 ? (
          <EmptyState
            title={direction === 'received' ? 'No enquiries yet' : 'No sent enquiries yet'}
            description={direction === 'received'
              ? 'Enquiries about your properties will appear here.'
              : 'Enquiries you send to property owners will appear here.'}
            actionLabel="Explore properties"
            actionTo="/properties"
          />
        ) : (
          <>
            <div className="space-y-4">
              {enquiries.map(enquiry => (
                <article key={enquiry.id} className="rounded-2xl border border-[#E5E5E5] bg-white p-4 sm:p-5">
                  <div className="flex flex-col gap-4 sm:flex-row">
                    {enquiry.propertyId ? (
                      <Link to={`/properties/${enquiry.propertyId}`} className="flex min-w-0 gap-4 sm:w-1/2">
                        {enquiry.propertyImage && (
                          <img
                            src={enquiry.propertyImage}
                            alt=""
                            className="h-20 w-24 shrink-0 rounded-xl bg-[#F7F7F5] object-cover sm:h-24 sm:w-32"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#222222]">{enquiry.propertyTitle}</p>
                          <p className="mt-1 text-xs text-[#717171]">{enquiry.propertyLocality}, {enquiry.propertyCity}</p>
                          {enquiry.propertyPrice !== null && (
                            <p className="mt-2 text-sm font-bold text-[#222222]">
                              {formatPrice(enquiry.propertyPrice, enquiry.propertyType)}
                            </p>
                          )}
                        </div>
                      </Link>
                    ) : (
                      <div className="min-w-0 sm:w-1/2">
                        <p className="text-sm font-semibold text-[#222222]">{enquiry.propertyTitle}</p>
                        <p className="mt-1 text-xs text-[#717171]">Listing no longer available</p>
                      </div>
                    )}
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
                      {direction === 'received' && enquiry.status !== 'closed' && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {enquiry.status === 'new' && (
                            <button
                              type="button"
                              disabled={statusMutation.isPending}
                              onClick={() => statusMutation.mutate({ id: enquiry.id, status: 'contacted' })}
                              className="min-h-10 rounded-lg border border-[#E5E5E5] px-3 text-xs font-semibold text-[#222222] disabled:opacity-50"
                            >
                              Mark Contacted
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={statusMutation.isPending}
                            onClick={() => statusMutation.mutate({ id: enquiry.id, status: 'closed' })}
                            className="min-h-10 rounded-lg border border-[#E5E5E5] px-3 text-xs font-semibold text-[#717171] disabled:opacity-50"
                          >
                            Close Enquiry
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {totalPages > 1 && (
              <nav className="mt-6 flex items-center justify-center gap-3" aria-label="Enquiry pages">
                <button type="button" onClick={() => setPage(page - 1)} disabled={page === 1} className="rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm text-[#717171] disabled:opacity-40">
                  Previous
                </button>
                <span className="text-sm text-[#717171]">Page {page} of {totalPages}</span>
                <button type="button" onClick={() => setPage(page + 1)} disabled={page === totalPages} className="rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm text-[#717171] disabled:opacity-40">
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function getErrorMessage(error) {
  const message = error?.response?.data?.message;
  return Array.isArray(message)
    ? message.join(', ')
    : typeof message === 'string'
      ? message
      : 'Could not load enquiries. Please try again.';
}
