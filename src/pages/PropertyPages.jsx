import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { searchProperties } from '../api/properties';
import EmptyState from '../components/EmptyState';
import PropertyCard from '../components/PropertyCard';
import { queryKeys } from '../queryKeys';

const LISTING_TYPES = [
  { value: 'buy', label: 'Buy' },
  { value: 'rent', label: 'Rent' },
];
const CITIES = ['Mumbai', 'Pune', 'Bangalore', 'Delhi', 'Hyderabad', 'Chennai'];
const PROPERTY_TYPES = ['Apartment', 'Independent House', 'Villa', 'Room', 'PG', 'Plot'];
const FURNISHING_OPTIONS = ['Fully Furnished', 'Semi Furnished', 'Unfurnished'];
const BEDROOM_OPTIONS = [1, 2, 3, 4, 5];
const PAGE_SIZE = 12;
const PAGE_BUTTON_COUNT = 5;
const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const RENT_BUDGETS = [
  ['0-10000', 'Under ₹10k'],
  ['10000-20000', '₹10k–₹20k'],
  ['20000-40000', '₹20k–₹40k'],
  ['40000-75000', '₹40k–₹75k'],
  ['75000+', '₹75k+'],
];
const SALE_BUDGETS = [
  ['0-5000000', 'Under ₹50L'],
  ['5000000-10000000', '₹50L–₹1Cr'],
  ['10000000-30000000', '₹1Cr–₹3Cr'],
  ['30000000+', '₹3Cr+'],
];

export function PropertyResultsPage({ defaultType }) {
  const [searchParams, setSearchParams] = useSearchParams();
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
  const requestedPage = Number(searchParams.get('page') || 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? requestedPage
    : 1;
  const [cityDraftState, setCityDraftState] = useState({
    filter: cityFilter,
    value: cityFilter,
  });
  const cityDraft = cityDraftState.filter === cityFilter
    ? cityDraftState.value
    : cityFilter;

  const filters = {
    listingType: activeType === 'buy' ? 'sale' : 'rent',
    city: cityFilter,
    propertyType: propertyTypeFilter,
    bedrooms: bedroomsFilter,
    furnishing: furnishingFilter,
    budget: budgetFilter,
    sort: sortBy,
    page,
    limit: PAGE_SIZE,
  };
  const propertiesQuery = useQuery({
    queryKey: queryKeys.properties(filters),
    queryFn: () => searchProperties(filters),
  });
  const properties = propertiesQuery.data?.properties ?? [];
  const pagination = propertiesQuery.data?.pagination;
  const totalPages = pagination?.totalPages ?? 0;

  useEffect(() => {
    if (page > Math.max(totalPages, 1)) {
      const params = new URLSearchParams(searchParams);
      if (totalPages <= 1) params.delete('page');
      else params.set('page', String(totalPages));
      setSearchParams(params, { replace: true });
    }
  }, [page, totalPages, searchParams, setSearchParams]);

  function updateFilters(key, value) {
    const params = new URLSearchParams(searchParams);
    if (!params.has('type')) params.set('type', activeType);
    if (value) params.set(key, value);
    else params.delete(key);
    if (key !== 'page') params.delete('page');
    setSearchParams(params, { replace: true });
  }

  function selectListingType(type) {
    const params = new URLSearchParams(searchParams);
    params.set('type', type);
    params.delete('budget');
    params.delete('page');
    setSearchParams(params, { replace: true });
  }

  const cityLabel = cityFilter || 'All Cities';
  const title = activeType === 'rent'
    ? `Homes for Rent in ${cityLabel}`
    : `Properties for Sale in ${cityLabel}`;
  const budgets = activeType === 'rent' ? RENT_BUDGETS : SALE_BUDGETS;
  const pageNumbers = getPageNumbers(totalPages, page);
  const errorMessage = getErrorMessage(propertiesQuery.error);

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
                onChange={event => setCityDraftState({
                  filter: cityFilter,
                  value: event.target.value,
                })}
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
                {PROPERTY_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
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
              {FURNISHING_OPTIONS.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
            <select
              value={budgetFilter}
              onChange={event => updateFilters('budget', event.target.value)}
              aria-label={activeType === 'rent' ? 'Monthly budget' : 'Price range'}
              className="h-9 rounded-full border border-[#E5E5E5] bg-white px-3 text-sm text-[#717171] outline-none hover:border-[#BDBDBD]"
            >
              <option value="">Any Budget</option>
              {budgets.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            {CITIES.map(city => (
              <button
                key={city}
                type="button"
                aria-pressed={cityFilter.toLowerCase() === city.toLowerCase()}
                onClick={() => {
                  const nextCity = cityFilter.toLowerCase() === city.toLowerCase() ? '' : city;
                  setCityDraftState({ filter: nextCity, value: nextCity });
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
                {pagination?.total ?? 0} {(pagination?.total ?? 0) === 1 ? 'property' : 'properties'} found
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

          {propertiesQuery.isPending ? (
            <p className="py-16 text-center text-sm text-[#717171]" role="status">Loading properties...</p>
          ) : propertiesQuery.isError ? (
            <p className="rounded-xl bg-white p-5 text-sm text-[#b83e30]" role="alert">{errorMessage}</p>
          ) : properties.length === 0 ? (
            <EmptyState
              title="No properties match those filters"
              description="Try changing your listing type, location, property type, or budget."
              actionLabel="Clear filters"
              actionTo="/properties"
            />
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {properties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              {totalPages > 1 && (
                <nav className="mt-6 flex items-center justify-center gap-2" aria-label="Property result pages">
                  <button
                    type="button"
                    onClick={() => updateFilters('page', String(page - 1))}
                    disabled={page === 1}
                    className="rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm text-[#717171] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>
                  {pageNumbers.map(pageNumber => (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => updateFilters('page', String(pageNumber))}
                      aria-current={pageNumber === page ? 'page' : undefined}
                      aria-label={`Page ${pageNumber}`}
                      className={`h-10 min-w-10 rounded-lg border px-3 text-sm font-medium ${
                        pageNumber === page
                          ? 'border-[#E85D4A] bg-[#E85D4A] text-white'
                          : 'border-[#E5E5E5] text-[#717171] hover:border-[#222222]'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => updateFilters('page', String(page + 1))}
                    disabled={page === totalPages}
                    className="rounded-lg border border-[#E5E5E5] px-3 py-2 text-sm text-[#717171] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function getPageNumbers(totalPages, currentPage) {
  const pageCount = Math.min(totalPages, PAGE_BUTTON_COUNT);
  const firstPage = Math.max(
    1,
    Math.min(
      currentPage - Math.floor(PAGE_BUTTON_COUNT / 2),
      totalPages - pageCount + 1
    )
  );
  return Array.from({ length: pageCount }, (_, index) => firstPage + index);
}

function getErrorMessage(error) {
  const message = error?.response?.data?.message;
  return Array.isArray(message)
    ? message.join(', ')
    : typeof message === 'string'
      ? message
      : 'Could not load properties. Please try again.';
}
