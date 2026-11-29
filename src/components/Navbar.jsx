import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading } = useAuth();

  function protectNavigation(event, destination) {
    if (loading) {
      event.preventDefault();
      return;
    }

    if (!user) {
      event.preventDefault();
      navigate('/login', { state: { from: destination } });
    }
  }

  function handleMobileNavigation(event, destination) {
    protectNavigation(event, destination);
    setMenuOpen(false);
  }

  const navLink = (to, label, requiresAuth = false) => (
    <Link
      to={to}
      onClick={requiresAuth ? event => protectNavigation(event, to) : undefined}
      className={`text-sm font-medium transition-colors ${
        location.pathname === to
          ? 'text-[#E85D4A]'
          : 'text-[#222222] hover:text-[#E85D4A]'
      }`}
    >
      {label}
    </Link>
  );

  const firstName = user?.fullname?.trim().split(/\s+/)[0];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#E85D4A] rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-[#222222]">NoBroker</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLink('/properties', 'Explore')}
            {user ? (
              <>
                {navLink('/post-property', 'Post Property', true)}
                {navLink('/favorites', 'Saved', true)}
                {navLink('/my-properties', 'My Properties', true)}
                {navLink('/enquiries', 'Enquiries', true)}
              </>
            ) : (
              <>
                <Link
                  to="/post-property"
                  onClick={event => protectNavigation(event, '/post-property')}
                  className="text-sm font-medium text-[#222222] hover:text-[#E85D4A] transition-colors"
                >
                  Sell / Post Property
                </Link>
                <button
                  onClick={event => protectNavigation(event, '/favorites')}
                  className="text-sm font-medium text-[#222222] hover:text-[#E85D4A] transition-colors flex items-center gap-1"
                >
                  <HeartIcon /> Favorites
                </button>
              </>
            )}
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center">
                <Link
                  to="/profile"
                  onClick={event => protectNavigation(event, '/profile')}
                  aria-label={`${firstName || 'User'} profile`}
                  title={`${firstName || 'User'} profile`}
                  className="flex items-center"
                >
                  <ProfileAvatar user={user} />
                </Link>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-[#222222] hover:text-[#E85D4A] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="text-sm font-medium bg-[#E85D4A] text-white px-4 py-2 rounded-lg hover:bg-[#cf4a38] transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 text-[#222222]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#E5E5E5] py-4 flex flex-col gap-4">
            <Link
              to="/properties"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-[#222222]"
            >
              Explore
            </Link>
            <Link
              to="/post-property"
              onClick={event => handleMobileNavigation(event, '/post-property')}
              className="text-sm font-medium text-[#222222]"
            >
              Post Property
            </Link>
            {user ? (
              <>
                <div className="flex items-center">
                  <Link
                    to="/profile"
                    onClick={event => handleMobileNavigation(event, '/profile')}
                    className="flex items-center gap-3"
                  >
                    <ProfileAvatar user={user} />
                    <span className="text-sm font-medium text-[#222222]">
                      {firstName || 'Profile'}
                    </span>
                  </Link>
                </div>
                <Link to="/favorites" onClick={event => handleMobileNavigation(event, '/favorites')} className="text-sm font-medium text-[#222222]">Saved</Link>
                <Link to="/my-properties" onClick={event => handleMobileNavigation(event, '/my-properties')} className="text-sm font-medium text-[#222222]">My Properties</Link>
                <Link to="/enquiries" onClick={event => handleMobileNavigation(event, '/enquiries')} className="text-sm font-medium text-[#222222]">Enquiries</Link>
              </>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link to="/login" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-[#222222] border border-[#E5E5E5] px-4 py-2 rounded-lg">Login</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="text-sm font-medium bg-[#E85D4A] text-white px-4 py-2 rounded-lg">Sign Up</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

function ProfileAvatar({ user }) {
  const firstNameInitial = user.fullname?.trim().split(/\s+/)[0]?.charAt(0).toUpperCase();

  if (user.profileImage) {
    return (
      <img
        src={user.profileImage}
        alt=""
        className="h-9 w-9 rounded-full object-cover"
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={`${firstNameInitial || 'User'} profile icon`}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E85D4A] text-sm font-semibold text-white"
    >
      {firstNameInitial || '?'}
    </span>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}