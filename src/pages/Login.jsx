import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const inputCls = "w-full border border-[#E5E5E5] rounded-xl px-4 py-3 text-sm text-[#222222] placeholder-[#717171] focus:outline-none focus:ring-2 focus:ring-[#E85D4A]/20 focus:border-[#E85D4A] transition-all";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      const destination = location.state?.from;
      navigate(typeof destination === 'string' ? destination : '/', { replace: true });
    } catch (loginError) {
      const responseMessage = loginError.response?.data?.message;
      setError(
        Array.isArray(responseMessage)
          ? responseMessage.join(', ')
          : responseMessage || loginError.message || 'Unable to log in. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Image side */}
      <div className="hidden lg:block relative">
        <img
          src="https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=900&h=1200&fit=crop&auto=format"
          alt="Luxury home"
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
          <h2 className="text-3xl font-bold leading-tight mb-3">Your dream home<br />is one step away.</h2>
          <p className="text-white/70 text-sm">Connect directly with property owners. No brokerage fees.</p>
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

          <h1 className="text-2xl font-bold text-[#222222] mb-1">Welcome back</h1>
          <p className="text-sm text-[#717171] mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#222222] block mb-1.5">Email address</label>
              <input
                required
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="aisha@example.com"
                className={inputCls}
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-[#222222]">Password</label>
                <button type="button" className="text-xs text-[#E85D4A] hover:underline">Forgot Password?</button>
              </div>
              <input
                required
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputCls}
              />
            </div>

            {error && (
              <p className="text-sm text-[#E85D4A] bg-[#E85D4A]/5 px-3 py-2 rounded-xl">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E85D4A] text-white font-semibold py-3.5 rounded-xl hover:bg-[#cf4a38] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : 'Login'}
            </button>
          </form>

          <p className="text-sm text-center text-[#717171] mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#E85D4A] font-semibold hover:underline">Create Account</Link>
          </p>

        </div>
      </div>
    </div>
  );
}