import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import PropertyCard from '../components/PropertyCard';
import { useApp } from '../context/AppContext';

const LISTING_TYPES = [
  { value: 'buy', label: 'Buy' },
  { value: 'rent', label: 'Rent' },
];

const CITIES = ['Mumbai', 'Pune', 'Bangalore', 'Delhi', 'Hyderabad', 'Chennai'];
const BEDROOM_OPTIONS = [1, 2, 3, 4, 5];
const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export function PropertyResultsPage({ defaultType }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { managedProperties } = useApp();

  const requestedType = searchParams.get('type') || defaultType || 'buy';
  const activeType = LISTING_TYPES.some(option => option.value === requestedType)
    ? requestedType
    : 'buy';
  const cityFilter = searchParams.get('city') || '';
  const propertyTypeFilter = searchParams.get('propertyType') || '';
  const bedroomsFilter = searchParams.get('bedrooms') || '';
  const furnishingFilter = searchParams.get('furnishing') || '';
  const budgetFilter = searchParams.get('budget') || '';
  const sortBy = searchParams.get('sort') || 'recommended';
  const [cityDraft, setCityDraft] = useState(cityFilter);
  const propertyTypes = [...new Set(managedProperties.map(property => property.propertyType))].sort();
  useEffect(() => setCityDraft(cityFilter), [cityFilter]);

  const properties = managedProperties.filter(property => {
    if (property.status !== 'available') return false;
    if (activeType === 'buy' && property.listingType !== 'sale') return false;
    if (activeType === 'rent' && property.listingType !== 'rent') return false;
    if (cityFilter) {
      const location = `${property.city} ${property.locality}`.toLowerCase();
      if (!location.includes(cityFilter.trim().toLowerCase())) return false;
    }
    if (propertyTypeFilter && property.propertyType !== propertyTypeFilter) return false;
    if (bedroomsFilter && property.bedrooms !== Number(bedroomsFilter)) return false;
    if (furnishingFilter && property.furnishing !== furnishingFilter) return false;
    if (budgetFilter && !matchesBudget(property.price, budgetFilter)) return false;
    return true;
  });
  if (sortBy === 'price-asc') properties.sort((first, second) => first.price - second.price);
  if (sortBy === 'price-desc') properties.sort((first, second) => second.price - first.price);

  function updateFilters(key, value) {
    const params = new URLSearchParams(searchParams);
    if (!params.has('type')) {
      params.set('type', activeType);
    }
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const query = params.toString();
    navigate(`/properties${query ? `?${query}` : ''}`, { replace: true });
  }

  function selectListingType(type) {
    const params = new URLSearchParams(searchParams);
    params.set('type', type);
    const query = params.toString();
    navigate(`/properties${query ? `?${query}` : ''}`, { replace: true });
  }

  const cityLabel = cityFilter || 'All Cities';
  const title = activeType === 'rent'
    ? `Homes for Rent in ${cityLabel}`
    : `Properties for Sale in ${cityLabel}`;
  const furnishingOptions = [...new Set(managedProperties.map(property => property.furnishing))].sort();

  return (
    <div className="min-h-[70vh]">
      <section className="border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="inline-flex h-10 shrink-0 rounded-xl bg-[#F7F7F5] p-0.5" aria-label="Filter by listing type">
              {LISTING_TYPES.slice().reverse().map(option => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={activeType === option.value}
                  onClick={() => selectListingType(option.value)}
                  className={`rounded-lg px-4 text-sm font-semibold transition-colors ${
                    activeType === option.value
                      ? 'bg-[#E85D4A] text-white shadow-sm'
                      : 'text-[#717171] hover:text-[#222222]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <form
              className="flex flex-1 flex-col gap-2 sm:flex-row"
              onSubmit={event => {
                event.preventDefault();
                updateFilters('city', cityDraft.trim());
              }}
            >
              <input
                type="search"
                value={cityDraft}
                onChange={event => setCityDraft(event.target.value)}
                placeholder="City or locality..."
                aria-label="City or locality"
                className="h-10 min-w-0 flex-1 rounded-xl border border-[#E5E5E5] px-3 text-sm text-[#222222] outline-none focus:border-[#E85D4A] focus:ring-2 focus:ring-[#E85D4A]/20"
              />
              <select
                value={propertyTypeFilter}
                onChange={event => updateFilters('propertyType', event.target.value)}
                aria-label="Property type"
                className="h-10 rounded-xl border border-[#E5E5E5] bg-white px-3 text-sm text-[#222222] outline-none focus:border-[#E85D4A] focus:ring-2 focus:ring-[#E85D4A]/20"
              >
                <option value="">All Types</option>
                {propertyTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
              <button
                type="submit"
                className="h-10 rounded-xl bg-[#E85D4A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#cf4a38]"
              >
                Search
              </button>
            </form>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <select
              value={bedroomsFilter}
              onChange={event => updateFilters('bedrooms', event.target.value)}
              aria-label="Bedrooms"
              className="h-9 rounded-full border border-[#E5E5E5] bg-white px-3 text-sm text-[#717171] outline-none hover:border-[#BDBDBD]"
            >
              <option value="">Bedrooms</option>
              {BEDROOM_OPTIONS.map(count => (
                <option key={count} value={count}>{count} Bedrooms</option>
              ))}
            </select>
            <select
              value={furnishingFilter}
              onChange={event => updateFilters('furnishing', event.target.value)}
              aria-label="Furnishing"
              className="h-9 rounded-full border border-[#E5E5E5] bg-white px-3 text-sm text-[#717171] outline-none hover:border-[#BDBDBD]"
            >
              <option value="">Furnishing</option>
              {furnishingOptions.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
            {CITIES.map(city => (
              <button
                key={city}
                type="button"
                aria-pressed={cityFilter.toLowerCase() === city.toLowerCase()}
                onClick={() => {
                  const nextCity = cityFilter.toLowerCase() === city.toLowerCase() ? '' : city;
                  setCityDraft(nextCity);
                  updateFilters('city', nextCity);
                }}
                className={`h-9 rounded-full border px-3 text-sm transition-colors ${
                  cityFilter.toLowerCase() === city.toLowerCase()
                    ? 'border-[#E85D4A] bg-[#E85D4A]/5 text-[#E85D4A]'
                    : 'border-[#E5E5E5] bg-white text-[#717171] hover:border-[#BDBDBD]'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="min-h-[70vh] bg-[#F7F7F5] py-7 sm:py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-lg font-bold text-[#222222]">{title}</h1>
              <p className="mt-0.5 text-xs text-[#717171]">
                {properties.length} {properties.length === 1 ? 'property' : 'properties'} found
              </p>
            </div>
            <label className="flex items-center gap-2 text-sm text-[#717171]">
              Sort:
              <select
                value={sortBy}
                onChange={event => updateFilters('sort', event.target.value === 'recommended' ? '' : event.target.value)}
                aria-label="Sort properties"
                className="h-9 rounded-xl border border-[#E5E5E5] bg-white px-3 text-sm text-[#222222] outline-none focus:border-[#E85D4A]"
              >
                {SORT_OPTIONS.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </label>
          </div>
          {properties.length === 0 ? (
            <EmptyState
              title="No properties match those filters"
              description="Try changing your listing type, location, property type, or budget."
              actionLabel="Clear filters"
              actionTo="/properties"
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {properties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function matchesBudget(price, range) {
  if (range.endsWith('+')) {
    const minimum = Number(range.slice(0, -1));
    return Number.isFinite(minimum) && price >= minimum;
  }

  const [minimum, maximum, ...extra] = range.split('-').map(Number);
  return extra.length === 0 &&
    Number.isFinite(minimum) &&
    Number.isFinite(maximum) &&
    minimum <= price &&
    price < maximum;
}

