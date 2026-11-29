import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProperty, getSimilarProperties } from '../api/properties';
import EnquiryModal from '../components/EnquiryModal';
import PropertyCard from '../components/PropertyCard';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { formatPriceFull } from '../data/property-display';
import { queryKeys } from '../queryKeys';

export default function PropertyDetail() {
  const { propertyId } = useParams();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const propertyQuery = useQuery({
    queryKey: queryKeys.property(propertyId),
    queryFn: () => getProperty(propertyId),
    enabled: Boolean(propertyId),
    retry: false,
  });
  const similarQuery = useQuery({
    queryKey: queryKeys.similarProperties(propertyId),
    queryFn: () => getSimilarProperties(propertyId),
    enabled: Boolean(propertyQuery.data?.id),
  });
  const {
    favorites,
    toggleFavorite,
    favoritePendingIds,
    favoritesLoading,
  } = useApp();
  const [activeImage, setActiveImage] = useState(0);
  const [showAllDesc, setShowAllDesc] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const property = propertyQuery.data;
  const propertyNotFound = propertyQuery.error?.response?.status === 404;

  if (propertyQuery.isPending) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center" role="status">
        <span className="text-sm text-[#717171]">Loading property...</span>
      </div>
    );
  }

  if (propertyQuery.isError || !property) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-4 text-6xl" aria-hidden="true">⌂</div>
        <h1 className="mb-2 text-2xl font-bold text-[#222222]">
          {propertyNotFound ? 'This property is no longer available.' : 'Could not load this property.'}
        </h1>
        <p className="mb-6 text-[#717171]">
          {propertyNotFound
            ? 'It may have been rented, sold, or removed.'
            : 'Please try again in a moment.'}
        </p>
        <Link to="/properties" className="rounded-xl bg-[#E85D4A] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#cf4a38]">
          Explore properties
        </Link>
      </div>
    );
  }

  const images = property.images?.length ? property.images : [property.coverImage];
  const activeImageIndex = activeImage % images.length;
  const fav = favorites.includes(property.id);
  const favoritePending = favoritePendingIds.includes(property.id);
  const similar = similarQuery.data ?? [];
  const visibleImages = showAllPhotos ? images : images.slice(0, 4);

  function toggleSaved() {
    if (loading) return;
    if (!user) {
      navigate('/login', { state: { from: `/properties/${property.id}` } });
      return;
    }

    toggleFavorite(property.id);
  }

  function openEnquiry() {
    if (loading) return;
    if (!user) {
      navigate('/login', { state: { from: `/properties/${property.id}` } });
      return;
    }
    setEnquiryOpen(true);
  }

  return (
    <div className="min-h-screen bg-white pb-28 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 pb-3 pt-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-[#717171]">
          <Link to="/" className="hover:text-[#222222]">Home</Link>
          <span>/</span>
          <Link to={`/properties?type=${property.listingType === 'sale' ? 'buy' : 'rent'}`} className="capitalize hover:text-[#222222]">{property.listingType}</Link>
          <span>/</span>
          <Link to={`/properties?city=${encodeURIComponent(property.city)}`} className="hover:text-[#222222]">{property.city}</Link>
          <span>/</span>
          <span className="max-w-[200px] truncate text-[#222222]">{property.title}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            <section aria-label="Property photos" className="mb-6">
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#F7F7F5]">
                <img
                  src={images[activeImageIndex] || property.coverImage}
                  alt={`${property.title}, photo ${activeImageIndex + 1}`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={toggleSaved}
                  disabled={loading || favoritesLoading || favoritePending}
                  aria-pressed={fav}
                  aria-label={fav ? 'Remove from saved properties' : 'Save property'}
                  className="absolute right-4 top-4 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-medium shadow-md transition-all hover:shadow-lg disabled:opacity-60"
                >
                  <HeartIcon active={fav} />
                  <span>{fav ? 'Saved' : 'Save'}</span>
                </button>
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => setActiveImage((activeImageIndex - 1 + images.length) % images.length)}
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md"
                    >
                      <ArrowIcon direction="left" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => setActiveImage((activeImageIndex + 1) % images.length)}
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md"
                    >
                      <ArrowIcon direction="right" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                      {images.map((image, index) => (
                        <button
                          key={`${image}-${index}`}
                          type="button"
                          aria-label={`Show photo ${index + 1}`}
                          aria-current={index === activeImageIndex}
                          onClick={() => setActiveImage(index)}
                          className={`h-1.5 rounded-full transition-all ${index === activeImageIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {visibleImages.map((image, index) => (
                    <button
                      key={`${image}-thumbnail-${index}`}
                      type="button"
                      aria-label={`View photo ${index + 1}`}
                      onClick={() => setActiveImage(index)}
                      className={`aspect-[4/3] overflow-hidden rounded-xl border-2 bg-[#F7F7F5] ${index === activeImageIndex ? 'border-[#E85D4A]' : 'border-transparent hover:border-[#E5E5E5]'}`}
                    >
                      <img src={image} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                  {!showAllPhotos && images.length > 4 && (
                    <button
                      type="button"
                      onClick={() => setShowAllPhotos(true)}
                      className="rounded-xl bg-[#F7F7F5] text-sm font-semibold text-[#222222] hover:bg-[#E5E5E5]"
                    >
                      +{images.length - 4} photos
                    </button>
                  )}
                </div>
              )}
            </section>

            <div className="mb-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <span className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${property.listingType === 'rent' ? 'bg-[#E85D4A]/10 text-[#E85D4A]' : 'bg-[#222222]/10 text-[#222222]'}`}>
                    {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
                  </span>
                  <h1 className="text-2xl font-bold leading-tight text-[#222222] sm:text-3xl">{property.title}</h1>
                  <p className="mt-2 flex items-center gap-1.5 text-[#717171]">
                    <LocationIcon />
                    {property.address}
                  </p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <p className="text-2xl font-bold text-[#222222]">{formatPriceFull(property.price, property.listingType)}</p>
                  {property.securityDeposit > 0 && (
                    <p className="mt-1 text-sm text-[#717171]">Deposit: ₹{property.securityDeposit.toLocaleString('en-IN')}</p>
                  )}
                  {property.availableFrom && (
                    <p className="mt-1 text-xs font-medium text-[#3A8F5C]">
                      Available from {new Date(property.availableFrom).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  )}
                  {property.possessionStatus && (
                    <p className="mt-1 text-xs font-medium text-[#3A8F5C]">{property.possessionStatus}</p>
                  )}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4 border-y border-[#F7F7F5] py-4 sm:grid-cols-5">
                {[
                  { label: 'Bedrooms', value: `${property.bedrooms} BHK` },
                  { label: 'Bathrooms', value: property.bathrooms },
                  { label: 'Area', value: `${Number(property.area || 0).toLocaleString()} sq.ft` },
                  { label: 'Furnishing', value: property.furnishing?.split(' ')[0] || '—' },
                  { label: 'Type', value: property.propertyType || '—' },
                ].map(item => (
                  <div key={item.label} className="text-center">
                    <p className="text-sm font-semibold text-[#222222]">{item.value}</p>
                    <p className="mt-0.5 text-xs text-[#717171]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <section className="mb-8">
              <h2 className="mb-3 text-lg font-bold text-[#222222]">About this property</h2>
              <p className={`text-sm leading-relaxed text-[#717171] ${showAllDesc ? '' : 'line-clamp-3'}`}>
                {property.description || 'Contact the owner for more information about this property.'}
              </p>
              {(property.description?.length || 0) > 200 && (
                <button
                  type="button"
                  onClick={() => setShowAllDesc(value => !value)}
                  className="mt-2 text-sm font-semibold text-[#E85D4A] hover:underline"
                >
                  {showAllDesc ? 'Show less' : 'Read more'}
                </button>
              )}
            </section>

            {property.amenities?.length > 0 && (
              <section className="mb-8">
                <h2 className="mb-4 text-lg font-bold text-[#222222]">Amenities</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {property.amenities.map(amenity => (
                    <div key={amenity} className="flex items-center gap-3 rounded-xl bg-[#F7F7F5] p-3">
                      <span className="text-[#E85D4A]"><AmenityIcon amenity={amenity} /></span>
                      <span className="text-sm font-medium text-[#222222]">{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="mb-8">
              <h2 className="mb-4 text-lg font-bold text-[#222222]">Location</h2>
              <div className="overflow-hidden rounded-2xl bg-[#F7F7F5]">
                <div className="border-b border-[#E5E5E5] p-4">
                  <p className="text-sm font-medium text-[#222222]">{property.address}</p>
                  <p className="mt-0.5 text-sm text-[#717171]">{property.locality}, {property.city} — {property.pincode}</p>
                </div>
                <div className="flex h-48 items-center justify-center bg-[#E5E5E5] text-center text-[#717171]">
                  <div>
                    <LocationIcon large />
                    <p className="mt-2 text-sm">{property.locality}, {property.city}</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="min-w-0">
            <div className="sticky top-32 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-lg">
              <div className="border-b border-[#E5E5E5] p-5">
                <p className="mb-1 text-2xl font-bold text-[#222222]">{formatPriceFull(property.price, property.listingType)}</p>
                {property.securityDeposit > 0 && (
                  <p className="text-sm text-[#717171]">Deposit: ₹{property.securityDeposit.toLocaleString('en-IN')}</p>
                )}
                {property.possessionStatus && (
                  <span className="mt-2 inline-block rounded-full bg-[#3A8F5C]/10 px-2 py-1 text-xs font-medium text-[#3A8F5C]">
                    {property.possessionStatus}
                  </span>
                )}
              </div>
              {(property.ownerName || property.ownerPhone || property.ownerAvatar) && (
                <div className="border-b border-[#E5E5E5] p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#717171]">Listed by</p>
                  <div className="flex items-center gap-3">
                    {property.ownerAvatar && (
                      <img
                        src={property.ownerAvatar}
                        alt={property.ownerName || 'Property owner'}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      {property.ownerName && <p className="text-sm font-semibold text-[#222222]">{property.ownerName}</p>}
                      <p className="text-xs text-[#717171]">Property owner</p>
                    </div>
                  </div>
                  {property.ownerPhone && (
                    <a
                      href={`tel:${property.ownerPhone.replace(/\s/g, '')}`}
                      className="mt-4 flex min-h-11 items-center rounded-lg text-lg font-semibold text-[#222222] underline decoration-[#E85D4A] underline-offset-4 focus-visible:ring-2 focus-visible:ring-[#E85D4A]"
                    >
                      {property.ownerPhone}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={openEnquiry}
                    disabled={loading}
                    className="mt-3 min-h-11 w-full rounded-xl bg-[#E85D4A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#cf4a38] disabled:opacity-60"
                  >
                    Send Enquiry
                  </button>
                </div>
              )}
              <div className="p-5">
                <button
                  type="button"
                  onClick={toggleSaved}
                  disabled={loading || favoritesLoading || favoritePending}
                  aria-pressed={fav}
                  aria-label={fav ? 'Remove from saved properties' : 'Save property'}
                  className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border-2 py-3 font-semibold transition-all disabled:opacity-60 ${fav ? 'border-[#E85D4A] text-[#E85D4A]' : 'border-[#E5E5E5] text-[#222222] hover:border-[#222222]'}`}
                >
                  <HeartIcon active={fav} />
                  {fav ? 'Saved' : 'Save Property'}
                </button>
                <p className="mt-4 text-center text-xs text-[#717171]">Zero brokerage · Direct owner contact</p>
              </div>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-12 pb-8">
            <h2 className="mb-6 text-2xl font-bold text-[#222222]">You may also like</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map(item => <PropertyCard key={item.id} property={item} />)}
            </div>
          </section>
        )}
      </div>
      {enquiryOpen && (
        <EnquiryModal property={property} onClose={() => setEnquiryOpen(false)} />
      )}
    </div>
  );
}

function HeartIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill={active ? '#E85D4A' : 'none'} stroke={active ? '#E85D4A' : 'currentColor'} strokeWidth="2" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function ArrowIcon({ direction }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#222222" strokeWidth="2" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d={direction === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

function LocationIcon({ large = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={large ? 'mx-auto h-10 w-10 opacity-40' : 'h-4 w-4 shrink-0'}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

function AmenityIcon({ amenity }) {
  const paths = {
    Parking: 'M8 5h5a4 4 0 010 8H8m0-8v14m0-14H5m3 8h5',
    Lift: 'M5 2h14v20H5zM12 7v5m0-5l-2 2m2-2l2 2m-2 8v-5m0 5l-2-2m2 2l2-2',
    Security: 'M12 2l8 4v5c0 5-3.5 9-8 11-4.5-2-8-6-8-11V6l8-4zm-4 10l3 3 5-6',
    'Power Backup': 'M13 2L4 14h7l-1 8 10-13h-7z',
    Balcony: 'M3 12h18M3 18h18M7 12V8m5 4V8m5 4V8M7 8a5 5 0 0110 0',
    'Water Supply': 'M12 2s-7 8-7 13a7 7 0 0014 0c0-5-7-13-7-13z',
    Gym: 'M3 10v4m4-8v12m10-12v12m4-8v4M7 12h10',
    'Swimming Pool': 'M2 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3 3 3 4 3M2 20c3 0 3-3 6-3s3 3 6 3 3-3 6-3 3 3 4 3',
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d={paths[amenity] || 'M12 3v18m9-9H3'} />
    </svg>
  );
}
