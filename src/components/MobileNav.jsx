import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function MobileNav() {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (to) => path === to || path.startsWith(to + '?');

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E5E5E5]">
      <div className="flex items-center justify-around py-2 px-2">
        <NavItem to="/properties" label="Explore" active={isActive('/properties')}>
          <svg viewBox="0 0 24 24" fill={isActive('/properties') ? '#E85D4A' : 'none'} stroke={isActive('/properties') ? '#E85D4A' : '#717171'} strokeWidth="2" className="w-6 h-6">
            <circle cx="11" cy="11" r="8" /><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35" />
          </svg>
        </NavItem>
        
        <NavItem to="/favorites" label="Saved" active={isActive('/favorites')}>
          <svg viewBox="0 0 24 24" fill={isActive('/favorites') ? '#E85D4A' : 'none'} stroke={isActive('/favorites') ? '#E85D4A' : '#717171'} strokeWidth="2" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </NavItem>

        {/* Post — prominent center button */}
        <Link
          to="/post-property"
          className="flex flex-col items-center"
        >
          <div className="w-12 h-12 bg-[#E85D4A] rounded-full flex items-center justify-center shadow-lg -mt-5">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <span className="text-[10px] font-medium text-[#E85D4A] mt-1">Post</span>
        </Link>

        <NavItem to="/enquiries" label="Enquiries" active={isActive('/enquiries')}>
          <svg viewBox="0 0 24 24" fill={isActive('/enquiries') ? '#E85D4A' : 'none'} stroke={isActive('/enquiries') ? '#E85D4A' : '#717171'} strokeWidth="2" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </NavItem>

        <NavItem to="/profile" label="You" active={isActive('/profile')}>
          <svg viewBox="0 0 24 24" fill={isActive('/profile') ? '#E85D4A' : 'none'} stroke={isActive('/profile') ? '#E85D4A' : '#717171'} strokeWidth="2" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </NavItem>
      </div>
    </nav>
  );
}

function NavItem({ to, label, active, children }) {
  return (
    <Link to={to} className="flex flex-col items-center gap-0.5 min-w-[48px]">
      {children}
      <span className={`text-[10px] font-medium ${active ? 'text-[#E85D4A]' : 'text-[#717171]'}`}>{label}</span>
    </Link>
  );
}