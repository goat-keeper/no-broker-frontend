import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import PropertyCard from '../components/PropertyCard';
import { CITIES, PROPERTY_TYPE_IMAGES } from '../data/property-display';
import { useAuth } from '../context/AuthContext';
import { searchProperties } from '../api/properties';
import { queryKeys } from '../queryKeys';

const PROPERTY_TYPES = ['Apartment', 'Independent House', 'Villa', 'Room', 'PG', 'Plot'];

export default function Landing() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const recentPropertiesQuery = useQuery({
    queryKey: queryKeys.properties({ limit: 6, sort: 'recommended' }),
    queryFn: () => searchProperties({ limit: 6, sort: 'recommended' }),
  });
  const [intent, setIntent] = useState('rent');
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budget, setBudget] = useState('');

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams({ type: intent });
    if (city) params.set('city', city);
    if (propertyType) params.set('propertyType', propertyType);
    if (budget) params.set('budget', budget);
    const destination = `/properties?${params.toString()}`;

    navigate(destination);
  }

  function protectNavigation(event, destination) {
    if (authLoading) {
      event.preventDefault();
      return;
    }

    if (!user) {
      event.preventDefault();
      navigate('/login', { state: { from: destination } });
    }
  }

  const recentProperties = recentPropertiesQuery.data?.properties ?? [];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center">
        <div className="absolute inset-0 bg-[#1a1a1a]">
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&h=1000&fit=crop&auto=format"
            alt="Modern home"
            className="w-full h-full object-cover opacity-55"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl">
            <p className="text-[#E85D4A] font-semibold text-sm uppercase tracking-widest mb-4">No Brokerage · No Middlemen</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Find a place<br />to call home.
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-10 max-w-lg">
              Discover homes for rent and properties for sale in the locations you love.
            </p>
          </div>

          {/* Search Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-3xl">
            {/* Intent Toggle */}
            <div className="flex gap-1 bg-[#F7F7F5] rounded-xl p-1 mb-5 w-fit">
              {['rent', 'buy'].map(t => (
                <button
                  key={t}
                  onClick={() => setIntent(t)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${
                    intent === t
                      ? 'bg-[#E85D4A] text-white shadow-sm'
                      : 'text-[#717171] hover:text-[#222222]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <form onSubmit={handleSearch} className="grid sm:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="text-xs font-medium text-[#717171] block mb-1.5">City or Locality</label>
                <div className="relative">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="1.5" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <input
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    placeholder="Mumbai, Bangalore, Pune..."
                    className="w-full pl-9 pr-4 py-3 border border-[#E5E5E5] rounded-xl text-sm text-[#222222] placeholder-[#717171] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/20 focus:border-[#E85D4A] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#717171] block mb-1.5">Property Type</label>
                <select
                  value={propertyType}
                  onChange={e => setPropertyType(e.target.value)}
                  className="w-full px-3 py-3 border border-[#E5E5E5] rounded-xl text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/20 focus:border-[#E85D4A] bg-white transition-all appearance-none"
                >
                  <option value="">Any Type</option>
                  {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-[#717171] block mb-1.5">
                  {intent === 'rent' ? 'Monthly Budget' : 'Price Range'}
                </label>
                <select
                  value={budget}
                  onChange={e => setBudget(e.target.value)}
                  className="w-full px-3 py-3 border border-[#E5E5E5] rounded-xl text-sm text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/20 focus:border-[#E85D4A] bg-white transition-all appearance-none"
                >
                  <option value="">Any Budget</option>
                  {intent === 'rent' ? (
                    <>
                      <option value="0-10000">Under ₹10k</option>
                      <option value="10000-20000">₹10k–₹20k</option>
                      <option value="20000-40000">₹20k–₹40k</option>
                      <option value="40000-75000">₹40k–₹75k</option>
                      <option value="75000+">₹75k+</option>
                    </>
                  ) : (
                    <>
                      <option value="0-5000000">Under ₹50L</option>
                      <option value="5000000-10000000">₹50L–₹1Cr</option>
                      <option value="10000000-30000000">₹1Cr–₹3Cr</option>
                      <option value="30000000+">₹3Cr+</option>
                    </>
                  )}
                </select>
              </div>

              <button
                type="submit"
                className="sm:col-span-4 bg-[#E85D4A] text-white font-semibold py-3.5 rounded-xl hover:bg-[#cf4a38] transition-colors flex items-center justify-center gap-2 mt-1"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                  <circle cx="11" cy="11" r="8" /><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35" />
                </svg>
                Search Properties
              </button>
            </form>
          </div>

          {/* Quick stats */}
          <div className="flex items-center gap-6 mt-8">
            {[['50,000+', 'Properties'], ['200+', 'Cities'], ['0', 'Brokerage']].map(([n, l]) => (
              <div key={l} className="text-white">
                <div className="text-2xl font-bold">{n}</div>
                <div className="text-sm text-white/60">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#222222]">Explore homes by city</h2>
            <p className="text-[#717171] mt-2">Find your next home in India's top cities.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CITIES.map(c => {
              const destination = `/properties?city=${encodeURIComponent(c.name)}`;
              return (
                <Link
                  key={c.name}
                  to={destination}
                  className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-[#F7F7F5] img-zoom-container"
                >
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-semibold text-sm">{c.name}</p>
                    <p className="text-white/70 text-xs">Explore listings</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rent or Buy */}
      <section className="py-16 bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-[#222222]">What are you looking for?</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="group bg-white rounded-2xl overflow-hidden border border-[#E5E5E5] hover:shadow-xl transition-all img-zoom-container">
              <div className="h-48 bg-[#F7F7F5] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=800&h=400&fit=crop&auto=format"
                  alt="Rental home"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
                <span className="absolute top-4 left-4 bg-[#E85D4A] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">For Rent</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#222222] mb-2">Find a home to rent</h3>
                <p className="text-sm text-[#717171] mb-5">Explore rental homes in your preferred location.</p>
                <Link
                  to="/properties?type=rent"
                  className="inline-flex items-center gap-2 bg-[#222222] text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-[#E85D4A] transition-colors"
                >
                  Explore rentals
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="group bg-white rounded-2xl overflow-hidden border border-[#E5E5E5] hover:shadow-xl transition-all img-zoom-container">
              <div className="h-48 bg-[#F7F7F5] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=400&fit=crop&auto=format"
                  alt="Home for sale"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
                <span className="absolute top-4 left-4 bg-[#222222] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">For Sale</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#222222] mb-2">Find a home to buy</h3>
                <p className="text-sm text-[#717171] mb-5">Discover properties for sale that fit your budget.</p>
                <Link
                  to="/properties?type=buy"
                  className="inline-flex items-center gap-2 bg-[#222222] text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-[#E85D4A] transition-colors"
                >
                  Explore properties
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#222222]">Explore by property type</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {PROPERTY_TYPES.map(type => {
              const destination = `/properties?propertyType=${encodeURIComponent(type)}`;
              return (
                <Link
                  key={type}
                  to={destination}
                  className="group relative rounded-2xl overflow-hidden aspect-square bg-[#F7F7F5] img-zoom-container border border-[#E5E5E5] hover:border-[#E85D4A] transition-colors"
                >
                  <img
                    src={PROPERTY_TYPE_IMAGES[type]}
                    alt={type}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-semibold text-sm">{type}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Properties */}
      <section className="py-16 bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#222222]">Recently listed properties</h2>
              <p className="text-[#717171] mt-2">Fresh listings from verified owners.</p>
            </div>
            <Link
              to="/properties"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#E85D4A] hover:underline"
            >
              View all
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {recentPropertiesQuery.isPending ? (
            <p className="text-center text-sm text-[#717171]" role="status">Loading recent listings...</p>
          ) : recentPropertiesQuery.isError ? (
            <p className="text-center text-sm text-[#b83e30]" role="alert">
              Could not load recent listings. Please try again.
            </p>
          ) : recentProperties.length === 0 ? (
            <p className="text-center text-sm text-[#717171]">
              No properties are available yet. Check back soon.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 border-2 border-[#222222] text-[#222222] text-sm font-semibold px-6 py-3 rounded-xl hover:bg-[#222222] hover:text-white transition-colors"
            >
              View all properties
            </Link>
          </div>
        </div>
      </section>

      {/* Owner CTA */}
      <section className="py-20 bg-[#222222]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-14 h-14 bg-[#E85D4A]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg viewBox="0 0 24 24" fill="none" stroke="#E85D4A" strokeWidth="1.5" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Have a property to rent or sell?
          </h2>
          <p className="text-white/60 text-lg mb-8 max-w-lg mx-auto">
            List your property and connect directly with people looking for a home.
          </p>
          <Link
            to="/post-property"
            onClick={event => protectNavigation(event, '/post-property')}
            className="inline-flex items-center gap-2 bg-[#E85D4A] text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-[#cf4a38] transition-colors"
          >
            Post Your Property
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#222222]">A simpler way to find your next home</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: '01',
                title: 'Search',
                desc: 'Choose Rent or Buy and search your preferred location.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
                    <circle cx="11" cy="11" r="8" /><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'Explore',
                desc: 'Compare properties, photos, prices and details.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 01-1.125-1.125v-3.75zM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-8.25zM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-2.25z" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: 'Connect',
                desc: 'Contact the owner directly and send an enquiry.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                  </svg>
                ),
              },
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-[#F7F7F5] rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#E85D4A]">
                  {item.icon}
                </div>
                <div className="text-xs font-bold text-[#E85D4A] tracking-widest mb-2 uppercase">{item.step}</div>
                <h3 className="text-lg font-bold text-[#222222] mb-2">{item.title}</h3>
                <p className="text-sm text-[#717171] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}