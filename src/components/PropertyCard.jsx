import { Link, useNavigate } from 'react-router-dom';
import { formatPrice } from '../data/properties';
import { useAuth } from '../context/AuthContext';

export default function PropertyCard({ property, className = '' }) {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const fav = false; // Dummy - would use useApp() isFavorite(property.id) with real context
  const destination = `/properties/${property.id}`;

  function protectCardNavigation(event) {
    if (loading) {
      event.preventDefault();
      return;
    }

    if (!user) {
      event.preventDefault();
      navigate('/login', { state: { from: destination } });
    }
  }

  function handleFav(e) {
    e.preventDefault();
    e.stopPropagation();
    if (loading) return;
    if (!user) {
      navigate('/login', { state: { from: '/favorites' } });
      return;
    }

    console.log('Toggle favorite for property:', property.id);
    // Dummy implementation - would call toggleFavorite and showToast
  }

  return (
    <Link to={destination} onClick={protectCardNavigation} className={`group block bg-white rounded-2xl overflow-hidden border border-[#E5E5E5] hover:shadow-xl hover:border-transparent transition-all duration-300 ${className}`}>
      {/* Image */}
      <div className="relative img-zoom-container aspect-[4/3] bg-[#F7F7F5]">
        <img
          src={property.coverImage}
          alt={property.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${
            property.listingType === 'rent'
              ? 'bg-[#E85D4A] text-white'
              : 'bg-[#222222] text-white'
          }`}>
            {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
          </span>
        </div>
        {/* Favorite */}
        <button
          onClick={handleFav}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
          aria-label={fav ? 'Remove from saved' : 'Save property'}
        >
          <svg
            viewBox="0 0 24 24"
            fill={fav ? '#E85D4A' : 'none'}
            stroke={fav ? '#E85D4A' : '#717171'}
            strokeWidth="2"
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Details */}
      <div className="p-4">
        <h3 className="text-[15px] font-semibold text-[#222222] leading-snug line-clamp-1 group-hover:text-[#E85D4A] transition-colors">
          {property.title}
        </h3>
        <p className="text-sm text-[#717171] mt-1 flex items-center gap-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          {property.locality}, {property.city}
        </p>

        <div className="flex items-center gap-3 mt-3 text-sm text-[#717171]">
          <span className="flex items-center gap-1">
            <BedIcon /> {property.bedrooms} Beds
          </span>
          <span className="text-[#E5E5E5]">·</span>
          <span className="flex items-center gap-1">
            <BathIcon /> {property.bathrooms} Baths
          </span>
          <span className="text-[#E5E5E5]">·</span>
          <span>{property.area.toLocaleString()} sq.ft</span>
        </div>

        <div className="mt-3 pt-3 border-t border-[#F7F7F5] flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-[#222222]">
              {formatPrice(property.price, property.listingType)}
            </span>
            {property.listingType === 'rent' && (
              <span className="text-xs text-[#717171] ml-1">/ month</span>
            )}
          </div>
          <span className="text-xs text-[#717171] capitalize">{property.furnishing.split(' ')[0]}</span>
        </div>
      </div>
    </Link>
  );
}

function BedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 7a2 2 0 012-2h16a2 2 0 012 2v10H2V7z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 13h20" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 13V9h4v4M14 13V9h4v4" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 15a2 2 0 002 2h16a2 2 0 002-2v-1H2v1zm16-10V4a2 2 0 00-4 0v1H2v4h20V5h-4z" />
    </svg>
  );
}