import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getMyProperty, updateProperty } from '../api/properties';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { queryKeys } from '../queryKeys';

export default function PropertyEdit() {
  const { propertyId } = useParams();
  const { user, loading: authLoading } = useAuth();
  const propertyQuery = useQuery({
    queryKey: queryKeys.ownedProperty(user?.id, propertyId),
    queryFn: () => getMyProperty(propertyId),
    enabled: Boolean(user?.id && propertyId),
    retry: false,
  });

  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <span className="text-sm text-[#717171]">Loading property...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-[#717171]">Please log in to edit this property.</p>
        <Link
          to="/login"
          state={{ from: `/properties/${propertyId}/edit` }}
          className="rounded-xl bg-[#E85D4A] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#cf4a38]"
        >
          Login
        </Link>
      </div>
    );
  }

  if (propertyQuery.isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <span className="text-sm text-[#717171]">Loading property...</span>
      </div>
    );
  }

  if (propertyQuery.isError) {
    const notFound = propertyQuery.error?.response?.status === 404;
    return (
      <div className="min-h-[60vh] bg-[#F7F7F5]">
        <EmptyState
          title={notFound ? 'Property not found' : 'Could not load property'}
          description={notFound
            ? 'This property does not exist or is not owned by your account.'
            : 'Please try again in a moment.'}
          actionLabel="Back to My Properties"
          actionTo="/my-properties"
        />
      </div>
    );
  }

  return <PropertyEditForm key={propertyQuery.data.id} property={propertyQuery.data} />;
}

function PropertyEditForm({ property }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useApp();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState(property.title);
  const [price, setPrice] = useState(String(property.price));
  const [address, setAddress] = useState(property.address);
  const [description, setDescription] = useState(property.description);
  const [error, setError] = useState('');
  const saveMutation = useMutation({
    mutationFn: updates => updateProperty(property.id, updates),
    onSuccess: updatedProperty => {
      queryClient.setQueryData(
        queryKeys.ownedProperty(user?.id, property.id),
        updatedProperty
      );
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: ['properties'] }),
        queryClient.invalidateQueries({
          queryKey: ['managedProperties', user?.id],
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.property(property.id),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.similarProperties(property.id),
        }),
      ]);
    },
  });

  async function handleSubmit(event) {
    event.preventDefault();
    const numericPrice = Number(price);
    if (!title.trim() || !address.trim() || !description.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError('Enter a title, address, description, and a price greater than zero.');
      return;
    }

    setError('');
    try {
      await saveMutation.mutateAsync({
        title: title.trim(),
        price: numericPrice,
        address: address.trim(),
        description: description.trim(),
      });
      showToast('Property updated successfully.');
      navigate('/my-properties');
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5] px-4 py-8">
      <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 sm:p-8">
        <div>
          <h1 className="text-2xl font-bold text-[#222222]">Edit property</h1>
          <p className="mt-1 text-sm text-[#717171]">Changes are saved to your listing.</p>
        </div>

        <label className="block text-sm font-medium text-[#222222]">
          Property title
          <input required maxLength={150} value={title} onChange={event => setTitle(event.target.value)} className={inputClassName} />
        </label>
        <label className="block text-sm font-medium text-[#222222]">
          Price
          <input required min="1" type="number" value={price} onChange={event => setPrice(event.target.value)} className={inputClassName} />
        </label>
        <label className="block text-sm font-medium text-[#222222]">
          Address
          <input required value={address} onChange={event => setAddress(event.target.value)} className={inputClassName} />
        </label>
        <label className="block text-sm font-medium text-[#222222]">
          Description
          <textarea required rows={5} value={description} onChange={event => setDescription(event.target.value)} className={inputClassName} />
        </label>

        {error && <p role="alert" className="text-sm text-[#b83e30]">{error}</p>}

        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={saveMutation.isPending} className="min-h-11 rounded-xl bg-[#E85D4A] px-5 text-sm font-semibold text-white hover:bg-[#cf4a38] disabled:opacity-60">
            {saveMutation.isPending ? 'Saving...' : 'Save changes'}
          </button>
          <button type="button" onClick={() => navigate('/my-properties')} className="min-h-11 rounded-xl border border-[#E5E5E5] px-5 text-sm font-semibold text-[#717171]">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function getErrorMessage(error) {
  const message = error?.response?.data?.message;
  return Array.isArray(message)
    ? message.join(', ')
    : typeof message === 'string'
      ? message
      : 'Unable to update this property. Please try again.';
}

const inputClassName = 'mt-1.5 w-full rounded-xl border border-[#E5E5E5] px-4 py-3 text-sm text-[#222222] outline-none focus:border-[#E85D4A] focus:ring-2 focus:ring-[#E85D4A]/20';
