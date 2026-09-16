import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#222222] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#E85D4A] rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                </svg>
              </div>
              <span className="text-lg font-bold">NoBroker</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Connect directly with property owners. No brokerage, no middlemen.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-white/80 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3">
              {[
                { label: 'Rent', to: '/properties?type=rent' },
                { label: 'Buy', to: '/properties?type=buy' },
                { label: 'Mumbai', to: '/properties?city=Mumbai' },
                { label: 'Pune', to: '/properties?city=Pune' },
                { label: 'Bangalore', to: '/properties?city=Bangalore' },
                { label: 'Delhi', to: '/properties?city=Delhi' },
                { label: 'Hyderabad', to: '/properties?city=Hyderabad' },
                { label: 'Chennai', to: '/properties?city=Chennai' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-white/50 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* List */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-white/80 uppercase tracking-wider">List</h4>
            <ul className="space-y-3">
              {[
                { label: 'Post Property', to: '/post-property' },
                { label: 'Rent Out Property', to: '/post-property' },
                { label: 'Sell Property', to: '/post-property' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-white/50 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-white/80 uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {['About', 'Contact'].map(l => (
                <li key={l}>
                  <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-white/80 uppercase tracking-wider">Support</h4>
            <ul className="space-y-3">
              {['Help', 'Terms', 'Privacy'].map(l => (
                <li key={l}>
                  <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">© 2026 NoBroker. All rights reserved.</p>
          <p className="text-sm text-white/30">Connecting homeowners with home seekers.</p>
        </div>
      </div>
    </footer>
  );
}