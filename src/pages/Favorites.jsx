import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import PropertyCard from '../components/PropertyCard';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Favorites() {
  const { user, loading } = useAuth();
  const {
    favoriteProperties,
    favoritesLoading,
    favoritesError,
  } = useApp();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <span className="text-sm text-[#717171]">Loading saved properties...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-[#717171]">Please log in to view your saved properties.</p>
        <Link
          to="/login"
          state={{ from: '/favorites' }}
          className="rounded-xl bg-[#E85D4A] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#cf4a38]"
        >
          Login
        </Link>
      </div>
    );
  }

  if (favoritesLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status">
        <span className="text-sm text-[#717171]">Loading saved properties...</span>
      </div>
    );
  }

  const saved = favoriteProperties.filter(property => property.status === 'available');

  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#222222]">Saved Properties</h1>
          <p className="mt-1 text-sm text-[#717171]">
            {saved.length} {saved.length === 1 ? 'property' : 'properties'} saved
          </p>
        </div>

        {favoritesError ? (
          <p role="alert" className="rounded-xl bg-white p-5 text-sm text-[#E85D4A]">
            {favoritesError}
          </p>
        ) : saved.length === 0 ? (
          <EmptyState
            title="No saved properties yet"
            description="Save properties you like and come back to them later."
            actionLabel="Explore Properties"
            actionTo="/properties"
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            }
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {saved.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
