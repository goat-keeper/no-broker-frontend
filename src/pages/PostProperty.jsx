import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { PROPERTY_TYPE_IMAGES } from '../data/properties';

const PROPERTY_TYPES = ['Apartment', 'Independent House', 'Villa', 'Room', 'PG'];
const FURNISHING_OPTIONS = ['Fully Furnished', 'Semi Furnished', 'Unfurnished'];
const AMENITY_OPTIONS = [
  'Parking',
  'Lift',
  'Balcony',
  'Security',
  'Power Backup',
  'Water Supply',
  'Gym',
  'Swimming Pool',
];
const CITIES = ['Mumbai', 'Pune', 'Bangalore', 'Delhi', 'Hyderabad', 'Chennai'];
const STEPS = ['intent', 'basic', 'price', 'location', 'furnishing', 'amenities', 'photos', 'preview'];
const STEP_LABELS = ['Intent', 'Basic Info', 'Pricing', 'Location', 'Furnishing', 'Amenities', 'Photos', 'Review'];

export default function PostProperty() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addManagedProperty, showToast } = useApp();
  const fileRef = useRef(null);

  const [step, setStep] = useState('intent');
  const [listingType, setListingType] = useState('rent');
  const [title, setTitle] = useState('');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [bedrooms, setBedrooms] = useState('2');
  const [bathrooms, setBathrooms] = useState('2');
  const [area, setArea] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [securityDeposit, setSecurityDeposit] = useState('');
  const [availableFrom, setAvailableFrom] = useState('');
  const [possessionStatus, setPossessionStatus] = useState('Ready to Move');
  const [city, setCity] = useState('');
  const [locality, setLocality] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [furnishing, setFurnishing] = useState('Semi Furnished');
  const [amenities, setAmenities] = useState([]);
  const [images, setImages] = useState([]);
  const [coverIndex, setCoverIndex] = useState(0);
  const [published, setPublished] = useState(false);

  const stepIndex = STEPS.indexOf(step);
  const progress = ((stepIndex + 1) / STEPS.length) * 100;

  function toggleAmenity(amenity) {
    setAmenities(currentAmenities => (
      currentAmenities.includes(amenity)
        ? currentAmenities.filter(item => item !== amenity)
        : [...currentAmenities, amenity]
    ));
  }

  function handleImageUpload(event) {
    const files = Array.from(event.target.files || []);
    const remaining = Math.max(0, 10 - images.length);
    const newImages = files.slice(0, remaining).map(file => URL.createObjectURL(file));
    setImages(currentImages => [...currentImages, ...newImages]);
    event.target.value = '';
  }

  function removeImage(index) {
    setImages(currentImages => currentImages.filter((_, imageIndex) => imageIndex !== index));
    if (coverIndex >= index && coverIndex > 0) {
      setCoverIndex(coverIndex - 1);
    }
  }

  function nextStep() {
    if (stepIndex < STEPS.length - 1) setStep(STEPS[stepIndex + 1]);
  }

  function previousStep() {
    if (stepIndex > 0) setStep(STEPS[stepIndex - 1]);
  }

  function publish() {
    if (!user) {
      navigate('/login', { state: { from: '/post-property' } });
      return;
    }

    addManagedProperty({
      id: globalThis.crypto.randomUUID(),
      listingType,
      title: title.trim() || 'Untitled property',
      propertyType,
      city: city.trim(),
      locality: locality.trim(),
      address: address.trim(),
      pincode: pincode.trim(),
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      area: Number(area) || 0,
      furnishing,
      description: description.trim(),
      amenities,
      images,
      coverImage: images[coverIndex] || PROPERTY_TYPE_IMAGES[propertyType],
      price: Number(price) || 0,
      ...(listingType === 'rent'
        ? {
            securityDeposit: Number(securityDeposit) || 0,
            availableFrom: availableFrom || undefined,
          }
        : { possessionStatus }),
      status: 'available',
      ownerName: user.fullname || 'Property Owner',
      ownerPhone: user.phoneNumber,
      ownerAvatar: user.profileImage || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format',
      listedDate: new Date().toISOString().slice(0, 10),
      enquiryCount: 0,
    });

    setPublished(true);
    showToast('Property listed successfully!');
    window.setTimeout(() => navigate('/my-properties'), 2500);
  }

  if (published) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#3A8F5C]/10">
          <svg viewBox="0 0 24 24" fill="none" stroke="#3A8F5C" strokeWidth="2" className="h-10 w-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="mb-2 text-2xl font-bold text-[#222222]">Property Published!</h2>
        <p className="text-[#717171]">Your property is now live. Redirecting to My Properties...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <div className="border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto max-w-2xl px-4 py-6">
          <h1 className="text-2xl font-bold text-[#222222]">List your property</h1>
          <p className="mt-1 text-sm text-[#717171]">
            Rent it out or sell it directly to interested people.
          </p>
          <div className="mt-4 h-1.5 rounded-full bg-[#E5E5E5]">
            <div className="h-full rounded-full bg-[#E85D4A] transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-[#717171]">Step {stepIndex + 1} of {STEPS.length}</span>
            <span className="text-xs font-medium text-[#E85D4A]">{STEP_LABELS[stepIndex]}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-8">
        {step === 'intent' && (
          <StepCard title="What do you want to do?">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { type: 'rent', label: 'Rent out my property', description: 'Find reliable tenants for your property.' },
                { type: 'sale', label: 'Sell my property', description: 'Connect with genuine buyers directly.' },
              ].map(option => (
                <button
                  key={option.type}
                  type="button"
                  onClick={() => setListingType(option.type)}
                  className={`rounded-2xl border-2 p-5 text-left transition-all ${
                    listingType === option.type
                      ? 'border-[#E85D4A] bg-[#E85D4A]/5'
                      : 'border-[#E5E5E5] bg-white hover:border-[#222222]'
                  }`}
                >
                  <div className={`mb-1 text-lg font-bold ${listingType === option.type ? 'text-[#E85D4A]' : 'text-[#222222]'}`}>
                    {option.label}
                  </div>
                  <p className="text-sm text-[#717171]">{option.description}</p>
                </button>
              ))}
            </div>
          </StepCard>
        )}

        {step === 'basic' && (
          <StepCard title="Basic property information">
            <div className="space-y-4">
              <Field label="Property title">
                <input value={title} onChange={event => setTitle(event.target.value)} placeholder="e.g. Modern 2 BHK Apartment in Andheri West" className={inputCls} />
              </Field>
              <Field label="Property type">
                <div className="flex flex-wrap gap-2">
                  {PROPERTY_TYPES.map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setPropertyType(type)}
                      className={`rounded-xl border-2 px-4 py-2 text-sm font-medium transition-all ${
                        propertyType === type
                          ? 'border-[#E85D4A] bg-[#E85D4A] text-white'
                          : 'border-[#E5E5E5] bg-white text-[#717171] hover:border-[#222222]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field label="Bedrooms">
                  <select value={bedrooms} onChange={event => setBedrooms(event.target.value)} className={inputCls}>
                    {[1, 2, 3, 4, 5, 6].map(value => <option key={value}>{value}</option>)}
                  </select>
                </Field>
                <Field label="Bathrooms">
                  <select value={bathrooms} onChange={event => setBathrooms(event.target.value)} className={inputCls}>
                    {[1, 2, 3, 4, 5].map(value => <option key={value}>{value}</option>)}
                  </select>
                </Field>
                <Field label="Area (sq.ft)">
                  <input value={area} onChange={event => setArea(event.target.value)} placeholder="950" type="number" min="0" className={inputCls} />
                </Field>
              </div>
              <Field label="Description">
                <textarea value={description} onChange={event => setDescription(event.target.value)} rows={4} placeholder="Describe your property..." className={`${inputCls} resize-none`} />
              </Field>
            </div>
          </StepCard>
        )}

        {step === 'price' && (
          <StepCard title={listingType === 'rent' ? 'Rental pricing' : 'Sale pricing'}>
            <div className="space-y-4">
              {listingType === 'rent' ? (
                <>
                  <Field label="Monthly Rent (₹)">
                    <input value={price} onChange={event => setPrice(event.target.value)} placeholder="28000" type="number" min="0" className={inputCls} />
                  </Field>
                  <Field label="Security Deposit (₹)">
                    <input value={securityDeposit} onChange={event => setSecurityDeposit(event.target.value)} placeholder="84000" type="number" min="0" className={inputCls} />
                  </Field>
                  <Field label="Available From">
                    <input value={availableFrom} onChange={event => setAvailableFrom(event.target.value)} type="date" className={inputCls} />
                  </Field>
                </>
              ) : (
                <>
                  <Field label="Sale Price (₹)">
                    <input value={price} onChange={event => setPrice(event.target.value)} placeholder="8500000" type="number" min="0" className={inputCls} />
                  </Field>
                  <Field label="Possession Status">
                    <div className="flex gap-3">
                      {['Ready to Move', 'Under Construction'].map(status => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setPossessionStatus(status)}
                          className={`flex-1 rounded-xl border-2 py-2.5 text-sm font-medium transition-all ${
                            possessionStatus === status
                              ? 'border-[#E85D4A] bg-[#E85D4A]/5 text-[#E85D4A]'
                              : 'border-[#E5E5E5] text-[#717171] hover:border-[#222222]'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </Field>
                </>
              )}
            </div>
          </StepCard>
        )}

        {step === 'location' && (
          <StepCard title="Where is your property?">
            <div className="space-y-4">
              <Field label="City">
                <div className="mb-3 flex flex-wrap gap-2">
                  {CITIES.map(cityOption => (
                    <button
                      key={cityOption}
                      type="button"
                      onClick={() => setCity(cityOption)}
                      className={`rounded-full border-2 px-3.5 py-1.5 text-sm transition-all ${
                        city === cityOption
                          ? 'border-[#222222] bg-[#222222] text-white'
                          : 'border-[#E5E5E5] bg-white text-[#717171] hover:border-[#222222]'
                      }`}
                    >
                      {cityOption}
                    </button>
                  ))}
                </div>
                <input value={city} onChange={event => setCity(event.target.value)} placeholder="Or type city name..." className={inputCls} />
              </Field>
              <Field label="Locality">
                <input value={locality} onChange={event => setLocality(event.target.value)} placeholder="e.g. Andheri West" className={inputCls} />
              </Field>
              <Field label="Full Address">
                <input value={address} onChange={event => setAddress(event.target.value)} placeholder="Building name, street, area" className={inputCls} />
              </Field>
              <Field label="Pincode">
                <input value={pincode} onChange={event => setPincode(event.target.value)} placeholder="400001" maxLength={6} className={inputCls} />
              </Field>
            </div>
          </StepCard>
        )}

        {step === 'furnishing' && (
          <StepCard title="Furnishing status">
            <div className="space-y-3">
              {FURNISHING_OPTIONS.map(option => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFurnishing(option)}
                  className={`w-full rounded-2xl border-2 p-4 text-left transition-all ${
                    furnishing === option
                      ? 'border-[#E85D4A] bg-[#E85D4A]/5'
                      : 'border-[#E5E5E5] bg-white hover:border-[#222222]'
                  }`}
                >
                  <div className={`font-semibold ${furnishing === option ? 'text-[#E85D4A]' : 'text-[#222222]'}`}>
                    {option}
                  </div>
                  <div className="mt-0.5 text-sm text-[#717171]">
                    {option === 'Fully Furnished' && 'AC, beds, wardrobes, sofa, TV and kitchen appliances included'}
                    {option === 'Semi Furnished' && 'Basic fixtures like fans, lights, kitchen and wardrobes'}
                    {option === 'Unfurnished' && 'Bare property with no furniture or fittings'}
                  </div>
                </button>
              ))}
            </div>
          </StepCard>
        )}

        {step === 'amenities' && (
          <StepCard title="Available amenities">
            <div className="grid grid-cols-2 gap-3">
              {AMENITY_OPTIONS.map(amenity => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`flex items-center gap-3 rounded-xl border-2 p-3.5 transition-all ${
                    amenities.includes(amenity)
                      ? 'border-[#E85D4A] bg-[#E85D4A]/5'
                      : 'border-[#E5E5E5] bg-white hover:border-[#222222]'
                  }`}
                >
                  <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 transition-all ${
                    amenities.includes(amenity) ? 'border-[#E85D4A] bg-[#E85D4A]' : 'border-[#E5E5E5]'
                  }`}>
                    {amenities.includes(amenity) && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" className="h-3 w-3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </span>
                  <span className={`text-sm font-medium ${amenities.includes(amenity) ? 'text-[#E85D4A]' : 'text-[#222222]'}`}>
                    {amenity}
                  </span>
                </button>
              ))}
            </div>
          </StepCard>
        )}

        {step === 'photos' && (
          <StepCard title="Add photos of your property">
            <input ref={fileRef} type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
            {images.length === 0 ? (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="w-full rounded-2xl border-2 border-dashed border-[#E5E5E5] p-12 text-center transition-colors hover:border-[#E85D4A]"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F7F5] text-[#717171]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-[#222222]">Click to upload photos</p>
                <p className="mt-1 text-xs text-[#717171]">Up to 10 images · JPG, PNG</p>
              </button>
            ) : (
              <div>
                <div className="mb-4 grid grid-cols-3 gap-3">
                  {images.map((image, index) => (
                    <div key={image} className="group relative aspect-square overflow-hidden rounded-xl bg-[#F7F7F5]">
                      <img src={image} alt={`Property ${index + 1}`} className="h-full w-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => setCoverIndex(index)}
                          className="rounded-lg bg-white/90 px-2 py-1 text-xs font-medium"
                        >
                          {index === coverIndex ? '✓ Cover' : 'Set cover'}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          aria-label={`Remove photo ${index + 1}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E85D4A] text-white"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      {index === coverIndex && (
                        <div className="absolute left-2 top-2 rounded-full bg-[#E85D4A] px-2 py-0.5 text-[10px] font-bold text-white">
                          Cover
                        </div>
                      )}
                    </div>
                  ))}
                  {images.length < 10 && (
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#E5E5E5] text-[#717171] transition-colors hover:border-[#E85D4A]"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                      <span className="text-xs">Add more</span>
                    </button>
                  )}
                </div>
                <p className="text-xs text-[#717171]">{images.length}/10 photos · Click to set cover</p>
              </div>
            )}
          </StepCard>
        )}

        {step === 'preview' && (
          <StepCard title="Review before publishing">
            <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
              {images.length > 0 ? (
                <img src={images[coverIndex]} alt="Property cover" className="h-52 w-full object-cover" />
              ) : (
                <div className="flex h-52 w-full items-center justify-center bg-[#F7F7F5] text-[#717171]">
                  No photos added
                </div>
              )}
              <div className="p-5">
                <span className={`mb-3 inline-block rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${
                  listingType === 'rent' ? 'bg-[#E85D4A]/10 text-[#E85D4A]' : 'bg-[#222222]/10 text-[#222222]'
                }`}>
                  {listingType === 'rent' ? 'For Rent' : 'For Sale'}
                </span>
                <h3 className="text-lg font-bold text-[#222222]">{title || 'Property title'}</h3>
                <p className="mt-1 text-sm text-[#717171]">{locality ? `${locality}, ${city}` : 'Location'}</p>
                <div className="mt-2 flex items-center gap-3 text-sm text-[#717171]">
                  <span>{bedrooms} Beds</span>
                  <span>·</span>
                  <span>{bathrooms} Baths</span>
                  {area && <><span>·</span><span>{area} sq.ft</span></>}
                </div>
                <div className="mt-3 border-t border-[#F7F7F5] pt-3">
                  <div className="text-xl font-bold text-[#222222]">
                    {price
                      ? `₹${Number(price).toLocaleString('en-IN')}${listingType === 'rent' ? '/mo' : ''}`
                      : 'Price not set'}
                  </div>
                </div>
                {amenities.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {amenities.map(amenity => (
                      <span key={amenity} className="rounded-full bg-[#F7F7F5] px-2.5 py-1 text-xs text-[#717171]">
                        {amenity}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </StepCard>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={previousStep}
            disabled={step === 'intent'}
            className="flex items-center gap-2 text-sm font-medium text-[#717171] transition-colors hover:text-[#222222] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          {step === 'preview' ? (
            <button
              type="button"
              onClick={publish}
              className="flex items-center gap-2 rounded-xl bg-[#3A8F5C] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#2d7048]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Publish Property
            </button>
          ) : (
            <button
              type="button"
              onClick={nextStep}
              className="flex items-center gap-2 rounded-xl bg-[#E85D4A] px-8 py-3 font-semibold text-white transition-colors hover:bg-[#cf4a38]"
            >
              Continue
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepCard({ title, children }) {
  return (
    <div>
      <h2 className="mb-6 text-xl font-bold text-[#222222]">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-[#222222]">{label}</label>
      {children}
    </div>
  );
}

const inputCls = 'w-full rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#222222] placeholder-[#717171] transition-all focus:border-[#E85D4A] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/20';
