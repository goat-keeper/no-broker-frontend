import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { createEnquiry } from '../api/enquiries';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { queryKeys } from '../queryKeys';

export default function EnquiryModal({ property, onClose }) {
  const { user } = useAuth();
  const { showToast } = useApp();
  const queryClient = useQueryClient();
  const [name, setName] = useState(user?.fullname ?? '');
  const [phone, setPhone] = useState(user?.phoneNumber ?? '');
  const [message, setMessage] = useState("I'm interested in this property. Is it still available?");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!sent) return undefined;

    const timeoutId = window.setTimeout(onClose, 2000);
    return () => window.clearTimeout(timeoutId);
  }, [sent, onClose]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await createEnquiry({
        propertyId: property.id,
        name,
        phone,
        message,
      });
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['enquiries', user?.id],
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.property(property.id),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.similarProperties(property.id),
        }),
        queryClient.invalidateQueries({ queryKey: ['properties'] }),
        queryClient.invalidateQueries({ queryKey: ['managedProperties'] }),
      ]);
      setSent(true);
      showToast('Enquiry sent successfully!');
    } catch (submitError) {
      const responseMessage = submitError.response?.data?.message;
      setError(
        Array.isArray(responseMessage)
          ? responseMessage.join(', ')
          : responseMessage || 'Could not send your enquiry. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        aria-label="Close enquiry form"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        className="relative z-10 w-full max-w-md rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E5E5E5] p-6">
          <h2 id="enquiry-modal-title" className="text-lg font-semibold text-[#222222]">
            Contact the owner
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#717171] hover:bg-[#F7F7F5]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {sent ? (
          <div className="p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#3A8F5C]/10">
              <svg viewBox="0 0 24 24" fill="none" stroke="#3A8F5C" strokeWidth="2" className="h-7 w-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="mb-1 text-lg font-semibold text-[#222222]">Enquiry sent!</h3>
            <p className="text-sm text-[#717171]">The owner will get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div>
              <label htmlFor="enquiry-name" className="mb-1.5 block text-sm font-medium text-[#222222]">
                Name
              </label>
              <input
                id="enquiry-name"
                required
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#222222] placeholder-[#717171] transition-all focus:border-[#E85D4A] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/30"
              />
            </div>
            <div>
              <label htmlFor="enquiry-phone" className="mb-1.5 block text-sm font-medium text-[#222222]">
                Phone
              </label>
              <input
                id="enquiry-phone"
                required
                value={phone}
                onChange={event => setPhone(event.target.value)}
                placeholder="+91 98765 43210"
                type="tel"
                className="w-full rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#222222] placeholder-[#717171] transition-all focus:border-[#E85D4A] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/30"
              />
            </div>
            <div>
              <label htmlFor="enquiry-message" className="mb-1.5 block text-sm font-medium text-[#222222]">
                Message
              </label>
              <textarea
                id="enquiry-message"
                required
                value={message}
                onChange={event => setMessage(event.target.value)}
                rows={3}
                className="w-full resize-none rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#222222] placeholder-[#717171] transition-all focus:border-[#E85D4A] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/30"
              />
            </div>
            {error && <p role="alert" className="rounded-xl bg-[#E85D4A]/5 px-3 py-2 text-sm text-[#E85D4A]">{error}</p>}
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-[#E85D4A] py-3.5 font-semibold text-white transition-colors hover:bg-[#cf4a38] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? 'Sending...' : 'Send Enquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}