import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const inputCls = "w-full border border-[#E5E5E5] rounded-xl px-4 py-3 text-sm text-[#222222] placeholder-[#717171] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/20 focus:border-[#E85D4A] transition-all";

export default function CompleteProfile() {
  const navigate = useNavigate();
  const { user, loading: authLoading, completeProfile } = useAuth();
  const fileInputRef = useRef(null);

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/signup', { replace: true });
    }
  }, [authLoading, user, navigate]);

  function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please select a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5MB.');
      return;
    }

    setError('');
    setPhoto(file);

    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result);
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    setPhoto(null);
    setPhotoPreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (phone.length !== 10) {
      setError('Enter a 10-digit phone number.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await completeProfile({ phone, address, profileImage: photo });
      navigate('/', { replace: true });
    } catch (completionError) {
      const responseMessage = completionError.response?.data?.message;
      setError(
        Array.isArray(responseMessage)
          ? responseMessage.join(', ')
          : responseMessage || completionError.message || 'Unable to save your profile.'
      );
    } finally {
      setLoading(false);
    }
  }

  if (authLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center" role="status">
        <span className="text-sm text-[#717171]">Loading your profile...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Image side */}
      <div className="hidden lg:block relative">
        <img
          src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=900&h=1200&fit=crop&auto=format"
          alt="Modern home interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        <div className="absolute bottom-12 left-10 right-10 text-white">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#E85D4A] rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
            </div>
            <span className="text-lg font-bold">NoBroker</span>
          </div>
          <h2 className="text-3xl font-bold leading-tight mb-3">Just a few more details<br />to get you started.</h2>
          <p className="text-white/70 text-sm">Zero brokerage. Direct owner contact.</p>
        </div>
      </div>

      {/* Form side */}
      <div className="flex flex-col items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#E85D4A] rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
            </div>
            <span className="text-lg font-bold text-[#222222]">NoBroker</span>
          </div>

          <h1 className="text-2xl font-bold text-[#222222] mb-1">Complete your profile</h1>
          <p className="text-sm text-[#717171] mb-8">Almost there, {user.fullname?.split(' ')[0] || 'there'}!</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Profile photo upload */}
            <div className="flex flex-col items-center mb-2">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-[#F7F7F5] border-2 border-dashed border-[#E5E5E5] flex items-center justify-center overflow-hidden">
                  {photoPreview ? (
                    <img src={photoPreview} alt="Profile preview" className="w-full h-full object-cover" />
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="#B0B0B0" strokeWidth="1.5" className="w-10 h-10">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 w-8 h-8 bg-[#E85D4A] rounded-full flex items-center justify-center border-2 border-white hover:bg-[#cf4a38] transition-colors"
                  aria-label="Upload profile photo"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.822 1.316z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                  </svg>
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoChange}
                className="hidden"
              />

              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-semibold text-[#E85D4A] hover:underline"
                >
                  {photoPreview ? 'Change photo' : 'Add profile photo'}
                </button>
                {photoPreview && (
                  <>
                    <span className="text-xs text-[#E5E5E5]">|</span>
                    <button
                      type="button"
                      onClick={removePhoto}
                      className="text-xs font-semibold text-[#717171] hover:underline"
                    >
                      Remove
                    </button>
                  </>
                )}
              </div>
              <p className="text-[11px] text-[#717171] mt-1">Optional · JPG, PNG, or WebP, up to 5MB</p>
            </div>

            <div>
              <label className="text-sm font-medium text-[#222222] block mb-1.5">Phone</label>
              <input
                required
                type="tel"
                value={phone}
                maxLength={10}
                onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="9876543210"
                className={inputCls}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-[#222222] block mb-1.5">Address</label>
              <textarea
                required
                rows={3}
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Your current address"
                className={inputCls}
              />
            </div>

            {error && <p className="text-sm text-[#E85D4A] bg-[#E85D4A]/5 px-3 py-2 rounded-xl">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E85D4A] text-white font-semibold py-3.5 rounded-xl hover:bg-[#cf4a38] transition-colors disabled:opacity-60 flex items-center justify-center"
            >
              {loading ? (
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}