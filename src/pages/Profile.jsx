import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, loading, logout, updateProfile } = useAuth();
  const { showToast } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [profileError, setProfileError] = useState('');
  const [saving, setSaving] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-[#717171]">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-[#717171]">Please log in to view your profile.</p>
        <Link
          to="/login"
          className="rounded-xl bg-[#E85D4A] px-6 py-3 font-semibold text-white hover:bg-[#cf4a38]"
        >
          Login
        </Link>
      </div>
    );
  }

  async function handleSave() {
    setSaving(true);
    setProfileError('');

    try {
      await updateProfile({
        fullname: name,
        email,
        phoneNumber: phone,
        profileImage: photo,
      });
      setEditing(false);
      setPhoto(null);
      setPhotoPreview('');
      showToast('Profile updated!');
    } catch (saveError) {
      const responseMessage = saveError.response?.data?.message;
      setProfileError(
        Array.isArray(responseMessage)
          ? responseMessage.join(', ')
          : responseMessage || saveError.message || 'Unable to update your profile.'
      );
    } finally {
      setSaving(false);
    }
  }

  function startEditing() {
    setName(user.fullname || '');
    setEmail(user.email || '');
    setPhone(user.phoneNumber || '');
    setPhoto(null);
    setPhotoPreview(user.profileImage || '');
    setProfileError('');
    setEditing(true);
  }

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setProfileError('Please select a JPG, PNG, or WebP image.');
      event.target.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setProfileError('Image must be 5MB or smaller.');
      event.target.value = '';
      return;
    }

    setProfileError('');
    setPhoto(file);

    const reader = new FileReader();
    reader.onload = () => setPhotoPreview(reader.result);
    reader.onerror = () => setProfileError('Unable to preview this image.');
    reader.readAsDataURL(file);
  }

  function cancelEditing() {
    setEditing(false);
    setPhoto(null);
    setPhotoPreview('');
    setProfileError('');
  }

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  const quickLinks = [
    { label: 'My Properties', to: '/my-properties', icon: HomeIcon, desc: 'Manage your listings' },
    { label: 'Saved Properties', to: '/favorites', icon: HeartIcon, desc: 'Properties you saved' },
    { label: 'Enquiries', to: '/enquiries', icon: MessageIcon, desc: 'All enquiry activity' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F5]">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
          <div className="h-24 bg-gradient-to-r from-[#E85D4A]/10 to-[#F7F7F5]" />
          <div className="px-6 pb-6">
            <div className="-mt-10 mb-4 flex items-end justify-between">
              {user.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.fullname || 'Profile'}
                  className="h-20 w-20 rounded-2xl border-4 border-white object-cover shadow-md"
                />
              ) : (
                <div
                  aria-label={`${user.fullname || 'User'} profile`}
                  className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-[#E85D4A] text-2xl font-semibold text-white shadow-md"
                >
                  {user.fullname?.trim().charAt(0).toUpperCase() || '?'}
                </div>
              )}
              <button
                onClick={() => (editing ? handleSave() : startEditing())}
                disabled={saving}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  editing
                    ? 'bg-[#3A8F5C] text-white'
                    : 'border border-[#E5E5E5] text-[#222222] hover:border-[#222222]'
                }`}
              >
                {saving ? 'Saving...' : editing ? 'Save Changes' : 'Edit Profile'}
              </button>
            </div>

            {editing ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E85D4A] text-xl font-semibold text-white">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Profile preview" className="h-full w-full object-cover" />
                    ) : (
                      name.trim().charAt(0).toUpperCase() || '?'
                    )}
                  </div>
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-sm font-semibold text-[#E85D4A] hover:underline"
                    >
                      {photoPreview ? 'Change profile picture' : 'Add profile picture'}
                    </button>
                    <p className="mt-1 text-xs text-[#717171]">JPG, PNG, or WebP · Up to 5MB</p>
                  </div>
                </div>
                <div>
                  <label htmlFor="profile-name" className="mb-1 block text-xs font-medium text-[#717171]">
                    Full Name
                  </label>
                  <input id="profile-name" value={name} onChange={event => setName(event.target.value)} className={inputCls} />
                </div>
                <div>
                  <label htmlFor="profile-email" className="mb-1 block text-xs font-medium text-[#717171]">
                    Email
                  </label>
                  <input id="profile-email" value={email} onChange={event => setEmail(event.target.value)} type="email" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="profile-phone" className="mb-1 block text-xs font-medium text-[#717171]">
                    Phone
                  </label>
                  <input
                    id="profile-phone"
                    value={phone}
                    maxLength={10}
                    onChange={event => setPhone(event.target.value.replace(/\D/g, '').slice(0, 10))}
                    type="tel"
                    className={inputCls}
                  />
                </div>
                {profileError && (
                  <p role="alert" className="text-sm text-[#E85D4A]">{profileError}</p>
                )}
                <button
                  type="button"
                  onClick={cancelEditing}
                  disabled={saving}
                  className="text-sm text-[#717171] hover:text-[#222222] disabled:opacity-60"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div>
                <h2 className="text-xl font-bold text-[#222222]">{user.fullname}</h2>
                <p className="mt-0.5 text-sm text-[#717171]">{user.email}</p>
                <p className="mt-0.5 text-sm text-[#717171]">{user.phoneNumber}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mb-6 grid gap-3">
          {quickLinks.map(link => (
            <Link
              key={link.label}
              to={link.to}
              className="flex items-center gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-4 transition-all hover:border-transparent hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F7F5] text-[#E85D4A]">
                <link.icon />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#222222]">{link.label}</p>
                <p className="text-xs text-[#717171]">{link.desc}</p>
              </div>
              <svg viewBox="0 0 24 24" fill="none" stroke="#717171" strokeWidth="2" className="ml-auto h-4 w-4 shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full rounded-xl border border-[#E5E5E5] py-3 text-sm font-semibold text-[#717171] transition-colors hover:border-[#E85D4A] hover:text-[#E85D4A]"
        >
          Log out
        </button>
      </div>
    </div>
  );
}

const inputCls = 'w-full rounded-xl border border-[#E5E5E5] px-4 py-2.5 text-sm text-[#222222] transition-all focus:border-[#E85D4A] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/20';

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
    </svg>
  );
}
